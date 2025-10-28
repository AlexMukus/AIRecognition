import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import { storage } from "./storage";
import { insertLeadSchema } from "@shared/schema";
import { z } from "zod";

// Admin authentication middleware
function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  if (req.session?.isAdmin) {
    return next();
  }
  res.status(401).send("Unauthorized");
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup session middleware
  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || "default-secret-change-in-production",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    },
    store: storage.sessionStore,
  };

  app.use(session(sessionSettings));

  // Admin authentication endpoints
  app.post("/api/admin/login", async (req, res) => {
    // Check if ADMIN_PASSWORD is configured
    if (!process.env.ADMIN_PASSWORD) {
      console.error("ADMIN_PASSWORD environment variable is not set");
      res.status(500).send("Server configuration error: ADMIN_PASSWORD not set");
      return;
    }

    const { password } = req.body;
    
    if (!password || typeof password !== "string") {
      res.status(400).send("Password required");
      return;
    }

    if (password === process.env.ADMIN_PASSWORD) {
      req.session.isAdmin = true;
      await new Promise<void>((resolve, reject) => {
        req.session.save((err) => {
          if (err) {
            console.error("Session save error:", err);
            reject(err);
          } else {
            console.log("Session saved successfully, isAdmin:", req.session.isAdmin);
            resolve();
          }
        });
      });
      res.status(200).send("Login successful");
    } else {
      res.status(401).send("Invalid password");
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        res.status(500).send("Logout failed");
      } else {
        res.status(200).send("Logout successful");
      }
    });
  });

  app.get("/api/admin/session", (req, res) => {
    // Always return 200 with session status to avoid query errors
    const isAdmin = !!req.session?.isAdmin;
    console.log("Session check - isAdmin:", isAdmin, "sessionID:", req.sessionID);
    res.json({ isAdmin });
  });

  // Leads endpoints - public
  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(validatedData);
      res.status(201).json(lead);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  // Protected admin endpoints
  app.get("/api/leads", requireAdminAuth, async (_req, res) => {
    try {
      const leads = await storage.getAllLeads();
      res.json(leads);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/leads/:id", requireAdminAuth, async (req, res) => {
    try {
      const lead = await storage.getLeadById(req.params.id);
      if (!lead) {
        res.status(404).json({ error: "Lead not found" });
        return;
      }
      res.json(lead);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
