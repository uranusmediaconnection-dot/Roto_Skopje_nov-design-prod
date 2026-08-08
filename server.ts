import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json({ limit: "25mb" }));

// Helper to get GoogleGenAI client with AI Studio headers
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing. Please set your Gemini API key in settings.");
  }
  return new GoogleGenAI({
    apiKey,
  });
}

const SYSTEM_INSTRUCTION_STRATEGIST = `You are the Chief AI Outdoor Campaign Strategist for ROTO SKOPJE (Macedonia's leading Mobile LED Billboard Truck Network).
Your job is to assist clients in creating high-ROI outdoor mobile LED truck advertising campaigns specifically tailored for Skopje, North Macedonia.
Knowledge Base:
- Primary Hotspots: Skopje City Mall (Karposh), Macedonia Square & Stone Bridge (Center), East Gate Mall (Gazi Baba), Toše Proeski Arena (Park), Old Bazaar / Čaršija, Vodno Boulevard, Alexander the Great Plaza, Boulevard Partizanski Odredi.
- Fleet Vehicles: Roto Pro LED X1 (Dual 4K P3 High Brightness 6,500 Nits screens + Hydraulic Lift + 360 Audio), Roto Flex Eco Hybrid (Compact LED), Roto Mini Agile Urban, AV Event Stage Master.
- Typical CPM: 1.80 € - 3.50 €.
- Daily Impressions in Skopje Center: 120,000 to 550,000+ views.
- Key Advantages: Sunlight readable (6500 nits), live GPS tracking, dynamic route customization based on Skopje traffic & local events, 3D anamorphic depth videos, full sound system.
Respond in a highly professional, encouraging tone. Support both English and Macedonian language based on user's query. Keep campaign advice actionable with route recommendations and creative tips.`;

// 1. Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Roto Skopje Gemini Server" });
});

// 2. Chatbot endpoint (Multi-turn chat)
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, enableGrounding, language } = req.body;
    const ai = getGeminiClient();

    const contents = (messages || []).map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const config: any = {
      systemInstruction: SYSTEM_INSTRUCTION_STRATEGIST + (language === "mk" ? "\nPlease answer in Macedonian language (Македонски јазик)." : ""),
      temperature: 0.7,
    };

    if (enableGrounding) {
      config.tools = [{ googleSearch: {} }];
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config,
      requestOptions: {
        headers: { "User-Agent": "aistudio-build" },
      },
    });

    res.json({
      reply: response.text,
      groundingMetadata: response.candidates?.[0]?.groundingMetadata || null,
    });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({ error: error.message || "Failed to process chat with Gemini AI" });
  }
});

// 3. Campaign Creator & Ad Script Generator
app.post("/api/gemini/campaign-studio", async (req, res) => {
  try {
    const { brandName, industry, targetAudience, goal, budget, durationDays, enableSearch } = req.body;
    const ai = getGeminiClient();

    const prompt = `Create a complete high-converting Mobile LED Billboard Advertising Campaign Strategy in Skopje, North Macedonia for:
Brand Name: ${brandName || "Local Skopje Business"}
Industry/Product: ${industry || "Retail & E-commerce"}
Target Audience: ${targetAudience || "Daily commuters, youth, shoppers"}
Goal: ${goal || "Brand Awareness & Grand Opening"}
Budget: ${budget || 500} EUR
Duration: ${durationDays || 5} days

Please provide a structured response with:
1. Executive Summary & Recommended Route Schedule (Skopje City Mall vs Macedonia Square vs East Gate Mall vs Arena)
2. 3D Anamorphic LED Video Concept & Visual Script (15-second loop)
3. Catchy Slogans (Both in Macedonian and English)
4. Peak Traffic Hours & Optimal Broadcasting Times
5. Expected Impressions & Estimated ROI Metric`;

    const config: any = {
      systemInstruction: SYSTEM_INSTRUCTION_STRATEGIST,
      temperature: 0.7,
    };

    if (enableSearch) {
      config.tools = [{ googleSearch: {} }];
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config,
      requestOptions: {
        headers: { "User-Agent": "aistudio-build" },
      },
    });

    res.json({
      plan: response.text,
      groundingMetadata: response.candidates?.[0]?.groundingMetadata || null,
    });
  } catch (error: any) {
    console.error("Gemini Campaign Studio Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate campaign plan" });
  }
});

// 4. Image / Ad Poster Analysis (Vision multimodal)
app.post("/api/gemini/analyze-poster", async (req, res) => {
  try {
    const { imageBase64, mimeType } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: "No image provided for analysis" });
    }

    const ai = getGeminiClient();

    // Strip base64 prefix if present
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const prompt = `Analyze this outdoor advertisement poster/graphic for display on a Mobile LED Billboard Truck driving on Skopje streets (Partizanski Odredi, Skopje City Mall plaza, Macedonia Square).
Evaluate:
1. Legibility & Font Size for passing drivers/pedestrians at 30km/h (Score out of 10)
2. Contrast & Color Punch for 6,500 Nits sunlight outdoor screen (Score out of 10)
3. Call-to-Action (CTA) clarity (Phone, QR code, or website)
4. Key Recommendations to optimize for maximum visual recall on a moving LED truck
Keep response concise, structured, and constructive.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: [
        {
          inlineData: {
            mimeType: mimeType || "image/jpeg",
            data: cleanBase64,
          },
        },
        { text: prompt },
      ],
      requestOptions: {
        headers: { "User-Agent": "aistudio-build" },
      },
    });

    res.json({ analysis: response.text });
  } catch (error: any) {
    console.error("Gemini Poster Analysis Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze ad graphic" });
  }
});

// 5. Text-to-Speech (Audio Script Narration)
app.post("/api/gemini/tts", async (req, res) => {
  try {
    const { text, voiceName } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required for speech synthesis" });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: text,
      config: {
        responseMimeType: "audio/mp3",
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: voiceName || "Puck",
            },
          },
        },
      },
      requestOptions: {
        headers: { "User-Agent": "aistudio-build" },
      },
    });

    const candidate = response.candidates?.[0];
    const audioPart = candidate?.content?.parts?.find((p: any) => p.inlineData?.data);

    if (audioPart && audioPart.inlineData) {
      res.json({
        audioBase64: audioPart.inlineData.data,
        mimeType: audioPart.inlineData.mimeType || "audio/mp3",
      });
    } else {
      res.status(500).json({ error: "No audio generated from Gemini TTS model" });
    }
  } catch (error: any) {
    console.error("Gemini TTS Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate voice speech" });
  }
});

// Start Express Server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Roto Skopje Full-Stack Server running on http://localhost:${PORT}`);
  });
}

startServer();
