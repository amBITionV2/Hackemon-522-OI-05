// const fetch = require("node-fetch");

// function randomIncrement() {
//   return [2, 5, 7][Math.floor(Math.random() * 3)];
// }

// function randomAmount() {
//   return Math.floor(Math.random() * 200) + 50;
// }

// const merchants = ["Swiggy", "Zomato", "Amazon", "Flipkart", "Myntra"];

// setInterval(async () => {
//   try {
//     const inc = randomIncrement();
//     const merchant = merchants[Math.floor(Math.random() * merchants.length)];

//     await fetch("http://localhost:4000/api/add-transaction", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         userId: "user001",
//         amount: randomAmount(),
//         roundup: inc,
//         merchant,
//       }),
//     });

//     console.log(`💰 +₹${inc} from ${merchant}`);
//   } catch (err) {
//     console.error("AutoAdd error:", err.message);
//   }
// }, 5000);







// const fetch = require("node-fetch");

// // List of demo users to add transactions for
// const users = ["user001", "user002", "user003"];

// // Possible transaction increments
// function randomIncrement() {
//   return [2, 5, 7][Math.floor(Math.random() * 3)];
// }

// // Random transaction amount
// function randomAmount() {
//   return Math.floor(Math.random() * 200) + 50;
// }

// // Merchant list
// const merchants = ["Swiggy", "Zomato", "Amazon", "Flipkart", "Myntra"];

// // Function to add a transaction
// async function addTransaction(userId) {
//   const inc = randomIncrement();
//   const merchant = merchants[Math.floor(Math.random() * merchants.length)];

//   const payload = {
//     userId,
//     amount: randomAmount(),
//     roundup: inc,
//     merchant,
//   };

//   try {
//     const response = await fetch("http://localhost:4000/api/add-transaction", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload),
//     });

//     if (!response.ok) {
//       console.error(`Failed to add transaction for ${userId}: ${response.statusText}`);
//       return;
//     }

//     const data = await response.json();
//     console.log(`💰 +₹${inc} from ${merchant} for ${userId}`);
//   } catch (err) {
//     console.error(`AutoAdd error for ${userId}:`, err.message);
//   }
// }

// // Interval to add transactions every 5 seconds for all users
// setInterval(() => {
//   users.forEach((userId) => addTransaction(userId));
// }, 5000);

// // Optional: Immediately add a transaction on server start
// users.forEach((userId) => addTransaction(userId));










const fetch = require("node-fetch");

function randomIncrement() {
  return [2, 5, 7, 1, 4, 9, 3, 8][Math.floor(Math.random() * 8)];
}

function randomAmount() {
  return Math.floor(Math.random() * 200) + 50;
}

// const merchants = ["Swiggy", "Zomato", "Amazon", "Flipkart", "Myntra", "Uber", "Ola", "BigBasket"];
const merchants = [
    "Swiggy",
    "Zomato",
    "Amazon",
    "Flipkart",
    "Myntra",
    "Uber",
    "Ola",
    "BigBasket",
    "Blinkit",
    "Nykaa",
    "MakeMyTrip",
    "BookMyShow",
    "Netflix",
    "Spotify",
    "Airtel",
    "Jio",
    "Decathlon",
    "Croma",
    "Apollo Pharmacy",
    "Zepto",
];

// This function runs once every 3 seconds
setInterval(async () => {
  try {
    const inc = randomIncrement();
    const merchant = merchants[Math.floor(Math.random() * merchants.length)];

    // This is the API call that saves the new transaction to your database
    const response = await fetch("http://localhost:4000/api/add-transaction", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "user001", // It will always add transactions to user001
        amount: randomAmount(),
        roundup: inc,
        merchant,
      }),
    });

    if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
    }

    // This message proves the backend is working and data is being created!
    console.log(`✅ Transaction created: Saved +₹${inc} from a purchase at ${merchant}.`);

  } catch (err) {
    console.error("❌ AutoAdd Script Error:", err.message);
    console.log("   Is your backend server running on port 4000?");
  }
}, 3000); // Runs every 3000 milliseconds (3 seconds)

console.log("🚀 Starting transaction simulator. Will create a new transaction every 3 seconds...");