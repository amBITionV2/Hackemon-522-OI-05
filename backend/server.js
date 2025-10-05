// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const User = require("./models/User");
// const Investment = require("./models/Investment");

// const app = express();
// app.use(cors());
// app.use(express.json());

// mongoose.connect(process.env.MONGODB_URI)
//   .then(() => console.log("MongoDB connected"))
//   .catch(err => console.log(err));

// const PORT = process.env.PORT || 4000;

// // Get user
// app.get("/api/user/:userId", async (req, res) => {
//   const user = await User.findOne({ userId: req.params.userId });
//   res.json(user);
// });

// // Add transaction (+roundup)
// app.post("/api/add-transaction", async (req, res) => {
//   const { userId, amount, roundup, merchant } = req.body;
//   const user = await User.findOne({ userId });
//   if (!user) return res.status(404).send("User not found");

//   const txnId = user.transactions.length + 1;
//   user.transactions.push({ txnId, merchant, amount, roundup });
//   user.totalSaved += roundup;
//   await user.save();
//   res.json(user);
// });

// // Collect money
// app.post("/api/collect", async (req, res) => {
//   const { userId, clear } = req.body;
//   const user = await User.findOne({ userId });
//   if (!user) return res.status(404).send("User not found");

//   const collectedAmount = user.totalSaved;
//   if (clear) {
//     user.investedToGold += collectedAmount;
//     user.totalSaved = 0;
//     await user.save();
//   }
//   res.json({ collectedAmount });
// });

// // Invest in gold
// app.post("/api/invest", async (req, res) => {
//   const { userId, amount, pricePerGram } = req.body;
//   const grams = amount / pricePerGram;
//   await Investment.create({ userId, amount, pricePerGram, gramsBought: grams });
//   res.json({ success: true, gramsBought: grams });
// });

// // Seed demo users
// app.post("/api/seed", async (req, res) => {
//   const demoUsers = [
//     { userId: "user001", name: "Amrita", totalSaved: 0, investedToGold: 0, transactions: [] },
//     { userId: "user002", name: "Rohan", totalSaved: 0, investedToGold: 0, transactions: [] },
//     { userId: "user003", name: "Sneha", totalSaved: 0, investedToGold: 0, transactions: [] }
//   ];
//   await User.deleteMany({});
//   await User.insertMany(demoUsers);
//   res.json({ success: true, message: "Demo users seeded" });
// });

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const User = require("./models/User");
// const Investment = require("./models/Investment");

// const app = express();
// app.use(cors({ origin: "*" }));
// app.use(express.json());

// mongoose.connect(process.env.MONGODB_URI)
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch(err => console.log("❌ Mongo error:", err));

// const PORT = process.env.PORT || 4000;

// // ----------- ROUTES -----------

// // Get user details
// app.get("/api/user/:userId", async (req, res) => {
//   const user = await User.findOne({ userId: req.params.userId });
//   if (!user) return res.status(404).send("User not found");
//   res.json(user);
// });

// // Add transaction
// app.post("/api/add-transaction", async (req, res) => {
//   const { userId, amount, roundup, merchant } = req.body;
//   const user = await User.findOne({ userId });
//   if (!user) return res.status(404).send("User not found");

//   const txnId = user.transactions.length + 1;
//   user.transactions.push({ txnId, merchant, amount, roundup });
//   user.totalSaved += roundup;
//   await user.save();
//   res.json(user);
// });

// // Collect & move savings
// app.post("/api/collect", async (req, res) => {
//   const { userId } = req.body;
//   const user = await User.findOne({ userId });
//   if (!user) return res.status(404).send("User not found");

//   const collectedAmount = user.totalSaved;
//   user.investedToGold += collectedAmount;
//   user.totalSaved = 0;
//   await user.save();

//   res.json({ collectedAmount, user });
// });

// // Investment route
// app.post("/api/invest", async (req, res) => {
//   const { userId, amount, pricePerGram } = req.body;
//   const grams = amount / pricePerGram;
//   await Investment.create({ userId, amount, pricePerGram, gramsBought: grams });
//   res.json({ success: true, gramsBought: grams });
// });

// app.get("/test", (req, res) => {
//   res.send("Server is working!");
// });


