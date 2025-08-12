import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  rank: text("rank").default("Aspirant"),
  level: integer("level").default(1),
  xp: integer("xp").default(0),
  theme: text("theme").default("military"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const studyModules = pgTable("study_modules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(), // mecatronics, electronics, naval
  totalChapters: integer("total_chapters").default(10),
  completedChapters: integer("completed_chapters").default(0),
  xpReward: integer("xp_reward").default(100),
  isCompleted: boolean("is_completed").default(false),
  lastStudied: timestamp("last_studied"),
});

export const physicalActivities = pgTable("physical_activities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  type: text("type").notNull(), // running, pushups, swimming
  target: text("target"), // target value like "12:00", "40", etc
  current: text("current"), // current performance
  unit: text("unit"), // minutes, reps, etc
  progress: integer("progress").default(0), // percentage
  xpReward: integer("xp_reward").default(50),
  lastPerformed: timestamp("last_performed"),
});

export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  description: text("description"),
  category: text("category").notNull(), // academic, physical, streak, etc
  icon: text("icon").default("star"),
  xpReward: integer("xp_reward").default(100),
  earnedAt: timestamp("earned_at").defaultNow(),
});

export const scheduleEvents = pgTable("schedule_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type").notNull(), // study, training
  category: text("category"), // mecatronics, cardio, etc
  scheduledAt: timestamp("scheduled_at").notNull(),
  duration: integer("duration").default(60), // in minutes
  xpReward: integer("xp_reward").default(50),
  isCompleted: boolean("is_completed").default(false),
});

export const userStats = pgTable("user_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  weekSessions: integer("week_sessions").default(0),
  studyStreak: integer("study_streak").default(0),
  totalBadges: integer("total_badges").default(0),
  academicProgress: integer("academic_progress").default(0),
  physicalProgress: integer("physical_progress").default(0),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertStudyModuleSchema = createInsertSchema(studyModules).omit({
  id: true,
  lastStudied: true,
});

export const insertPhysicalActivitySchema = createInsertSchema(physicalActivities).omit({
  id: true,
  lastPerformed: true,
});

export const insertAchievementSchema = createInsertSchema(achievements).omit({
  id: true,
  earnedAt: true,
});

export const insertScheduleEventSchema = createInsertSchema(scheduleEvents).omit({
  id: true,
});

export const insertUserStatsSchema = createInsertSchema(userStats).omit({
  id: true,
  lastUpdated: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type StudyModule = typeof studyModules.$inferSelect;
export type InsertStudyModule = z.infer<typeof insertStudyModuleSchema>;
export type PhysicalActivity = typeof physicalActivities.$inferSelect;
export type InsertPhysicalActivity = z.infer<typeof insertPhysicalActivitySchema>;
export type Achievement = typeof achievements.$inferSelect;
export type InsertAchievement = z.infer<typeof insertAchievementSchema>;
export type ScheduleEvent = typeof scheduleEvents.$inferSelect;
export type InsertScheduleEvent = z.infer<typeof insertScheduleEventSchema>;
export type UserStats = typeof userStats.$inferSelect;
export type InsertUserStats = z.infer<typeof insertUserStatsSchema>;
