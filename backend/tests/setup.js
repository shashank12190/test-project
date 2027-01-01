import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";

let mongo;

// test ke liye nakli secret, asli .env wala nahi
process.env.JWT_SECRET = "test-secret";

// pehli baar MongoDB binary download hota hai, isliye lamba timeout
beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
}, 120000);

// har test ke baad data saaf (indexes rehte hain)
afterEach(async () => {
  const collections = Object.values(mongoose.connection.collections);
  await Promise.all(collections.map((c) => c.deleteMany({})));
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo?.stop();
});
