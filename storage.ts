import { 
  type User, 
  type InsertUser,
  type StudyModule,
  type InsertStudyModule,
  type PhysicalActivity,
  type InsertPhysicalActivity,
  type Achievement,
  type InsertAchievement,
  type ScheduleEvent,
  type InsertScheduleEvent,
  type UserStats,
  type InsertUserStats
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User>;

  // Study modules
  getStudyModules(userId: string): Promise<StudyModule[]>;
  createStudyModule(module: InsertStudyModule): Promise<StudyModule>;
  updateStudyModule(id: string, updates: Partial<StudyModule>): Promise<StudyModule>;

  // Physical activities
  getPhysicalActivities(userId: string): Promise<PhysicalActivity[]>;
  createPhysicalActivity(activity: InsertPhysicalActivity): Promise<PhysicalActivity>;
  updatePhysicalActivity(id: string, updates: Partial<PhysicalActivity>): Promise<PhysicalActivity>;

  // Achievements
  getAchievements(userId: string): Promise<Achievement[]>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;

  // Schedule
  getScheduleEvents(userId: string, date?: string): Promise<ScheduleEvent[]>;
  createScheduleEvent(event: InsertScheduleEvent): Promise<ScheduleEvent>;
  updateScheduleEvent(id: string, updates: Partial<ScheduleEvent>): Promise<ScheduleEvent>;

  // User stats
  getUserStats(userId: string): Promise<UserStats | undefined>;
  updateUserStats(userId: string, stats: Partial<UserStats>): Promise<UserStats>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private studyModules: Map<string, StudyModule> = new Map();
  private physicalActivities: Map<string, PhysicalActivity> = new Map();
  private achievements: Map<string, Achievement> = new Map();
  private scheduleEvents: Map<string, ScheduleEvent> = new Map();
  private userStats: Map<string, UserStats> = new Map();

  constructor() {
    // Initialize with demo data
    this.initializeDemoData();
  }

  private initializeDemoData() {
    // Create demo user
    const demoUser: User = {
      id: "demo-user-1",
      username: "alex.martin",
      email: "alex.martin@example.com",
      name: "Alex Martin",
      rank: "Aspirant",
      level: 12,
      xp: 2450,
      theme: "military",
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);

    // Demo study modules
    const studyModulesData = [
      {
        id: "module-1",
        userId: demoUser.id,
        name: "Mécatronique",
        description: "Automatismes & Hydraulique",
        category: "mecatronics",
        totalChapters: 10,
        completedChapters: 8,
        xpReward: 150,
        isCompleted: false,
        lastStudied: new Date(),
      },
      {
        id: "module-2",
        userId: demoUser.id,
        name: "Électronique",
        description: "Circuits & Capteurs",
        category: "electronics",
        totalChapters: 10,
        completedChapters: 6,
        xpReward: 75,
        isCompleted: false,
        lastStudied: new Date(),
      },
      {
        id: "module-3",
        userId: demoUser.id,
        name: "Maintenance Nautique",
        description: "Systèmes Marins",
        category: "naval",
        totalChapters: 10,
        completedChapters: 9,
        xpReward: 200,
        isCompleted: false,
        lastStudied: new Date(),
      },
    ];

    studyModulesData.forEach(module => this.studyModules.set(module.id, module));

    // Demo physical activities
    const physicalActivitiesData = [
      {
        id: "activity-1",
        userId: demoUser.id,
        type: "running",
        target: "12:00",
        current: "12:30",
        unit: "minutes",
        progress: 75,
        xpReward: 100,
        lastPerformed: new Date(),
      },
      {
        id: "activity-2",
        userId: demoUser.id,
        type: "pushups",
        target: "40",
        current: "32",
        unit: "reps",
        progress: 80,
        xpReward: 75,
        lastPerformed: new Date(),
      },
      {
        id: "activity-3",
        userId: demoUser.id,
        type: "swimming",
        target: "50",
        current: "45",
        unit: "seconds",
        progress: 100,
        xpReward: 150,
        lastPerformed: new Date(),
      },
    ];

    physicalActivitiesData.forEach(activity => this.physicalActivities.set(activity.id, activity));

    // Demo achievements
    const achievementsData = [
      {
        id: "achievement-1",
        userId: demoUser.id,
        title: "Expert Électronique",
        description: "Terminé 5 modules",
        category: "academic",
        icon: "star",
        xpReward: 500,
        earnedAt: new Date(),
      },
      {
        id: "achievement-2",
        userId: demoUser.id,
        title: "Streak Master",
        description: "7 jours consécutifs",
        category: "streak",
        icon: "fire",
        xpReward: 300,
        earnedAt: new Date(),
      },
      {
        id: "achievement-3",
        userId: demoUser.id,
        title: "Force Brute",
        description: "Record pompes",
        category: "physical",
        icon: "dumbbell",
        xpReward: 200,
        earnedAt: new Date(),
      },
      {
        id: "achievement-4",
        userId: demoUser.id,
        title: "Marin Expert",
        description: "Maintenance nautique",
        category: "academic",
        icon: "ship",
        xpReward: 750,
        earnedAt: new Date(),
      },
    ];

    achievementsData.forEach(achievement => this.achievements.set(achievement.id, achievement));

    // Demo schedule events
    const today = new Date();
    const scheduleEventsData = [
      {
        id: "event-1",
        userId: demoUser.id,
        title: "Entraînement Cardio",
        description: "Circuit training - 45 min",
        type: "training",
        category: "cardio",
        scheduledAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 7, 30),
        duration: 45,
        xpReward: 150,
        isCompleted: false,
      },
      {
        id: "event-2",
        userId: demoUser.id,
        title: "Mécatronique - Chapitre 9",
        description: "Systèmes automatisés",
        type: "study",
        category: "mecatronics",
        scheduledAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0),
        duration: 90,
        xpReward: 200,
        isCompleted: false,
      },
      {
        id: "event-3",
        userId: demoUser.id,
        title: "Électronique - TP",
        description: "Circuits intégrés",
        type: "study",
        category: "electronics",
        scheduledAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 30),
        duration: 120,
        xpReward: 300,
        isCompleted: false,
      },
      {
        id: "event-4",
        userId: demoUser.id,
        title: "Révision Générale",
        description: "Préparation examen",
        type: "study",
        category: "general",
        scheduledAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 16, 0),
        duration: 60,
        xpReward: 100,
        isCompleted: false,
      },
    ];

    scheduleEventsData.forEach(event => this.scheduleEvents.set(event.id, event));

    // Demo user stats
    const demoStats: UserStats = {
      id: "stats-1",
      userId: demoUser.id,
      weekSessions: 12,
      studyStreak: 7,
      totalBadges: 24,
      academicProgress: 78,
      physicalProgress: 65,
      lastUpdated: new Date(),
    };
    this.userStats.set(demoUser.id, demoStats);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      id,
      username: insertUser.username,
      email: insertUser.email,
      name: insertUser.name,
      rank: insertUser.rank ?? "Aspirant",
      level: insertUser.level ?? 1,
      xp: insertUser.xp ?? 0,
      theme: insertUser.theme ?? "military",
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const user = this.users.get(id);
    if (!user) throw new Error("User not found");
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getStudyModules(userId: string): Promise<StudyModule[]> {
    return Array.from(this.studyModules.values()).filter(module => module.userId === userId);
  }

  async createStudyModule(insertModule: InsertStudyModule): Promise<StudyModule> {
    const id = randomUUID();
    const module: StudyModule = { 
      id,
      userId: insertModule.userId,
      name: insertModule.name,
      description: insertModule.description ?? null,
      category: insertModule.category,
      totalChapters: insertModule.totalChapters ?? 10,
      completedChapters: insertModule.completedChapters ?? 0,
      xpReward: insertModule.xpReward ?? 100,
      isCompleted: insertModule.isCompleted ?? false,
      lastStudied: null,
    };
    this.studyModules.set(id, module);
    return module;
  }

  async updateStudyModule(id: string, updates: Partial<StudyModule>): Promise<StudyModule> {
    const module = this.studyModules.get(id);
    if (!module) throw new Error("Study module not found");
    
    const updatedModule = { ...module, ...updates };
    this.studyModules.set(id, updatedModule);
    return updatedModule;
  }

  async getPhysicalActivities(userId: string): Promise<PhysicalActivity[]> {
    return Array.from(this.physicalActivities.values()).filter(activity => activity.userId === userId);
  }

  async createPhysicalActivity(insertActivity: InsertPhysicalActivity): Promise<PhysicalActivity> {
    const id = randomUUID();
    const activity: PhysicalActivity = { 
      id,
      userId: insertActivity.userId,
      type: insertActivity.type,
      target: insertActivity.target ?? null,
      current: insertActivity.current ?? null,
      unit: insertActivity.unit ?? null,
      progress: insertActivity.progress ?? 0,
      xpReward: insertActivity.xpReward ?? 50,
      lastPerformed: null,
    };
    this.physicalActivities.set(id, activity);
    return activity;
  }

  async updatePhysicalActivity(id: string, updates: Partial<PhysicalActivity>): Promise<PhysicalActivity> {
    const activity = this.physicalActivities.get(id);
    if (!activity) throw new Error("Physical activity not found");
    
    const updatedActivity = { ...activity, ...updates };
    this.physicalActivities.set(id, updatedActivity);
    return updatedActivity;
  }

  async getAchievements(userId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values()).filter(achievement => achievement.userId === userId);
  }

  async createAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = { 
      id,
      userId: insertAchievement.userId,
      title: insertAchievement.title,
      description: insertAchievement.description ?? null,
      category: insertAchievement.category,
      icon: insertAchievement.icon ?? "star",
      xpReward: insertAchievement.xpReward ?? 100,
      earnedAt: new Date(),
    };
    this.achievements.set(id, achievement);
    return achievement;
  }

  async getScheduleEvents(userId: string, date?: string): Promise<ScheduleEvent[]> {
    let events = Array.from(this.scheduleEvents.values()).filter(event => event.userId === userId);
    
    if (date) {
      const targetDate = new Date(date);
      events = events.filter(event => {
        const eventDate = new Date(event.scheduledAt);
        return eventDate.toDateString() === targetDate.toDateString();
      });
    }
    
    return events.sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
  }

  async createScheduleEvent(insertEvent: InsertScheduleEvent): Promise<ScheduleEvent> {
    const id = randomUUID();
    const event: ScheduleEvent = { 
      id,
      userId: insertEvent.userId,
      title: insertEvent.title,
      description: insertEvent.description ?? null,
      type: insertEvent.type,
      category: insertEvent.category ?? null,
      scheduledAt: insertEvent.scheduledAt,
      duration: insertEvent.duration ?? 60,
      xpReward: insertEvent.xpReward ?? 50,
      isCompleted: insertEvent.isCompleted ?? false,
    };
    this.scheduleEvents.set(id, event);
    return event;
  }

  async updateScheduleEvent(id: string, updates: Partial<ScheduleEvent>): Promise<ScheduleEvent> {
    const event = this.scheduleEvents.get(id);
    if (!event) throw new Error("Schedule event not found");
    
    const updatedEvent = { ...event, ...updates };
    this.scheduleEvents.set(id, updatedEvent);
    return updatedEvent;
  }

  async getUserStats(userId: string): Promise<UserStats | undefined> {
    return this.userStats.get(userId);
  }

  async updateUserStats(userId: string, updates: Partial<UserStats>): Promise<UserStats> {
    const stats = this.userStats.get(userId);
    if (!stats) {
      const newStats: UserStats = {
        id: randomUUID(),
        userId,
        weekSessions: 0,
        studyStreak: 0,
        totalBadges: 0,
        academicProgress: 0,
        physicalProgress: 0,
        lastUpdated: new Date(),
        ...updates,
      };
      this.userStats.set(userId, newStats);
      return newStats;
    }
    
    const updatedStats = { ...stats, ...updates, lastUpdated: new Date() };
    this.userStats.set(userId, updatedStats);
    return updatedStats;
  }
}

export const storage = new MemStorage();
