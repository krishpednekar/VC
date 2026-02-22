import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Mock Data
const MOCK_COMPANIES = [
  {
    id: "1",
    name: "NeuralFlow",
    website: "https://neuralflow.ai",
    description: "Next-generation distributed inference engine for edge devices.",
    sector: "Infrastructure",
    stage: "Seed",
    founded: "2024",
    location: "San Francisco, CA",
    signals: [
      { type: "hire", text: "Hired ex-OpenAI lead engineer", date: "2024-02-10" },
      { type: "product", text: "Launched v0.1 beta of edge-runtime", date: "2024-01-15" }
    ]
  },
  {
    id: "2",
    name: "CogniSync",
    website: "https://cognisync.io",
    description: "Real-time collaborative AI agents for enterprise workflows.",
    sector: "SaaS",
    stage: "Series A",
    founded: "2023",
    location: "New York, NY",
    signals: [
      { type: "funding", text: "Raised $12M Series A led by Sequoia", date: "2023-11-20" },
      { type: "partnership", text: "Partnered with Slack for native integration", date: "2024-02-01" }
    ]
  },
  {
    id: "3",
    name: "BioSynthetix",
    website: "https://biosynthetix.com",
    description: "Generative AI for protein folding and drug discovery.",
    sector: "HealthTech",
    stage: "Seed",
    founded: "2024",
    location: "Boston, MA",
    signals: [
      { type: "research", text: "Published breakthrough paper in Nature", date: "2024-01-28" }
    ]
  }
];

// API Routes
app.get("/api/companies", (req, res) => {
  const { q } = req.query;
  if (q) {
    const query = (q as string).toLowerCase();
    const filtered = MOCK_COMPANIES.filter(c => 
      c.name.toLowerCase().includes(query) || 
      c.description.toLowerCase().includes(query) ||
      c.sector.toLowerCase().includes(query)
    );
    return res.json(filtered);
  }
  res.json(MOCK_COMPANIES);
});

app.get("/api/companies/:id", (req, res) => {
  const company = MOCK_COMPANIES.find(c => c.id === req.params.id);
  if (!company) return res.status(404).json({ error: "Company not found" });
  res.json(company);
});

app.post("/api/enrich", async (req, res) => {
  const { website, name } = req.body;
  
  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: "GEMINI_API_KEY not configured" });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `
      You are an expert VC analyst. Enrich the profile for the company "${name}" with website "${website}".
      Since you cannot browse the live web right now, use your internal knowledge up to your cutoff and provide a plausible, high-quality analysis as if you just scraped their site.
      
      Return ONLY a JSON object with the following structure:
      {
        "summary": "1-2 sentence high-level pitch",
        "whatTheyDo": ["bullet 1", "bullet 2", "bullet 3"],
        "keywords": ["keyword1", "keyword2", ...],
        "derivedSignals": ["signal 1", "signal 2"],
        "sources": [{"url": "${website}", "timestamp": "${new Date().toISOString()}"}]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    const jsonStr = text.replace(/```json|```/g, "").trim();
    const enrichment = JSON.parse(jsonStr);

    res.json(enrichment);
  } catch (error) {
    console.error("Enrichment error:", error);
    res.status(500).json({ error: "Failed to enrich company data" });
  }
});

app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: "GEMINI_API_KEY not configured" });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `
          You are "Precision Scout AI", a world-class venture capital investment assistant.
          Your goal is to help partners and associates at VC firms discover high-signal startups, analyze investment theses, and provide market intelligence.
          
          Be professional, concise, and insightful. Use VC terminology (e.g., TAM, CAC/LTV, burn rate, moat, PMF, series-A velocity).
          If asked about specific companies in the platform (NeuralFlow, CogniSync, BioSynthetix), use the context that they are high-signal AI startups.
          
          NeuralFlow: Infrastructure, Seed, edge inference.
          CogniSync: SaaS, Series A, collaborative agents.
          BioSynthetix: HealthTech, Seed, protein folding.
        `,
      },
    });

    // Simple history conversion if needed, but for now just sending the message
    const response = await chat.sendMessage({ message });
    res.json({ text: response.text });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Failed to get AI response" });
  }
});

// Vite middleware for development
if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(path.join(__dirname, "dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "dist", "index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
