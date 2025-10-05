// const mongoose = require("mongoose");

// const investmentSchema = new mongoose.Schema({
//   userId: String,
//   amount: Number,
//   pricePerGram: Number,
//   gramsBought: Number,
//   createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model("Investment", investmentSchema);
const mongoose = require("mongoose");

const investmentSchema = new mongoose.Schema({
  userId: String,
  amount: Number,
  pricePerGram: Number,
  gramsBought: Number,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Investment", investmentSchema);
