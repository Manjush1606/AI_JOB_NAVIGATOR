import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import pdfParse from "pdf-parse";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MODEL = process.env.OLLAMA_MODEL || "llama3";

app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const upload = multer({ dest: "uploads/" });

/**
 * Utility: Extract text from PDF
 */
async function extractText(filePath, mimetype) {
  if (mimetype === "application/pdf") {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } else {
    return fs.readFileSync(filePath, "utf8");
  }
}

/**
 * POST /api/analyze
 * Upload resume + JD → analyze with Llama3
 */
app.post("/api/analyze", upload.single("resume"), async (req, res) => {
  try {
    const { jd } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ error: "Resume file is required" });

    const resumeText = await extractText(file.path, file.mimetype);

    // Prompt for analysis
    const prompt = `
You are an AI career navigator. Compare this resume with the given job description.
1. Give a fit score (0–100).
2. List missing skills.
3. Suggest learning resources.
4. Generate a cover letter draft.

Resume:
${resumeText}

Job Description:
${jd}
    `;

    // Send request to Ollama
    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: MODEL,
        prompt,
      },
      { responseType: "json" }
    );

    res.json({ result: response.data.response });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
