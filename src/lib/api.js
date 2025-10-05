// // src/lib/api.js
// const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

// async function request(path, opts = {}) {
//   const res = await fetch(`${API_BASE}${path}`, opts);
//   if (!res.ok) {
//     const text = await res.text().catch(() => "");
//     throw new Error(`API ${path} failed: ${res.status} ${res.statusText} ${text}`);
//   }
//   return res.json().catch(() => ({}));
// }

// export async function getUser(userId) {
//   return request(`/api/user/${encodeURIComponent(userId)}`);
// }

// export async function addTransaction(payload) {
//   return request(`/api/add-transaction`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload),
//   });
// }

// export async function collectSavings(userId) {
//   return request(`/api/collect`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ userId }),
//   });
// }

// export async function invest(userId, amount, pricePerGram) {
//   return request(`/api/invest`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ userId, amount, pricePerGram }),
//   });
// }
// src/api.js









// const API_BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

// // 🧩 Fetch random user data (wallet + transactions) from backend
// export async function fetchRandomUserData() {
//   try {
//     const res = await fetch(`${API_BASE}/api/random-user-data`);
//     if (!res.ok) throw new Error("Failed to fetch user data");
//     const data = await res.json();
//     return data;
//   } catch (err) {
//     console.error("❌ Error fetching random user data:", err);
//     return null;
//   }
// }

// // 🧩 Fetch wallet data by user ID (if needed)
// export async function fetchWallet(userId) {
//   try {
//     const res = await fetch(`${API_BASE}/api/wallet/${userId}`);
//     if (!res.ok) throw new Error("Failed to fetch wallet data");
//     return await res.json();
//   } catch (err) {
//     console.error("❌ Error fetching wallet:", err);
//     return null;
//   }
// }

// // 🧩 Fetch all transactions
// export async function fetchTransactions(userId) {
//   try {
//     const res = await fetch(`${API_BASE}/api/transactions/${userId}`);
//     if (!res.ok) throw new Error("Failed to fetch transactions");
//     return await res.json();
//   } catch (err) {
//     console.error("❌ Error fetching transactions:", err);
//     return [];
//   }
// }

// // 🧩 Poll new backend transactions (simulate realtime)
// export async function pollLatestTransactions(userId) {
//   try {
//     const res = await fetch(`${API_BASE}/api/latest/${userId}`);
//     if (!res.ok) throw new Error("Failed to fetch latest transactions");
//     return await res.json();
//   } catch (err) {
//     console.error("❌ Poll error:", err);
//     return [];
//   }
// }













const API_BASE = "http://localhost:4000";

export async function assignUser() {
  try {
    const res = await fetch(`${API_BASE}/api/assign-user`);
    if (!res.ok) throw new Error("Failed to assign user");
    return await res.json();
  } catch (err) {
    console.error("❌ Error assigning user:", err);
    return null;
  }
}

export async function fetchSimulatedTransaction(userId) {
  try {
    const res = await fetch(`${API_BASE}/api/simulate-transaction/${userId}`);
    if (!res.ok) throw new Error("Failed to fetch simulated transaction");
    return await res.json();
  } catch (err) {
    return null;
  }
}