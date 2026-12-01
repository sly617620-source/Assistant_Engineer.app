CREATE TABLE IF NOT EXISTS `agent_runs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`conversationId` int NOT NULL,
	`agentType` enum('engineering_assistant','project_reviewer','materials_advisor') NOT NULL,
	`input` text NOT NULL,
	`output` text,
	`status` enum('running','completed','failed') NOT NULL,
	`error` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	CONSTRAINT `agent_runs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `ai_conversations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`anonymousSessionId` varchar(80),
	`agentType` enum('engineering_assistant','project_reviewer','materials_advisor') NOT NULL,
	`title` varchar(180) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ai_conversations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `ai_messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`conversationId` int NOT NULL,
	`role` enum('user','assistant','system') NOT NULL,
	`content` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ai_messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `projects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(160) NOT NULL,
	`description` text,
	`status` enum('draft','active','archived') NOT NULL DEFAULT 'draft',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `projects_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `resource_bookmarks` (
	`userId` int NOT NULL,
	`resourceId` varchar(80) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `resource_bookmarks_userId_resourceId_pk` PRIMARY KEY(`userId`,`resourceId`)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `resource_items` (
	`id` varchar(80) NOT NULL,
	`kind` enum('block','template') NOT NULL,
	`nameAr` varchar(255) NOT NULL,
	`nameEn` varchar(255) NOT NULL,
	`category` varchar(120) NOT NULL,
	`categoryAr` varchar(120),
	`program` varchar(80),
	`unit` varchar(16),
	`insertionPoint` varchar(255),
	`license` varchar(255),
	`views` json NOT NULL,
	`size` varchar(120),
	`accent` varchar(16),
	`description` text NOT NULL,
	`tags` json NOT NULL,
	`format` varchar(32),
	`scale` varchar(32),
	`isPublished` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `resource_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `user_profiles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`specialty` varchar(120),
	`country` varchar(120),
	`preferredPrograms` json NOT NULL,
	`onboardingCompleted` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_profiles_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_profiles_user_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `agent_runs_conversation_idx` ON `agent_runs` (`conversationId`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `ai_conversations_user_idx` ON `ai_conversations` (`userId`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `ai_conversations_guest_idx` ON `ai_conversations` (`anonymousSessionId`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `ai_messages_conversation_idx` ON `ai_messages` (`conversationId`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `projects_user_idx` ON `projects` (`userId`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `resource_bookmarks_resource_idx` ON `resource_bookmarks` (`resourceId`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `resource_items_kind_idx` ON `resource_items` (`kind`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `resource_items_category_idx` ON `resource_items` (`category`);
