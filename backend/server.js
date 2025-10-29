import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "openai/gpt-oss-120b"; // You can change model if needed

app.post("/enhance", async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: "Prompt is required" });

  try {
    const response = await axios.post(
      GROQ_API_URL,
      {
        model: MODEL,
        messages: [
          {
            role: "system",
            content: `
You are an AI prompt enhancement and evaluation assistant.
Your task:
1. Enhance the user's prompt for clarity, tone, and specificity.
2. Evaluate it on a scale of 0–100 for effectiveness (clarity, intent, structure).
3. Provide a short reason for the score.

Return the response strictly in JSON format:
{
  "enhanced_prompt": "your improved version",
  "score": number,
  "reason": "why you gave that score"
}
            `,
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Extract AI response text
    const rawText = response.data.choices[0].message.content.trim();

    // Try parsing JSON (Groq might return plain text sometimes)
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      // Fallback: Return as plain text if parsing fails
      parsed = {
        enhanced_prompt: rawText,
        score: null,
        reason: "Parsing failed",
      };
    }

    res.json(parsed);
  } catch (error) {
    console.error("Groq API Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to enhance prompt" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
