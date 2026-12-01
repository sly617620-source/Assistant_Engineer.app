import { and, desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { createPool, type Pool } from "mysql2/promise";
import {
  aiConversations,
  aiMessages,
  agentRuns,
  InsertUser,
  projects,
  resourceBookmarks,
  resourceItems,
  users,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _pool: Pool | null = null;
let _db: ReturnType<typeof drizzle> | null = null;

/**
 * The managed MySQL connection can be closed by the platform after a few minutes
 * without traffic. Keep idle connections below the pool limit so stale sockets are
 * retired before the next request needs them.
 */
export async function getDb() {
  if (!_db && ENV.databaseUrl) {
    try {
      _pool = createPool({
        uri: ENV.databaseUrl,
        connectionLimit: 8,
        maxIdle: 3,
        idleTimeout: 240_000,
        enableKeepAlive: true,
      });
      // mysql2 exposes slightly different pool typings between its promise and
      // callback entry points; Drizzle uses the same runtime client in both cases.
      _db = drizzle(_pool as never) as ReturnType<typeof drizzle>;
    } catch (error) {
      console.warn("[Database] Failed to initialize MySQL pool", error);
      _pool = null;
      _db = null;
    }
  }
  return _db;
}

export async function closeDb() {
  if (_pool) {
    await _pool.end();
    _pool = null;
    _db = null;
  }
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  const values: InsertUser = { openId: user.openId };
  const updateSet: Record<string, unknown> = {};
  const textFields = ["name", "email", "loginMethod"] as const;
  type TextField = (typeof textFields)[number];

  const assignNullable = (field: TextField) => {
    const value = user[field];
    if (value === undefined) return;
    const normalized = value ?? null;
    values[field] = normalized;
    updateSet[field] = normalized;
  };

  textFields.forEach(assignNullable);

  if (user.lastSignedIn !== undefined) {
    values.lastSignedIn = user.lastSignedIn;
    updateSet.lastSignedIn = user.lastSignedIn;
  }
  if (user.role !== undefined) {
    values.role = user.role;
    updateSet.role = user.role;
  } else if (user.openId === ENV.ownerOpenId) {
    values.role = "admin";
    updateSet.role = "admin";
  }

  if (!values.lastSignedIn) values.lastSignedIn = new Date();
  if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();

  await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function listPublishedResources(kind?: "block" | "template") {
  const db = await getDb();
  if (!db) return null;
  const where = kind
    ? and(eq(resourceItems.isPublished, 1), eq(resourceItems.kind, kind))
    : eq(resourceItems.isPublished, 1);
  return db.select().from(resourceItems).where(where).orderBy(desc(resourceItems.updatedAt));
}

export async function getResourceById(id: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(resourceItems).where(eq(resourceItems.id, id)).limit(1);
  return result[0] ?? null;
}

export async function getConversationForOwner(
  conversationId: number,
  owner: { userId?: number; anonymousSessionId?: string },
) {
  const db = await getDb();
  if (!db) return null;
  const conditions = [eq(aiConversations.id, conversationId)];
  if (owner.userId) conditions.push(eq(aiConversations.userId, owner.userId));
  else if (owner.anonymousSessionId) {
    conditions.push(eq(aiConversations.anonymousSessionId, owner.anonymousSessionId));
  }
  const result = await db
    .select()
    .from(aiConversations)
    .where(and(...conditions))
    .limit(1);
  return result[0] ?? null;
}

export async function listConversationMessages(conversationId: number, limit = 20) {
  const db = await getDb();
  if (!db) return null;
  return db
    .select()
    .from(aiMessages)
    .where(eq(aiMessages.conversationId, conversationId))
    .orderBy(desc(aiMessages.createdAt))
    .limit(limit);
}

export async function countUserBookmarks(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const rows = await db
    .select({ resourceId: resourceBookmarks.resourceId })
    .from(resourceBookmarks)
    .where(eq(resourceBookmarks.userId, userId));
  return rows.length;
}

export async function listUserProjects(userId: number) {
  const db = await getDb();
  if (!db) return null;
  return db.select().from(projects).where(eq(projects.userId, userId)).orderBy(desc(projects.updatedAt));
}

export async function getDatabaseTables() {
  return {
    configured: Boolean(ENV.databaseUrl),
    connected: Boolean(await getDb()),
  };
}

export { aiConversations, aiMessages, agentRuns, projects, resourceBookmarks, resourceItems };
