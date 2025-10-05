require("dotenv").config();
const mongoose = require("mongoose");

const testDatabaseConnection = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error("❌ MONGODB_URI not found in .env file!");
    return;
  }

  console.log("Attempting to connect to the database...");
  console.log("URI:", uri.replace(/:([^:@\s]+)@/, ':******@')); // Hides password in log

  try {
    // Connect to the database
    await mongoose.connect(uri);

    console.log("\n✅✅✅ DATABASE CONNECTED SUCCESSFULLY! ✅✅✅\n");

    // Perform a simple operation to be 100% sure
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log("Successfully ran a command. Found collections:", collections.map(c => c.name));

  } catch (error) {
    console.error("\n❌❌❌ FAILED TO CONNECT OR RUN COMMAND ❌❌❌\n");
    console.error("The Error was:", error);
  } finally {
    // Disconnect after the test
    await mongoose.disconnect();
    console.log("\nDisconnected from the database.");
  }
};

testDatabaseConnection();