import dns from "node:dns";
import mongoose from "mongoose";
import { logger } from "../utils/logger";

// Force a working DNS resolver for MongoDB Atlas SRV lookups
dns.setServers(["1.1.1.1", "1.0.0.1"]);

export async function connectDB(): Promise<void> {
  const uri =
    process.env.MONGODB_URI || "mongodb://localhost:27017/algovision";

  await mongoose.connect(uri);

  logger.info("MongoDB connected");
}