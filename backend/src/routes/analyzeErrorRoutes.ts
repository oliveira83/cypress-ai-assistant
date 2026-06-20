import { Router } from "express";
import { analyzeErrorController } from "../controllers/analyzeErrorController";

const router = Router();

router.post("/analyze-error", analyzeErrorController);

export default router;