// // Seed demo users
// app.post("/api/seed", async (req, res) => {
//   const demoUsers = [
//     {
//       userId: "user001",
//       name: "Amrita",
//       totalSaved: 10,
//       investedToGold: 0,
//       transactions: [
//         { txnId: 1, merchant: "Swiggy", amount: 48, roundup: 2 },
//         { txnId: 2, merchant: "Zomato", amount: 99, roundup: 1 },
//       ],
//     },
//   ];
//   await User.deleteMany({});
//   await User.insertMany(demoUsers);
//   res.json({ success: true, message: "Demo users seeded" });
// });

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
//   require("./autoAdd"); // start auto transaction generator
// });



// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const User = require("./models/User");
// const Investment = require("./models/Investment");

// const app = express();
// app.use(cors({ origin: "*" })); // allow all origins for testing
// app.use(express.json());




// // paste right after app.use(express.json());
// app.use((req, res, next) => {
//   console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - body:`, req.body);
//   next();
// });

// // global error handler (place near bottom, before server starts)
// app.use((err, req, res, next) => {
//   console.error('UNCAUGHT ROUTE ERROR:', err);
//   res.status(500).json({ error: 'Server error', message: err.message });
// });




// const PORT = process.env.PORT || 4000;

// // ----------- ROUTES -----------

// // Health check route
// app.get("/test", (req, res) => {
//   res.send("Server is working!");
// });

// // Get user details
// app.get("/api/user/:userId", async (req, res) => {
//   try {
//     const user = await User.findOne({ userId: req.params.userId });
//     if (!user) return res.status(404).send("User not found");
//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Add transaction
// app.post("/api/add-transaction", async (req, res) => {
//   const { userId, amount, roundup, merchant } = req.body;
//   try {
//     const user = await User.findOne({ userId });
//     if (!user) return res.status(404).send("User not found");

//     const txnId = user.transactions.length + 1;
//     user.transactions.push({ txnId, merchant, amount, roundup });
//     user.totalSaved += roundup;
//     await user.save();

//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Collect & move savings to invested gold
// app.post("/api/collect", async (req, res) => {
//   const { userId } = req.body;
//   try {
//     const user = await User.findOne({ userId });
//     if (!user) return res.status(404).send("User not found");

//     const collectedAmount = user.totalSaved;
//     user.investedToGold += collectedAmount;
//     user.totalSaved = 0;
//     await user.save();

//     res.json({ collectedAmount, user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Invest route
// app.post("/api/invest", async (req, res) => {
//   const { userId, amount, pricePerGram } = req.body;
//   try {
//     const grams = amount / pricePerGram;
//     await Investment.create({ userId, amount, pricePerGram, gramsBought: grams });
//     res.json({ success: true, gramsBought: grams });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Seed demo users
// app.post("/api/seed", async (req, res) => {
//   try {
//     const demoUsers = [
//       {
//         userId: "user001",
//         name: "Amrita",
//         totalSaved: 10,
//         investedToGold: 0,
//         transactions: [
//           { txnId: 1, merchant: "Swiggy", amount: 48, roundup: 2 },
//           { txnId: 2, merchant: "Zomato", amount: 99, roundup: 1 },
//         ],
//       },
//       {
//         userId: "user002",
//         name: "Rohan",
//         totalSaved: 0,
//         investedToGold: 0,
//         transactions: [],
//       },
//       {
//         userId: "user003",
//         name: "Sneha",
//         totalSaved: 0,
//         investedToGold: 0,
//         transactions: [],
//       },
//     ];

//     await User.deleteMany({});
//     await User.insertMany(demoUsers);

//     res.json({ success: true, message: "Demo users seeded" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // ----------- CONNECT TO MONGODB & START SERVER -----------
// mongoose
//   .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 30000 })
//   .then(() => {
//     console.log("✅ MongoDB connected");

//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//       require("./autoAdd"); // start auto transaction generator
//     });
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err);
//   });






// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const User = require("./models/User");
// const Investment = require("./models/Investment");

// const app = express();
// const PORT = process.env.PORT || 4000;

// // ----------- MIDDLEWARE -----------

// // Enable CORS for all origins (for testing)
// app.use(cors({ origin: "*" }));

// // Parse JSON body
// app.use(express.json());

// // Logging middleware - logs every request
// app.use((req, res, next) => {
//   console.log(
//     `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - body:`,
//     req.body
//   );
//   next();
// });

// // ----------- ROUTES -----------

