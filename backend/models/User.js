// const mongoose = require("mongoose");

// const transactionSchema = new mongoose.Schema({
//   txnId: Number,
//   merchant: String,
//   amount: Number,
//   roundup: Number,
//   createdAt: { type: Date, default: Date.now }
// });

// const userSchema = new mongoose.Schema({
//   userId: { type: String, unique: true },
//   name: String,
//   totalSaved: { type: Number, default: 0 },
//   investedToGold: { type: Number, default: 0 },
//   transactions: [transactionSchema]
// });

// module.exports = mongoose.model("User", userSchema);
const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  txnId: Number,
  merchant: String,
  amount: Number,
  roundup: Number,
  createdAt: { type: Date, default: Date.now },
});

const userSchema = new mongoose.Schema({
  userId: { type: String, unique: true },
  name: String,
  totalSaved: { type: Number, default: 0 },
  investedToGold: { type: Number, default: 0 },
  transactions: [transactionSchema],
});

module.exports = mongoose.model("User", userSchema);
