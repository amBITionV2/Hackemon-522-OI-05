const mongoose = require("mongoose");
require("dotenv").config();
const User = require("./models/User");

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

async function seed() {
  const demoUsers = [
    { userId: "user001", name: "Amrita", totalSaved: 324, investedToGold: 0, transactions: [
      { txnId: 1, merchant: "Swiggy", amount: 48, roundup: 2 },
      { txnId: 2, merchant: "Zomato", amount: 99, roundup: 1 }
    ]},
    { userId: "user002", name: "Rohan", totalSaved: 150, investedToGold: 0, transactions: [] },
    { userId: "user003", name: "Sneha", totalSaved: 200, investedToGold: 0, transactions: [] }
  ];
  await User.deleteMany({});
  await User.insertMany(demoUsers);
  console.log("Demo users seeded");
  mongoose.connection.close();
}

seed();