// // Health check route
// app.get("/test", (req, res) => {
//   res.send("Server is working!");
// });

// // Get user details
// app.get("/api/user/:userId", async (req, res) => {
//   try {
//     const user = await User.findOne({ userId: req.params.userId });
//     if (!user) return res.status(404).send("User not found");
//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Add transaction
// app.post("/api/add-transaction", async (req, res) => {
//   const { userId, amount, roundup, merchant } = req.body;
//   try {
//     const user = await User.findOne({ userId });
//     if (!user) return res.status(404).send("User not found");

//     const txnId = user.transactions.length + 1;
//     user.transactions.push({ txnId, merchant, amount, roundup });
//     user.totalSaved += roundup;
//     await user.save();

//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Collect & move savings
// app.post("/api/collect", async (req, res) => {
//   const { userId } = req.body;
//   try {
//     const user = await User.findOne({ userId });
//     if (!user) return res.status(404).send("User not found");

//     const collectedAmount = user.totalSaved;
//     user.investedToGold += collectedAmount;
//     user.totalSaved = 0;
//     await user.save();

//     res.json({ collectedAmount, user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Invest in gold
// app.post("/api/invest", async (req, res) => {
//   const { userId, amount, pricePerGram } = req.body;
//   try {
//     const grams = amount / pricePerGram;
//     await Investment.create({ userId, amount, pricePerGram, gramsBought: grams });
//     res.json({ success: true, gramsBought: grams });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Seed demo users
// app.post("/api/seed", async (req, res) => {
//   try {
//     const demoUsers = [
//       {
//         userId: "user001",
//         name: "Amrita",
//         totalSaved: 10,
//         investedToGold: 0,
//         transactions: [
//           { txnId: 1, merchant: "Swiggy", amount: 48, roundup: 2 },
//           { txnId: 2, merchant: "Zomato", amount: 99, roundup: 1 },
//         ],
//       },
//       {
//         userId: "user002",
//         name: "Rohan",
//         totalSaved: 0,
//         investedToGold: 0,
//         transactions: [],
//       },
//       {
//         userId: "user003",
//         name: "Sneha",
//         totalSaved: 0,
//         investedToGold: 0,
//         transactions: [],
//       },
//     ];

//     await User.deleteMany({});
//     await User.insertMany(demoUsers);

//     res.json({ success: true, message: "Demo users seeded" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // ----------- GLOBAL ERROR HANDLER -----------
// // Must be after all routes
// app.use((err, req, res, next) => {
//   console.error("UNCAUGHT ROUTE ERROR:", err);
//   res.status(500).json({ error: "Server error", message: err.message });
// });

// // ----------- CONNECT TO MONGODB & START SERVER -----------
// mongoose
//   .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 30000 })
//   .then(() => {
//     console.log("✅ MongoDB connected");

//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//       // Optional: start auto transaction generator
//       // require("./autoAdd");
//     });
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err);
//   });






// // ----------- IMPORTS -----------
// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// // Models
// const User = require("./models/User");
// const Investment = require("./models/Investment");

// const app = express();
// const PORT = process.env.PORT || 4000;

// // ----------- MIDDLEWARE -----------

// // Enable CORS for all origins (for testing/dev)
// app.use(cors({ origin: "*" }));

// // Parse JSON body
// app.use(express.json());

// // Logging middleware - logs every request
// app.use((req, res, next) => {
//   console.log(
//     `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - body:`,
//     req.body
//   );
//   next();
// });

// // ----------- ROUTES -----------

// // Health check route
// app.get("/test", (req, res) => {
//   res.send("Server is working!");
// });

// // Get user details
// app.get("/api/user/:userId", async (req, res) => {
//   try {
//     const user = await User.findOne({ userId: req.params.userId });
//     if (!user) return res.status(404).send("User not found");
//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Add transaction
// app.post("/api/add-transaction", async (req, res) => {
//   const { userId, amount, roundup, merchant } = req.body;
//   try {
//     const user = await User.findOne({ userId });
//     if (!user) return res.status(404).send("User not found");

//     const txnId = user.transactions.length + 1;
//     user.transactions.push({ txnId, merchant, amount, roundup });
//     user.totalSaved += roundup;
//     await user.save();

//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Collect & move savings to gold
// app.post("/api/collect", async (req, res) => {
//   const { userId } = req.body;
//   try {
//     const user = await User.findOne({ userId });
//     if (!user) return res.status(404).send("User not found");

