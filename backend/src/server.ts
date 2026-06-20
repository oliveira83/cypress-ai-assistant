import express from "express";
import analyzeErrorRoutes from "./routes/analyzeErrorRoutes";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok"
  });
});

app.use(analyzeErrorRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});