import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba (Health Check)
app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "API funcionando perfectamente" });
});

// Arrancar servidor
app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});