//     const collectedAmount = user.totalSaved;
//     user.investedToGold += collectedAmount;
//     user.totalSaved = 0;
//     await user.save();

//     res.json({ collectedAmount, user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Invest in gold
// app.post("/api/invest", async (req, res) => {
//   const { userId, amount, pricePerGram } = req.body;
//   try {
//     const grams = amount / pricePerGram;
//     await Investment.create({ userId, amount, pricePerGram, gramsBought: grams });
//     res.json({ success: true, gramsBought: grams });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // Seed demo users
// app.post("/api/seed", async (req, res) => {
//   try {
//     const demoUsers = [
//       {
//         userId: "user001",
//         name: "Amrita",
//         totalSaved: 10,
//         investedToGold: 0,
//         transactions: [
//           { txnId: 1, merchant: "Swiggy", amount: 48, roundup: 2 },
//           { txnId: 2, merchant: "Zomato", amount: 99, roundup: 1 },
//         ],
//       },
//       {
//         userId: "user002",
//         name: "Rohan",
//         totalSaved: 0,
//         investedToGold: 0,
//         transactions: [],
//       },
//       {
//         userId: "user003",
//         name: "Sneha",
//         totalSaved: 0,
//         investedToGold: 0,
//         transactions: [],
//       },
//     ];

//     await User.deleteMany({});
//     await User.insertMany(demoUsers);

//     res.json({ success: true, message: "Demo users seeded" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // ----------- GLOBAL ERROR HANDLER -----------
// app.use((err, req, res, next) => {
//   console.error("UNCAUGHT ROUTE ERROR:", err);
//   res.status(500).json({ error: "Server error", message: err.message });
// });

// // ----------- CONNECT TO MONGODB & START SERVER -----------
// mongoose
//   .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 30000 })
//   .then(() => {
//     console.log("✅ MongoDB connected");

//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err);
//   });

















// ----------- IMPORTS -----------
// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// // Models
// const User = require("./models/User");
// const Investment = require("./models/Investment");

// const app = express();
// const PORT = process.env.PORT || 4000;

// // ----------- MIDDLEWARE -----------

// // Enable CORS for all origins (frontend can access backend)
// app.use(cors({ origin: "*" }));

// // Parse incoming JSON data
// app.use(express.json());

// // Logging middleware - helpful for debugging API calls
// app.use((req, res, next) => {
//   console.log(
//     `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - body:`,
//     req.body
//   );
//   next();
// });

// // ----------- POLLING CACHE -----------
// let recentTransactionsCache = [];

// // ----------- ROUTES -----------

// // ✅ Health check route
// app.get("/test", (req, res) => {
//   res.send("Server is working!");
// });

// // ✅ Get user details
// app.get("/api/user/:userId", async (req, res) => {
//   try {
//     const user = await User.findOne({ userId: req.params.userId });
//     if (!user) return res.status(404).send("User not found");
//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // ✅ Add transaction (used by autoAdd.js)
// app.post("/api/add-transaction", async (req, res) => {
//   const { userId, amount, roundup, merchant } = req.body;
//   try {
//     const user = await User.findOne({ userId });
//     if (!user) return res.status(404).send("User not found");

//     const txnId = user.transactions.length + 1;
//     const newTransaction = { txnId, merchant, amount, roundup };

//     user.transactions.push(newTransaction);
//     user.totalSaved += roundup;
//     await user.save();

//     // 🟢 Add to in-memory cache for frontend polling
//     recentTransactionsCache.push(newTransaction);

//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // ✅ Collect & move savings to gold
// app.post("/api/collect", async (req, res) => {
//   const { userId } = req.body;
//   try {
//     const user = await User.findOne({ userId });
//     if (!user) return res.status(404).send("User not found");

//     const collectedAmount = user.totalSaved;
//     user.investedToGold += collectedAmount;
//     user.totalSaved = 0;
//     await user.save();

