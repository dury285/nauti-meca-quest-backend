import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema,
  insertStudyModuleSchema,
  insertPhysicalActivitySchema,
  insertAchievementSchema,
  insertScheduleEventSchema,
  insertUserStatsSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.put("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.updateUser(req.params.id, req.body);
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  // Study modules routes
  app.get("/api/users/:userId/study-modules", async (req, res) => {
    try {
      const modules = await storage.getStudyModules(req.params.userId);
      res.json(modules);
    } catch (error) {
      res.status(500).json({ error: "Failed to get study modules" });
    }
  });

  app.post("/api/users/:userId/study-modules", async (req, res) => {
    try {
      const validatedData = insertStudyModuleSchema.parse({
        ...req.body,
        userId: req.params.userId,
      });
      const module = await storage.createStudyModule(validatedData);
      res.json(module);
    } catch (error) {
      res.status(400).json({ error: "Failed to create study module" });
    }
  });

  app.put("/api/study-modules/:id", async (req, res) => {
    try {
      const module = await storage.updateStudyModule(req.params.id, req.body);
      res.json(module);
    } catch (error) {
      res.status(500).json({ error: "Failed to update study module" });
    }
  });

  // Physical activities routes
  app.get("/api/users/:userId/physical-activities", async (req, res) => {
    try {
      const activities = await storage.getPhysicalActivities(req.params.userId);
      res.json(activities);
    } catch (error) {
      res.status(500).json({ error: "Failed to get physical activities" });
    }
  });

  app.post("/api/users/:userId/physical-activities", async (req, res) => {
    try {
      const validatedData = insertPhysicalActivitySchema.parse({
        ...req.body,
        userId: req.params.userId,
      });
      const activity = await storage.createPhysicalActivity(validatedData);
      res.json(activity);
    } catch (error) {
      res.status(400).json({ error: "Failed to create physical activity" });
    }
  });

  app.put("/api/physical-activities/:id", async (req, res) => {
    try {
      const activity = await storage.updatePhysicalActivity(req.params.id, req.body);
      res.json(activity);
    } catch (error) {
      res.status(500).json({ error: "Failed to update physical activity" });
    }
  });

  // Achievements routes
  app.get("/api/users/:userId/achievements", async (req, res) => {
    try {
      const achievements = await storage.getAchievements(req.params.userId);
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ error: "Failed to get achievements" });
    }
  });

  app.post("/api/users/:userId/achievements", async (req, res) => {
    try {
      const validatedData = insertAchievementSchema.parse({
        ...req.body,
        userId: req.params.userId,
      });
      const achievement = await storage.createAchievement(validatedData);
      res.json(achievement);
    } catch (error) {
      res.status(400).json({ error: "Failed to create achievement" });
    }
  });

  // Schedule routes
  app.get("/api/users/:userId/schedule", async (req, res) => {
    try {
      const date = req.query.date as string;
      const events = await storage.getScheduleEvents(req.params.userId, date);
      res.json(events);
    } catch (error) {
      res.status(500).json({ error: "Failed to get schedule events" });
    }
  });

  app.post("/api/users/:userId/schedule", async (req, res) => {
    try {
      const validatedData = insertScheduleEventSchema.parse({
        ...req.body,
        userId: req.params.userId,
      });
      const event = await storage.createScheduleEvent(validatedData);
      res.json(event);
    } catch (error) {
      res.status(400).json({ error: "Failed to create schedule event" });
    }
  });

  app.put("/api/schedule/:id", async (req, res) => {
    try {
      const event = await storage.updateScheduleEvent(req.params.id, req.body);
      res.json(event);
    } catch (error) {
      res.status(500).json({ error: "Failed to update schedule event" });
    }
  });

  // User stats routes
  app.get("/api/users/:userId/stats", async (req, res) => {
    try {
      const stats = await storage.getUserStats(req.params.userId);
      if (!stats) {
        return res.status(404).json({ error: "User stats not found" });
      }
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to get user stats" });
    }
  });

  app.put("/api/users/:userId/stats", async (req, res) => {
    try {
      const stats = await storage.updateUserStats(req.params.userId, req.body);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to update user stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
