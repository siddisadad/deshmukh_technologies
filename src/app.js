import express from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { services } from "./data/services.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.get("/api/services", (_req, res) => {
    res.json({ count: services.length, services });
  });

  app.get("/api/services/:id", (req, res) => {
    const service = services.find((s) => s.id === req.params.id);
    if (!service) {
      return res.status(404).json({ error: "service_not_found", id: req.params.id });
    }
    res.json(service);
  });

  app.use(express.static(path.join(__dirname, "..", "public")));

  return app;
}
