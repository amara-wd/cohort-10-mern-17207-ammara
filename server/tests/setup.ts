import process from "node:process";
import mongoose from "mongoose";
import { before, after } from "mocha";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer: MongoMemoryServer;

process.env.JWT_SECRET = "test-jwt-secret-for-notes-app";

before(async () => {
  mongoServer = await MongoMemoryServer.create({
   instance: {
  launchTimeout: 60000,
},
  });

  const mongoUri = mongoServer.getUri();

  await mongoose.connect(mongoUri);
});

after(async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  }

  if (mongoServer) {
    await mongoServer.stop();
  }
});