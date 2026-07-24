import express from "express";
import swaggerUi from "swagger-ui-express";

import meterRoutes from "./routes/meterRoutes.js";
import swaggerSpec from "./swagger/swagger.js";

const app = express();

// Parse JSON request bodies
app.use(express.json());

// Health Check
app.get("/", (req, res) => {
  res.status(200).json({
    name: "Flock Energy API",
    version: "1.0.0",
    status: "Running",
  });
});

// API Routes
app.use("/api/v1", meterRoutes);

// Swagger Documentation
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// OpenAPI JSON
app.get("/openapi.json", (req, res) => {
  res.status(200).json(swaggerSpec);
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;