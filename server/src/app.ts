
import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import authRoutes from "./routes/authRoutes";
import noteRoutes from "./routes/noteRoutes";
import errorHandler from "./middleware/errorMiddleware";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(pinoHttp());
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);


// Health check API
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Notes App API is running",
  });
});
// Global error handler (must be last)
app.use(errorHandler);

export default app;
