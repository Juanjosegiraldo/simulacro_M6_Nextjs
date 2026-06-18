import mongoose from "mongoose";
import dns from "node:dns";

// Some local networks block DNS SRV lookups that mongodb+srv:// needs,
// failing with "querySrv ECONNREFUSED". Forcing public DNS servers in
// development works around it; Vercel/production resolves SRV correctly.
if (process.env.NODE_ENV !== "production") {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const MONGODB_URI = process.env.MONGODB_URI;

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalWithMongoose = global as typeof globalThis & {
  mongooseCache?: MongooseCache;
};

const cached: MongooseCache = globalWithMongoose.mongooseCache ?? {
  conn: null,
  promise: null,
};

globalWithMongoose.mongooseCache = cached;

/**
 * Connects to MongoDB Atlas reusing cached connections.
 * Every API route must call this before touching models.
 */
const connectDB = async () => {
  if (!MONGODB_URI) {
    throw new Error(
      "Missing MONGODB_URI environment variable. Set it in .env.local and Vercel.",
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
};

export default connectDB;
