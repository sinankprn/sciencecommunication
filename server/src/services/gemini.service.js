import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../prompts/prompts.js";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

export async function derenderDocument(filepath) {
  const fullPath = path.join(__dirname, "../uploads", filepath);

  console.log("Looking for file at:", fullPath);

  const contents = [
    { text: "Extract the contents from this document in markdown." },
    {
      inlineData: {
        mimeType: "application/pdf",
        data: Buffer.from(fs.readFileSync(fullPath)).toString("base64"),
      },
    },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: contents,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      temperature: 0,
    },
  });

  return response.text;
}
