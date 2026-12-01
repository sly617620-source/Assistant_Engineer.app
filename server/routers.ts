import { and, asc, desc, eq } from "drizzle-orm";
import { z } from "zod";

import { blocks, templates } from "../data/catalog";
import { AGENT_DEFINITIONS, AGENT_TYPES, runAgent, type AgentType } from "./agents";
import {
  aiConversations,
  aiMessages,
  agentRuns,
  getConversationForOwner,
  getDatabaseTables,
  getDb,
  listConversationMessages,
  listPublishedResources,
  listUserProjects,
  projects,
  resourceBookmarks,
  resourceItems,
} from "./db";
import { getSessionCookieName, getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";

const agentTypeSchema = z.enum(AGENT_TYPES);
const guestSessionSchema = z.string().min(16).max(80).optional();

function fallbackResources(kind?: "block" | "template") {
  const blockItems = blocks.map((item) => ({
    ...item,
    kind: "block" as const,
    categoryAr: item.categoryAr,
    format: null,
    scale: null,
    isPublished: 1,
  }));
  const templateItems = templates.map((item) => ({
    id: item.id,
    kind: "template" as const,
    nameAr: item.nameAr,
    nameEn: item.nameEn,
    category: item.category,
    categoryAr: item.category,
    program: null,
    unit: null,
    insertionPoint: null,
    license: "نسخة تعليمية تجريبية",
    views: [],
    size: null,
    accent: "#456B8D",
    description: item.description,
    tags: [],
    format: item.format,
    scale: item.scale,
    isPublished: 1,
  }));
  return kind === "block" ? blockItems : kind === "template" ? templateItems : [...blockItems, ...templateItems];
}

function toAgentSummary(agent: (typeof AGENT_DEFINITIONS)[AgentType]) {
  return { id: agent.id, nameAr: agent.nameAr, descriptionAr: agent.descriptionAr };
}

function getOwner(input: { anonymousSessionId?: string }, userId?: number) {
  if (userId) return { userId };
  if (input.anonymousSessionId) return { anonymousSessionId: input.anonymousSessionId };
  return null;
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(getSessionCookieName(ctx.req), { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  database: router({
    health: publicProcedure.query(() => getDatabaseTables()),
  }),

  resources: router({
    list: publicProcedure
      .input(z.object({ kind: z.enum(["block", "template"]).optional() }).optional())
      .query(async ({ input }) => {
        const rows = await listPublishedResources(input?.kind);
        return { source: rows ? ("database" as const) : ("fallback" as const), items: rows ?? fallbackResources(input?.kind) };
      }),
    get: publicProcedure.input(z.object({ id: z.string().min(1).max(80) })).query(async ({ input }) => {
      const db = await getDb();
      if (db) {
        const result = await db.select().from(resourceItems).where(eq(resourceItems.id, input.id)).limit(1);
        return result[0] ?? null;
      }
      return fallbackResources().find((item) => item.id === input.id) ?? null;
    }),
    save: protectedProcedure
      .input(z.object({ resourceId: z.string().min(1).max(80), saved: z.boolean() }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database is not configured");
        if (input.saved) {
          await db.insert(resourceBookmarks).values({ userId: ctx.user.id, resourceId: input.resourceId }).onDuplicateKeyUpdate({ set: { createdAt: new Date() } });
        } else {
          await db.delete(resourceBookmarks).where(and(eq(resourceBookmarks.userId, ctx.user.id), eq(resourceBookmarks.resourceId, input.resourceId)));
        }
        return { success: true, saved: input.saved } as const;
      }),
    saved: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("Database is not configured");
      return db
        .select({ resource: resourceItems, savedAt: resourceBookmarks.createdAt })
        .from(resourceBookmarks)
        .innerJoin(resourceItems, eq(resourceItems.id, resourceBookmarks.resourceId))
        .where(eq(resourceBookmarks.userId, ctx.user.id))
        .orderBy(desc(resourceBookmarks.createdAt));
    }),
  }),

  projects: router({
    list: protectedProcedure.query(({ ctx }) => listUserProjects(ctx.user.id)),
    create: protectedProcedure
      .input(z.object({ name: z.string().trim().min(2).max(160), description: z.string().trim().max(2000).optional() }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database is not configured");
        const result = await db.insert(projects).values({ userId: ctx.user.id, name: input.name, description: input.description ?? null, status: "draft" });
        const id = Number(result[0].insertId);
        const created = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
        return created[0];
      }),
  }),

  ai: router({
    agents: publicProcedure.query(() => AGENT_TYPES.map((type) => toAgentSummary(AGENT_DEFINITIONS[type]))),
    conversations: router({
      list: publicProcedure
        .input(z.object({ anonymousSessionId: guestSessionSchema }))
        .query(async ({ ctx, input }) => {
          const owner = getOwner(input, ctx.user?.id);
          if (!owner) return [];
          const db = await getDb();
          if (!db) return [];
          const where = owner.userId
            ? eq(aiConversations.userId, owner.userId)
            : eq(aiConversations.anonymousSessionId, owner.anonymousSessionId!);
          return db.select().from(aiConversations).where(where).orderBy(desc(aiConversations.updatedAt));
        }),
      get: publicProcedure
        .input(z.object({ conversationId: z.number().int().positive(), anonymousSessionId: guestSessionSchema }))
        .query(async ({ ctx, input }) => {
          const owner = getOwner(input, ctx.user?.id);
          if (!owner) return null;
          const conversation = await getConversationForOwner(input.conversationId, owner);
          if (!conversation) return null;
          const messages = await listConversationMessages(conversation.id, 100);
          return { conversation, messages: messages ? [...messages].reverse() : [] };
        }),
    }),
    send: publicProcedure
      .input(
        z.object({
          conversationId: z.number().int().positive().optional(),
          agentType: agentTypeSchema,
          message: z.string().trim().min(2).max(4000),
          anonymousSessionId: z.string().min(16).max(80).optional(),
          resourceContext: z.string().trim().max(4000).optional(),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database is not configured");
        const owner = getOwner(input, ctx.user?.id);
        if (!owner) throw new Error("An anonymous session id is required");

        let conversation = input.conversationId
          ? await getConversationForOwner(input.conversationId, owner)
          : null;
        if (input.conversationId && !conversation) throw new Error("Conversation not found");

        if (!conversation) {
          const inserted = await db.insert(aiConversations).values({
            userId: owner.userId ?? null,
            anonymousSessionId: owner.anonymousSessionId ?? null,
            agentType: input.agentType,
            title: input.message.slice(0,  eightySafeTitleLength()),
          });
          const id = Number(inserted[0].insertId);
          conversation = (await db.select().from(aiConversations).where(eq(aiConversations.id, id)).limit(1))[0] ?? null;
        }
        if (!conversation) throw new Error("Failed to create conversation");

        const previousMessages = await listConversationMessages(conversation.id, 12);
        await db.insert(aiMessages).values({ conversationId: conversation.id, role: "user", content: input.message });
        const runResult = await db.insert(agentRuns).values({
          conversationId: conversation.id,
          agentType: input.agentType,
          input: input.message,
          status: "running",
        });
        const runId = Number(runResult[0].insertId);

        try {
          const result = await runAgent({
            agentType: input.agentType,
            message: input.message,
            history: (previousMessages ?? []).reverse().map((item) => ({ role: item.role === "assistant" ? "assistant" : "user", content: item.content })),
            resourceContext: input.resourceContext,
          });
          await db.insert(aiMessages).values({ conversationId: conversation.id, role: "assistant", content: result.text });
          await db.update(agentRuns).set({ output: result.text, status: "completed", completedAt: new Date() }).where(eq(agentRuns.id, runId));
          await db.update(aiConversations).set({ updatedAt: new Date(), agentType: input.agentType }).where(eq(aiConversations.id, conversation.id));
          return { conversationId: conversation.id, agentType: input.agentType, answer: result.text, model: result.model };
        } catch (error) {
          const message = error instanceof Error ? error.message : "Unknown AI error";
          await db.update(agentRuns).set({ status: "failed", error: message, completedAt: new Date() }).where(eq(agentRuns.id, runId));
          throw new Error("تعذر تشغيل الوكيل الآن. حاول مرة أخرى بعد قليل.");
        }
      }),
  }),
});

function eightySafeTitleLength() {
  return 80;
}

export type AppRouter = typeof appRouter;
