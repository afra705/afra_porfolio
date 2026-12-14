import mongoose from "mongoose";

const DEFAULT_SERVER_SELECTION_TIMEOUT_MS = 10_000;
const DEFAULT_MAX_POOL_SIZE = 10;

interface MongooseCache {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

/**
 * Next.js hot reloads server modules in development, so the connection has to
 * live on `globalThis`. Without this cache every edit would open a new pool.
 */
const globalForMongoose = globalThis as typeof globalThis & {
  __afraMongooseCache?: MongooseCache;
};

const cache: MongooseCache =
  globalForMongoose.__afraMongooseCache ?? {
    connection: null,
    promise: null,
  };

globalForMongoose.__afraMongooseCache = cache;

function getDatabaseName(): string | undefined {
  const value = process.env.MONGODB_DB?.trim();
  return value ? value : undefined;
}

/**
 * Connect once and reuse the connection. The URI can be passed explicitly so
 * integration tests can point at an in-memory MongoDB instance.
 */
export async function connectMongoDB(
  uri: string | undefined = process.env.MONGODB_URI,
): Promise<typeof mongoose> {
  const connectionString = uri?.trim();

  if (!connectionString) {
    throw new Error(
      "MONGODB_URI is not configured. Add it to .env.local (see .env.example) before using the database.",
    );
  }

  if (cache.connection && mongoose.connection.readyState === 1) {
    return cache.connection;
  }

  if (!cache.promise) {
    const databaseName = getDatabaseName();

    cache.promise = mongoose
      .connect(connectionString, {
        ...(databaseName ? { dbName: databaseName } : {}),
        bufferCommands: false,
        maxPoolSize: DEFAULT_MAX_POOL_SIZE,
        serverSelectionTimeoutMS: DEFAULT_SERVER_SELECTION_TIMEOUT_MS,
      })
      .then((instance) => {
        cache.connection = instance;
        return instance;
      })
      .catch((error: unknown) => {
        cache.promise = null;
        throw error;
      });
  }

  return cache.promise;
}

/** Close the shared connection; mainly used by tests and graceful shutdowns. */
export async function disconnectMongoDB(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  cache.connection = null;
  cache.promise = null;
}

/** `true` while the shared Mongoose connection is usable. */
export function isMongoConnected(): boolean {
  return mongoose.connection.readyState === 1;
}
