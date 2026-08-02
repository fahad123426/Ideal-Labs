import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertBlogPostSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import mysql from "mysql2/promise";

const blogDbPool = mysql.createPool({
  host: process.env.DBHOST,
  user: process.env.DBUSER,
  password: process.env.DBPASSWORD,
  database: process.env.DBNAME,
  port: process.env.DBPORT ? parseInt(process.env.DBPORT, 10) : 3306,
  waitForConnections: true,
  connectionLimit: 10,
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.json({ success: true, id: submission.id });
    } catch (error: any) {
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        res.status(400).json({ error: validationError.message });
      } else {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  // Get contact submissions (for admin purposes)
  app.get("/api/contact-submissions", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create blog post
  app.post("/api/blogs", async (req, res) => {
    try {
      console.log("Received blog post request:", req.body);
      const validatedData = insertBlogPostSchema.parse(req.body);
      const blogPost = await storage.createBlogPost(validatedData);
      console.log("Created blog post:", blogPost);
      res.json(blogPost);
    } catch (error: any) {
      console.error("Error creating blog post:", error);
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        res.status(400).json({ error: validationError.message });
      } else {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  // Get all blog posts
  app.get("/api/blogs", async (_req, res) => {
    try {
      // Prefer MySQL-backed blog posts saved by the n8n workflow if DB credentials are configured.
      if (process.env.DBHOST && process.env.DBUSER && process.env.DBNAME) {
        // Match ai_blogs schema: id, prompt, title, blog, created_at
        type DbRow = mysql.RowDataPacket & {
          id: number | string;
          title: string;
          blog?: string;
          content?: string;
          created_at?: string | Date;
        };

        const [rows] = await blogDbPool.query<DbRow[]>(
          "SELECT id, title, blog, created_at FROM ai_blogs ORDER BY created_at DESC",
        );

        const mapped = rows.map((row) => {
          const published = row.created_at ?? new Date();
          const publishedAt =
            published instanceof Date
              ? published.toISOString()
              : new Date(published).toISOString();

          return {
            id: String(row.id),
            title: row.title,
            slug: "",
            content: row.content ?? row.blog ?? "",
            publishedAt,
          };
        });

        console.log("Returning blog posts from MySQL:", mapped.length, "posts");
        res.json(mapped);
        return;
      }

      // Fallback: in-memory storage (used before DB was wired up)
      const blogPosts = await storage.getBlogPosts();
      console.log("Returning blog posts from MemStorage:", blogPosts.length, "posts");
      res.json(blogPosts);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update blog post
  app.put("/api/blogs/:id", async (req, res) => {
    try {
      const { id } = req.params;
      console.log("Updating blog post:", id, req.body);
      const validatedData = insertBlogPostSchema.parse(req.body);
      const blogPost = await storage.updateBlogPost(id, validatedData);
      if (!blogPost) {
        res.status(404).json({ error: "Blog post not found" });
        return;
      }
      console.log("Updated blog post:", blogPost);
      res.json(blogPost);
    } catch (error: any) {
      console.error("Error updating blog post:", error);
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        res.status(400).json({ error: validationError.message });
      } else {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  // Delete blog post
  app.delete("/api/blogs/:id", async (req, res) => {
    try {
      const { id } = req.params;
      console.log("Deleting blog post:", id);
      const deleted = await storage.deleteBlogPost(id);
      if (!deleted) {
        res.status(404).json({ error: "Blog post not found" });
        return;
      }
      console.log("Deleted blog post:", id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting blog post:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Proxy endpoint for n8n blog generation webhook
  app.post("/api/generate-blog", async (req, res) => {
    try {
      const { prompt } = req.body;
      
      if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
        res.status(400).json({ error: "Prompt is required" });
        return;
      }

      console.log("Proxying blog generation request to n8n:", prompt);
      // Use environment variable to allow pointing at production n8n
      const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL || "https://n8n.nexsoltech.biz/webhook/generate-blog";

      const n8nResponse = await fetch(n8nWebhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      console.log("n8n response status:", n8nResponse.status);

      const responseText = await n8nResponse.text();
      console.log("n8n response text snippet:", responseText.slice(0, 300));

      // Forward the status code
      res.status(n8nResponse.status);

      // Inspect content-type to decide how to forward the response
      const contentType = (n8nResponse.headers.get("content-type") || "").toLowerCase();

      if (!responseText) {
        res.json({ success: false, message: "Empty response from n8n" });
        return;
      }

      if (contentType.includes("application/json") || contentType.includes("text/json")) {
        try {
          const jsonData = JSON.parse(responseText);
          res.json(jsonData);
        } catch (err) {
          console.error("Failed to parse JSON from n8n despite content-type. Returning error.", err);
          res.status(502).json({ error: "Invalid JSON received from upstream n8n", snippet: responseText.slice(0, 500) });
        }
      } else {
        // Upstream returned non-JSON (likely HTML). Return a helpful error to the client instead
        console.error("Upstream returned non-JSON response from n8n. content-type=", contentType);
        res.status(502).json({
          error: "Upstream returned non-JSON response",
          contentType,
          snippet: responseText.slice(0, 500),
          help: "Ensure the n8n webhook URL is correct, the workflow is active, and it returns JSON for POST requests."
        });
      }
    } catch (error: any) {
      console.error("Error proxying to n8n:", error);
      res.status(500).json({ 
        error: "Failed to connect to n8n webhook",
        message: error.message || "Please ensure n8n is running and the workflow is active"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
