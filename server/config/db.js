import mongoose from 'mongoose';

let retryTimer = null;

// Cache connection promise across warm serverless invocations in the same isolate
const getCached = () => {
  if (!globalThis._refrainMongoose) {
    globalThis._refrainMongoose = { conn: null, promise: null };
  }
  return globalThis._refrainMongoose;
};

export const getIsDBConnected = () => mongoose.connection.readyState === 1;

// Register connection lifecycle listeners once
if (!globalThis._refrainMongooseListenersAttached) {
  globalThis._refrainMongooseListenersAttached = true;

  mongoose.connection.on('connected', () => {
    if (retryTimer) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
    console.log(`✅ MongoDB Connected: ${mongoose.connection.host} / Database: ${mongoose.connection.name}`);
  });

  mongoose.connection.on('disconnected', () => {
    const cached = getCached();
    cached.conn = null;
    cached.promise = null;
    console.warn('⚠️ MongoDB disconnected.');
  });
}

/**
 * Connects to MongoDB Atlas using a cached connection promise so concurrent
 * requests and warm Vercel serverless invocations reuse the same connection.
 */
export const connectDB = async () => {
  const cached = getCached();

  if (mongoose.connection.readyState === 1) {
    cached.conn = mongoose.connection;
    return cached.conn;
  }

  const mongoUri = process.env.MONGO_URI?.trim();
  if (!mongoUri) {
    throw new Error('MONGO_URI environment variable is missing');
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoUri, {
        serverSelectionTimeoutMS: 10000,
        bufferCommands: false
      })
      .then((mongooseInstance) => {
        cached.conn = mongooseInstance.connection;
        return cached.conn;
      })
      .catch((error) => {
        cached.promise = null;
        cached.conn = null;
        console.error(`❌ MongoDB Connection Error: ${error.message}`);

        // Preserve background retry timer in local long-running dev, disable on Vercel serverless
        if (!process.env.VERCEL && !retryTimer) {
          console.error('👉 Tip: Verify MongoDB Atlas Network Access allows your IP (or 0.0.0.0/0). Retrying in 5s...');
          retryTimer = setTimeout(() => {
            retryTimer = null;
            connectDB().catch(() => {});
          }, 5000);
        }

        throw error;
      });
  }

  return cached.promise;
};
