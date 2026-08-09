import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client lazily or if key is available
  let aiClient: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }

  // Health check route
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", cafe: "Brew Haven Café" });
  });

  // AI Barista Chat Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      if (!aiClient && process.env.GEMINI_API_KEY) {
        aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      }

      if (aiClient) {
        const systemInstruction = `You are the friendly AI Barista at Brew Haven Café.
You know our 70+ item menu including Hot Coffees (Cappuccino ₹190, Hazelnut Latte ₹260), Cold Coffees (Classic Cold Coffee ₹220, Nutella Frappe ₹350), Teas, Shakes, Sandwiches, Burgers, Pastas (White Sauce ₹320), Woodfired Pizzas, Desserts (Hot Brownie with Ice Cream ₹260), and Super Saver Combos.
Provide warm, appetizing, concise recommendations with prices in Rupees (₹) according to the user's taste or mood. Keep responses within 2-3 sentences.`;

        const response = await aiClient.models.generateContent({
          model: "gemini-2.5-flash",
          contents: message,
          config: {
            systemInstruction,
          }
        });

        const reply = response.text || "I recommend our Brew Haven Special Coffee (₹340) or Classic Cappuccino (₹190)!";
        return res.json({ reply });
      } else {
        // Fallback response if GEMINI_API_KEY is not set yet
        return res.json({
          reply: "Welcome to Brew Haven Café! I recommend our signature Nutella Frappe (₹350) or Hot Cappuccino (₹190) paired with a fresh Butter Croissant (₹160)!"
        });
      }
    } catch (error) {
      console.error("AI Barista error:", error);
      res.json({
        reply: "I recommend trying our Brew Haven Special Coffee (₹340) or White Sauce Pasta (₹320) with Cheese Garlic Bread (₹230)!"
      });
    }
  });

  // Vite middleware setup for development/production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
