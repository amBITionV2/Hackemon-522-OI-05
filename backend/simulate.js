const fetch = require("node-fetch");

function randomIncrement() {
  return [2, 5, 7][Math.floor(Math.random() * 3)];
}

setInterval(async () => {
  const inc = randomIncrement();
  const merchants = ["Swiggy", "Zomato", "Amazon"];
  const merchant = merchants[Math.floor(Math.random() * merchants.length)];

  await fetch("http://localhost:4000/api/add-transaction", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId: "user001", amount: Math.floor(Math.random()*200)+50, roundup: inc, merchant })
  });

  console.log(`+${inc} added from ${merchant}`);
}, 5000);
