
import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import authRoutes from "./routes/authRoutes";
import noteRoutes from "./routes/noteRoutes";
import errorHandler from "./middleware/errorMiddleware";

const app = express();

app.disable("x-powered-by");

// Allow requests only from approved frontend origins
const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL,
].filter((origin): origin is string => Boolean(origin));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);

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
