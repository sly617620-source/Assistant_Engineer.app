import {
  index,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const userProfiles = mysqlTable(
  "user_profiles",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    specialty: varchar("specialty", { length: 120 }),
    country: varchar("country", { length: 120 }),
    // TiDB rejects DEFAULT expressions on JSON columns; callers provide an explicit array.
    preferredPrograms: json("preferredPrograms").$type<string[]>().notNull(),
    onboardingCompleted: int("onboardingCompleted").notNull().default(0),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({ userUnique: uniqueIndex("user_profiles_user_unique").on(table.userId) }),
);

export const resourceItems = mysqlTable(
  "resource_items",
  {
    id: varchar("id", { length: 80 }).primaryKey(),
    kind: mysqlEnum("kind", ["block", "template"]).notNull(),
    nameAr: varchar("nameAr", { length: 255 }).notNull(),
    nameEn: varchar("nameEn", { length: 255 }).notNull(),
    category: varchar("category", { length: 120 }).notNull(),
    categoryAr: varchar("categoryAr", { length: 120 }),
    program: varchar("program", { length: 80 }),
    unit: varchar("unit", { length: 16 }),
    insertionPoint: varchar("insertionPoint", { length: 255 }),
    license: varchar("license", { length: 255 }),
    // TiDB rejects DEFAULT expressions on JSON columns; catalog writes provide explicit arrays.
    views: json("views").$type<string[]>().notNull(),
    size: varchar("size", { length: 120 }),
    accent: varchar("accent", { length: 16 }),
    description: text("description").notNull(),
    tags: json("tags").$type<string[]>().notNull(),
    format: varchar("format", { length: 32 }),
    scale: varchar("scale", { length: 32 }),
    isPublished: int("isPublished").notNull().default(1),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    kindIndex: index("resource_items_kind_idx").on(table.kind),
    categoryIndex: index("resource_items_category_idx").on(table.category),
  }),
);

export type ResourceItem = typeof resourceItems.$inferSelect;
export type InsertResourceItem = typeof resourceItems.$inferInsert;

export const resourceBookmarks = mysqlTable(
  "resource_bookmarks",
  {
    userId: int("userId").notNull(),
    resourceId: varchar("resourceId", { length: 80 }).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    primaryKey: primaryKey({ columns: [table.userId, table.resourceId] }),
    resourceIndex: index("resource_bookmarks_resource_idx").on(table.resourceId),
  }),
);

export const projects = mysqlTable(
  "projects",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    description: text("description"),
    status: mysqlEnum("status", ["draft", "active", "archived"]).default("draft").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({ userIndex: index("projects_user_idx").on(table.userId) }),
);

export const aiConversations = mysqlTable(
  "ai_conversations",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId"),
    anonymousSessionId: varchar("anonymousSessionId", { length: 80 }),
    agentType: mysqlEnum("agentType", [
      "engineering_assistant",
      "project_reviewer",
      "materials_advisor",
    ]).notNull(),
    title: varchar("title", { length: 180 }).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIndex: index("ai_conversations_user_idx").on(table.userId),
    guestIndex: index("ai_conversations_guest_idx").on(table.anonymousSessionId),
  }),
);

export const aiMessages = mysqlTable(
  "ai_messages",
  {
    id: int("id").autoincrement().primaryKey(),
    conversationId: int("conversationId").notNull(),
    role: mysqlEnum("role", ["user", "assistant", "system"]).notNull(),
    content: text("content").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({ conversationIndex: index("ai_messages_conversation_idx").on(table.conversationId) }),
);

export const agentRuns = mysqlTable(
  "agent_runs",
  {
    id: int("id").autoincrement().primaryKey(),
    conversationId: int("conversationId").notNull(),
    agentType: mysqlEnum("agentType", [
      "engineering_assistant",
      "project_reviewer",
      "materials_advisor",
    ]).notNull(),
    input: text("input").notNull(),
    output: text("output"),
    status: mysqlEnum("status", ["running", "completed", "failed"]).notNull(),
    error: text("error"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    completedAt: timestamp("completedAt"),
  },
  (table) => ({
    conversationIndex: index("agent_runs_conversation_idx").on(table.conversationId),
  }),
);

export type UserProfile = typeof userProfiles.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type AiConversation = typeof aiConversations.$inferSelect;
export type AiMessage = typeof aiMessages.$inferSelect;
export type AgentRun = typeof agentRuns.$inferSelect;
