import mongoose from "mongoose";
import { getEnv } from "@/lib/env";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cache = globalThis.mongooseCache ?? { conn: null, promise: null };
globalThis.mongooseCache = cache;

export async function connectDB(): Promise<typeof mongoose> {
  if (cache.conn) return cache.conn;

  if (!cache.promise) {
    const { MONGODB_URI } = getEnv();
    cache.promise = mongoose
      .connect(MONGODB_URI, { serverSelectionTimeoutMS: 10_000 })
      .then((connection) => connection)
      .catch((error: unknown) => {
        cache.promise = null;
        const detail = error instanceof Error ? error.message : "Unknown connection error";
        throw new Error(`Unable to connect to MongoDB: ${detail}`);
      });
  }

  cache.conn = await cache.promise;
  return cache.conn;
}