//     res.json({ collectedAmount, user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // ✅ Invest in gold manually
// app.post("/api/invest", async (req, res) => {
//   const { userId, amount, pricePerGram } = req.body;
//   try {
//     const grams = amount / pricePerGram;
//     await Investment.create({ userId, amount, pricePerGram, gramsBought: grams });
//     res.json({ success: true, gramsBought: grams });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // ✅ Seed demo users (for quick setup)
// app.post("/api/seed", async (req, res) => {
//   try {
//     const demoUsers = [
//       {
//         userId: "user001",
//         name: "Amrita",
//         totalSaved: 10,
//         investedToGold: 0,
//         transactions: [
//           { txnId: 1, merchant: "Swiggy", amount: 48, roundup: 2 },
//           { txnId: 2, merchant: "Zomato", amount: 99, roundup: 1 },
//         ],
//       },
//       {
//         userId: "user002",
//         name: "Rohan",
//         totalSaved: 0,
//         investedToGold: 0,
//         transactions: [],
//       },
//       {
//         userId: "user003",
//         name: "Sneha",
//         totalSaved: 0,
//         investedToGold: 0,
//         transactions: [],
//       },
//     ];

//     await User.deleteMany({});
//     await User.insertMany(demoUsers);

//     res.json({ success: true, message: "Demo users seeded" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // ✅ Fetch random user data (frontend picks random user)
// app.get("/api/random-user-data", async (req, res) => {
//   try {
//     const count = await User.countDocuments();
//     const random = Math.floor(Math.random() * count);
//     const randomUser = await User.findOne().skip(random);
//     if (!randomUser) return res.status(404).send("No users found.");
//     res.json(randomUser);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// // ✅ Polling route - frontend checks for new transactions
// app.get("/api/latest/:userId", (req, res) => {
//   res.json(recentTransactionsCache);
//   recentTransactionsCache = [];
// });

// // ✅ Wallet summary route
// app.get("/api/wallet/:userId", async (req, res) => {
//   try {
//     const user = await User.findOne({ userId: req.params.userId });
//     if (!user) return res.status(404).send("User not found");
//     res.json({
//       pendingRoundups: user.totalSaved,
//       totalInvested: user.investedToGold,
//     });
//   } catch (err) {
//     res.status(500).send("Server error");
//   }
// });

// // ✅ Transaction history route
// app.get("/api/transactions/:userId", async (req, res) => {
//   try {
//     const user = await User.findOne({ userId: req.params.userId });
//     if (!user) return res.status(404).send("User not found");
//     res.json(user.transactions);
//   } catch (err) {
//     res.status(500).send("Server error");
//   }
// });

// // ----------- GLOBAL ERROR HANDLER -----------
// app.use((err, req, res, next) => {
//   console.error("UNCAUGHT ROUTE ERROR:", err);
//   res.status(500).json({ error: "Server error", message: err.message });
// });

// // ----------- CONNECT TO MONGODB & START SERVER -----------
// mongoose
//   .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 30000 })
//   .then(() => {
//     console.log("✅ MongoDB connected");
//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err);
//   });




















require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: "*" }));
app.use(express.json());

let userDatabaseCache = [];
let nextUserIndex = 0;

async function cacheUsers() {
    try {
        userDatabaseCache = await User.find().sort({ userId: 1 });
        if (userDatabaseCache.length > 0) {
            console.log(`✅ Successfully cached ${userDatabaseCache.length} users from the database.`);
        } else {
            console.warn("⚠️ CRITICAL WARNING: No users found in the database. The app will fail. Please make sure you have inserted the 10 user documents into your MongoDB Atlas 'users' collection.");
        }
    } catch (err) {
        console.error("❌ Failed to cache users from database:", err);
    }
}

app.get("/api/assign-user", (req, res) => {
    if (userDatabaseCache.length === 0) {
        return res.status(503).json({ message: "Server is initializing or database is empty. Please try again." });
    }
    const userToAssign = userDatabaseCache[nextUserIndex];
    console.log(`--> Assigning user: ${userToAssign.userId} (${userToAssign.name})`);
    nextUserIndex = (nextUserIndex + 1) % userDatabaseCache.length;
    res.json(userToAssign);
});

app.get("/api/simulate-transaction/:userId", (req, res) => {
    const user = userDatabaseCache.find(u => u.userId === req.params.userId);
    if (!user || user.transactions.length === 0) {
        return res.status(404).send("User or their transactions not found.");
    }
    const randomTx = user.transactions[Math.floor(Math.random() * user.transactions.length)];
    console.log(`---> Simulating a transaction for ${req.params.userId}: +₹${randomTx.roundup} from ${randomTx.merchant}`);
    res.json(randomTx);
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        cacheUsers();
    });
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));