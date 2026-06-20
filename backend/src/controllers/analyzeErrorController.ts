import { Request, Response } from "express";
import { analyzeError } from "../services/errorAnalysisService";

export function analyzeErrorController(
  req: Request,
  res: Response
) {
  const { error } = req.body;

  if (!error) {
    return res.status(400).json({
      message: "Campo error é obrigatório"
    });
  }

  const result = analyzeError(error);

  return res.json(result);
}