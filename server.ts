import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import authRoutes from "./routes/auth.ts";
import meRoutes from "./routes/me.ts";

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ message: "Server is running!" }));

app.use("/api/auth", authRoutes); // contains POST /login
app.use("/api/auth", meRoutes);   // contains GET /me

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});
