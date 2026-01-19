import express from "express";
import { derenderDocumentController } from "../controllers/gemini.controller.js";

const router = express.Router();

router.post("/derender", derenderDocumentController);

export default router;
