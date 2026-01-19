import { derenderDocument } from "../services/gemini.service.js";

export const derenderDocumentController = async (req, res) => {
  try {
    const { filepath } = req.body;

    // 1. Validation
    if (!filepath) {
      return res
        .status(400)
        .json({ error: "filepath is required in request body" });
    }

    // 2. Call the Service
    const result = await derenderDocument(filepath);

    // 3. Success Response
    res.status(200).json({
      success: true,
      markdown: result,
    });
  } catch (error) {
    // 4. Error Handling
    console.error("Controller Error:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
};
