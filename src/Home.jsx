
// import React, { useState, useEffect, useRef } from 'react';
// import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
// import { motion, AnimatePresence, useInView } from 'framer-motion';
// // --- CHANGE DONE HERE: Added AtSign for the login modal ---
// import { DollarSign, Zap, Bell, ArrowRight, TrendingUp, CheckCircle, Wallet, Activity, User, Lock, Rocket, Award, PlusCircle, LogOut, ShieldCheck, PieChart, Users, AtSign } from 'lucide-react';
// import { Link } from 'react-router-dom';

// // --- DUMMY DATA ---
// const initialWalletSummary = {
//   pendingRoundups: 324.50,
//   savedThisMonth: 1280.00,
//   totalInvested: 7500.00,
// };

// const recentTransactions = [
//   { id: 1, merchant: 'Swiggy', category: 'Food', spent: 340, saved: 10, icon: '🍔' },
//   { id: 2, merchant: 'Myntra', category: 'Shopping', spent: 2488, saved: 12, icon: '🛍️' },
//   { id: 3, merchant: 'Uber Auto', category: 'Travel', spent: 175, saved: 5, icon: '🚗' },
//   { id: 4, merchant: 'Airtel', category: 'Bills', spent: 799, saved: 1, icon: '📺' },
// ];

// const yearlySavingsData = [
//   { name: 'Jan', savings: 400 }, { name: 'Feb', savings: 300 }, { name: 'Mar', savings: 500 },
//   { name: 'Apr', savings: 780 }, { name: 'May', savings: 600 }, { name: 'Jun', savings: 800 },
//   { name: 'Jul', savings: 950 }, { name: 'Aug', savings: 1100 }, { name: 'Sep', savings: 1280 },
//   { name: 'Oct', savings: 1400 }, { name: 'Nov', savings: 1650 }, { name: 'Dec', savings: 1800 },
// ];

// const weeklySavingsData = [
//     { name: 'Mon', savings: 60 }, { name: 'Tue', savings: 45 }, { name: 'Wed', savings: 80 },
//     { name: 'Thu', savings: 55 }, { name: 'Fri', savings: 120 }, { name: 'Sat', savings: 90 },
//     { name: 'Sun', savings: 30 },
// ];

// const initialGoals = [
//   { id: 1, name: 'Thailand Trip', target: 75000, saved: 22500, icon: '✈️' },
//   { id: 2, name: 'Sony WH-1000XM5', target: 25000, saved: 18000, icon: '🎧' },
// ];

// const communityData = [
//     { rank: 1, name: 'Riya S.', savings: 2150 },
//     { rank: 2, name: 'Karan M.', savings: 1980 },
//     { rank: 3, name: 'You', savings: 1280, isUser: true },
//     { rank: 4, name: 'Neha P.', savings: 1150 },
//     { rank: 5, name: 'Amit J.', savings: 990 },
// ];


// // --- UI COMPONENTS ---

// const AnimatedGradientBackground = () => (
//     <div className="absolute inset-0 -z-10 overflow-hidden">
//         <motion.div 
//             className="absolute top-0 left-0 h-[50rem] w-[50rem] bg-orange-900/50 rounded-full blur-[10rem]"
//             animate={{ 
//                 x: [-100, 100, -100],
//                 y: [-100, 100, -100],
//                 scale: [1, 1.2, 1],
//                 rotate: [0, 180, 360],
//             }}
//             transition={{
//                 duration: 40,
//                 ease: "easeInOut",
//                 repeat: Infinity,
//                 repeatType: "mirror"
//             }}
//         />
//         <motion.div 
//             className="absolute bottom-0 right-0 h-[50rem] w-[50rem] bg-amber-900/40 rounded-full blur-[10rem]"
//             animate={{ 
//                 x: [100, -100, 100],
//                 y: [100, -100, 100],
//                 scale: [1, 1.1, 1],
//                 rotate: [0, -180, -360],
//             }}
//             transition={{
//                 duration: 50,
//                 ease: "easeInOut",
//                 repeat: Infinity,
//                 repeatType: "mirror"
//             }}
//         />
//     </div>
// );

// const Section = ({ children }) => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

//     return (
//         <motion.section
//             ref={ref}
//             initial={{ opacity: 0, y: 50 }}
//             animate={isInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="mb-16"
//         >
//             {children}
//         </motion.section>
//     );
// };


// const ModalContainer = ({ children }) => (
//     <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
//     >
//         <AnimatedGradientBackground />
//         {children}
//     </motion.div>
// );

// const LoginModal = ({ onLogin }) => {
//     const [username, setUsername] = useState('');
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [errors, setErrors] = useState({});

//     const validate = () => {
//         const newErrors = {};
//         if (!username.trim()) newErrors.username = 'Username is required';
//         if (!email.trim()) {
//             newErrors.email = 'Email is required';
//         } else if (!/\S+@\S+\.\S+/.test(email)) {
//             newErrors.email = 'Please enter a valid email address';
//         }
//         if (!password) {
//             newErrors.password = 'Password is required';
//         } else if (password.length < 8) {
//             newErrors.password = 'Password must be at least 8 characters long';
//         }
//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const handleLoginClick = () => {
//         if (validate()) {
//             onLogin({ username, email, password });
//         }
//     };

//     const isFormValid = username && email && password;

//     return (
//         <motion.div
//             initial={{ y: 50, opacity: 0 }}
//             animate={{ y: 0, opacity: 1, transition: { type: 'spring' } }}
//             className="bg-gray-900/50 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl shadow-orange-500/10"
//         >
//             <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
//             <p className="text-gray-400 mb-8">Login to continue your savings journey.</p>
//             <div className="space-y-2 text-left">
//                 <div className="relative">
//                     <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
//                     <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className={`w-full bg-gray-800 border ${errors.username ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
//                 </div>
//                 {errors.username && <p className="text-red-500 text-xs mt-1 ml-1">{errors.username}</p>}
                
//                 <div className="relative mt-2">
//                     <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
//                     <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full bg-gray-800 border ${errors.email ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
//                 </div>
//                 {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                
//                 <div className="relative mt-2">
//                     <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
//                     <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={`w-full bg-gray-800 border ${errors.password ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
//                 </div>
//                 {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
//             </div>
//             <motion.button
//                 whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(249, 115, 22, 0.4)' }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={handleLoginClick}
//                 disabled={!isFormValid}
//                 className="w-full mt-8 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 hover:bg-orange-500 disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//                 Login Securely
//             </motion.button>
//         </motion.div>
//     );
// };

// const UpiLinkModal = ({ onComplete }) => (
//     <motion.div
//         initial={{ y: 50, opacity: 0 }}
//         animate={{ y: 0, opacity: 1, transition: { type: 'spring' } }}
//         className="bg-gray-900/50 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl shadow-orange-500/10"
//     >
//         <motion.div initial={{ scale: 0 }} animate={{ scale: 1, transition: { delay: 0.2, type: 'spring' } }}>
//             <Zap className="mx-auto h-16 w-16 text-orange-400 bg-orange-500/10 p-3 rounded-full border-2 border-orange-500/30" />
//         </motion.div>
//         <h2 className="text-2xl font-bold text-white mt-6">One Last Step: Link UPI</h2>
//         <p className="text-gray-400 mt-2">Enable auto-savings by securely linking your UPI ID. This is how the magic happens!</p>
//         <motion.button
//             whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(249, 115, 22, 0.4)' }}
//             whileTap={{ scale: 0.95 }}
//             onClick={onComplete}
//             className="w-full mt-8 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 hover:bg-orange-500"
//         >
//             Link and Authorize
//         </motion.button>
//     </motion.div>
// );

// const SuccessPopup = ({ message, onDone }) => {
//     useEffect(() => {
//         const timer = setTimeout(onDone, 2500);
//         return () => clearTimeout(timer);
//     }, [onDone]);

//     return (
//         <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-green-500/90 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-3 shadow-2xl z-50">
//             <CheckCircle className="h-6 w-6" />
//             <span>{message}</span>
//         </motion.div>
//     );
// };

// const Dashboard = ({ onLogout, username }) => {
//     const [wallet, setWallet] = useState(initialWalletSummary);
//     const [goals, setGoals] = useState(initialGoals);
//     const [showSuccess, setShowSuccess] = useState(null);
//     const [activeBar, setActiveBar] = useState(null);
    
//     const handleAction = (type) => {
//         if (wallet.pendingRoundups === 0) return;
//         if (type === 'withdraw') {
//             setShowSuccess(`₹${wallet.pendingRoundups.toFixed(2)} Withdrawn!`);
//             setWallet(prev => ({ ...prev, pendingRoundups: 0 }));
//         }
//     };

//     const GoalCard = ({ goal }) => {
//         const percentage = (goal.saved / goal.target) * 100;
//         return (
//             <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700/50 hover:border-orange-500/50 transition-colors duration-300">
//                 <div className="flex items-center gap-4">
//                     <div className="text-3xl bg-gray-700 p-3 rounded-lg">{goal.icon}</div>
//                     <div>
//                         <p className="font-bold text-white">{goal.name}</p>
//                         <p className="text-sm text-orange-400">{Math.round(percentage)}% Complete</p>
//                     </div>
//                 </div>
//                 <div className="mt-4">
//                     <div className="flex justify-between text-xs text-gray-400 mb-1">
//                         <span>₹{goal.saved.toLocaleString()}</span>
//                         <span>₹{goal.target.toLocaleString()}</span>
//                     </div>
//                     <div className="w-full bg-gray-700 rounded-full h-2">
//                         <motion.div
//                             className="bg-gradient-to-r from-orange-500 to-amber-500 h-2 rounded-full"
//                             initial={{ width: 0 }}
//                             animate={{ width: `${percentage}%` }}
//                             transition={{ duration: 1.5, ease: 'easeOut' }}
//                         />
//                     </div>
//                 </div>
//             </div>
//         );
//     };
    
//     return (
//         <div className="bg-black text-white min-h-screen font-sans">
//           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//             <AnimatePresence>{showSuccess && <SuccessPopup message={showSuccess} onDone={() => setShowSuccess(null)} />}</AnimatePresence>
//             <header className="flex justify-between items-center py-8">
//                 <div>
//                     <h1 className="text-3xl font-bold text-gray-100">RoundUp</h1>
//                 </div>
//                 <div className="flex items-center gap-4">
//                     <p className="text-gray-300 hidden sm:block">Welcome, {username || 'User'}</p>
//                     <motion.button 
//                         onClick={onLogout}
//                         whileHover={{scale: 1.05}}
//                         whileTap={{scale: 0.95}}
//                         className="flex items-center gap-2 text-gray-400 hover:text-white font-semibold bg-gray-800/50 border border-gray-700/80 px-4 py-2 rounded-lg">
//                         <LogOut size={16}/>
//                         <span className="hidden sm:inline">Logout</span>
//                     </motion.button>
//                     <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center font-bold text-white border-2 border-orange-500/50">
//                         {(username && username[0].toUpperCase()) || 'U'}
//                     </div>
//                 </div>
//             </header>

//             <main>
//                 <Section>
//                     <div className="text-center py-16">
//                         <motion.h2 
//                             initial={{ opacity: 0, y:20 }}
//                             animate={{ opacity: 1, y:0 }}
//                             transition={{ duration: 0.8, delay: 0.2 }}
//                             className="text-4xl md:text-5xl font-bold text-gray-200"
//                         >Your Change, Your Future.</motion.h2>
//                         <motion.p 
//                             initial={{ opacity: 0, y:20 }}
//                             animate={{ opacity: 1, y:0 }}
//                             transition={{ duration: 0.8, delay: 0.4 }}
//                             className="text-gray-400 mt-4 max-w-xl mx-auto"
//                         >Here is a complete overview of your automated savings and investments.</motion.p>
//                     </div>
//                 </Section>
              
//                 <Section>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <div className="flex items-center gap-3 text-gray-400"><Activity size={20}/> Pending Roundups</div>
//                             <p className="text-4xl lg:text-5xl font-bold mt-2 text-orange-400">₹{wallet.pendingRoundups.toFixed(2)}</p>
//                         </div>
//                         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <div className="flex items-center gap-3 text-gray-400"><TrendingUp size={20}/> Saved This Month</div>
//                             <p className="text-4xl lg:text-5xl font-bold mt-2">₹{wallet.savedThisMonth.toFixed(2)}</p>
//                         </div>
//                         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <div className="flex items-center gap-3 text-gray-400"><ShieldCheck size={20}/> Total Invested</div>
//                             <p className="text-4xl lg:text-5xl font-bold mt-2">₹{wallet.totalInvested.toFixed(2)}</p>
//                         </div>
//                     </div>
//                 </Section>
                
//                 <Section>
//                    <div className="bg-gradient-to-br from-orange-600 to-amber-700 p-8 rounded-2xl text-white text-center shadow-2xl shadow-orange-600/20 flex flex-col justify-center">
//                         <Wallet className="h-12 w-12 mx-auto text-white/80" />
//                         <p className="text-xl font-semibold mt-3">Ready to Invest?</p>
//                         <p className="text-5xl font-bold">₹{wallet.pendingRoundups.toFixed(2)}</p>
//                         <div className="flex gap-4 mt-6 w-full max-w-md mx-auto">
//                             <Link to="/gold" className="flex-1">
//                                 <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full bg-white/20 backdrop-blur-sm font-bold py-3 px-4 rounded-lg cursor-pointer">
//                                   Invest Now
//                                 </motion.div>
//                             </Link>
//                             <motion.button onClick={() => handleAction('withdraw')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 bg-black/30 font-bold py-3 px-4 rounded-lg">Withdraw</motion.button>
//                         </div>
//                     </div>
//                 </Section>

//                 <Section>
//                   <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                       <h2 className="text-2xl font-bold mb-4 text-gray-300">Yearly Savings Journey</h2>
//                       <div style={{ width: '100%', height: 300 }}>
//                           <ResponsiveContainer>
//                               <AreaChart data={yearlySavingsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
//                                   <defs>
//                                       <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
//                                           <stop offset="5%" stopColor="#F97316" stopOpacity={0.8}/>
//                                           <stop offset="95%" stopColor="#F97316" stopOpacity={0}/>
//                                       </linearGradient>
//                                   </defs>
//                                   <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
//                                   <YAxis stroke="#6b7280" fontSize={12} />
//                                   <Tooltip cursor={{stroke: '#F97316', strokeWidth: 1, strokeDasharray: '3 3'}} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563', borderRadius: '10px' }} />
//                                   <Area type="monotone" dataKey="savings" stroke="#F97316" strokeWidth={2} fillOpacity={1} fill="url(#colorSavings)" />
//                               </AreaChart>
//                           </ResponsiveContainer>
//                       </div>
//                   </div>
//                 </Section>
//                 <Section>
//                     <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
//                         <div className="lg:col-span-3 bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <h2 className="text-2xl font-bold mb-4 text-gray-300">This Week's Pulse</h2>
//                             <div style={{ width: '100%', height: 300 }}>
//                                 <ResponsiveContainer>
//                                     <BarChart data={weeklySavingsData} onMouseMove={(state) => { if(state.isTooltipActive) setActiveBar(state.activeTooltipIndex);}} onMouseLeave={() => setActiveBar(null)}>
//                                         <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
//                                         <YAxis stroke="#6b7280" fontSize={12} />
//                                         <Tooltip cursor={{fill: 'rgba(249, 115, 22, 0.1)'}} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563', borderRadius: '10px' }} />
//                                         <Bar dataKey="savings" radius={[4, 4, 0, 0]}>
//                                             {weeklySavingsData.map((entry, index) => (
//                                                 <Cell key={`cell-${index}`} fill={index === activeBar ? '#EA580C' : '#F97316'} />
//                                             ))}
//                                         </Bar>
//                                     </BarChart>
//                                 </ResponsiveContainer>
//                             </div>
//                         </div>
//                         <div className="lg:col-span-2 bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <h2 className="text-2xl font-bold mb-4 text-gray-300">Recent Transactions</h2>
//                             <div className="space-y-4">
//                                 {recentTransactions.map((tx) => (
//                                     <div key={tx.id} className="flex items-center justify-between">
//                                         <div className="flex items-center gap-4">
//                                             <div className="text-2xl bg-gray-800 p-2 rounded-lg">{tx.icon}</div>
//                                             <div>
//                                                 <p className="font-semibold">{tx.merchant}</p>
//                                                 <p className="text-xs text-gray-400">Spent ₹{tx.spent}</p>
//                                             </div>
//                                         </div>
//                                         <p className="font-bold text-green-400">+ ₹{tx.saved}</p>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </Section>
//                  <Section>
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//                         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <div className="flex justify-between items-center mb-4">
//                                 <h2 className="text-2xl font-bold text-gray-300">Your Goals</h2>
//                                 <button className="text-orange-500 text-sm font-semibold flex items-center gap-1"><PlusCircle size={16}/> New Goal</button>
//                             </div>
//                             <div className="space-y-4">
//                                 {goals.map(goal => <GoalCard key={goal.id} goal={goal} />)}
//                             </div>
//                         </div>
//                         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <h2 className="text-2xl font-bold mb-4 text-gray-300">Community Leaderboard</h2>
//                             <div className="space-y-3">
//                                 {communityData.map(user => (
//                                     <div key={user.rank} className={`flex items-center justify-between p-3 rounded-lg ${user.isUser ? 'bg-orange-600/50 border border-orange-500' : 'bg-gray-800/50'}`}>
//                                        <div className="flex items-center gap-4">
//                                          <span className={`font-bold text-lg w-6 text-center ${user.isUser ? 'text-white' : 'text-gray-400'}`}>{user.rank}</span>
//                                          <p className={`font-semibold ${user.isUser ? 'text-white' : 'text-gray-200'}`}>{user.name}</p>
//                                        </div>
//                                        <p className={`font-bold ${user.isUser ? 'text-white' : 'text-orange-400'}`}>₹{user.savings.toLocaleString()}</p>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </Section>
//                  <Section>
//                     <div className="lg:col-span-3 bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                         <h2 className="text-2xl font-bold mb-4 text-gray-300">Supercharge Your Savings</h2>
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
//                             <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
//                                 <Rocket className="mx-auto h-10 w-10 text-orange-400 mb-2"/>
//                                 <h3 className="font-bold">Round-Up Multiplier</h3>
//                                 <p className="text-xs text-gray-400 mt-1">2x or 3x your savings for a week to reach goals faster.</p>
//                             </div>
//                             <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
//                                 <Award className="mx-auto h-10 w-10 text-orange-400 mb-2"/>
//                                 <h3 className="font-bold">Savings Streaks</h3>
//                                 <p className="text-xs text-gray-400 mt-1">Build a habit and earn badges for saving multiple days in a row.</p>
//                             </div>
//                             <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
//                                 <PlusCircle className="mx-auto h-10 w-10 text-orange-400 mb-2"/>
//                                 <h3 className="font-bold">One-Time Boost</h3>
//                                 <p className="text-xs text-gray-400 mt-1">Add any amount to your savings anytime you want.</p>
//                             </div>
//                         </div>
//                     </div>
//                 </Section>
//             </main>
//             <Footer isDashboard={true} />
//           </div>
//         </div>
//     );
// };

// const LandingPage = ({ onLoginClick }) => (
//     <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">
//       <div className="relative container mx-auto px-6 z-10">
//         <nav className="flex justify-between items-center py-6">
//             <h1 className="text-3xl font-bold flex items-center gap-2">
//                 <DollarSign className="text-orange-500" />
//                 RoundUp
//             </h1>
//             <motion.button
//                 onClick={onLoginClick}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="bg-gray-800/50 border border-gray-700 font-semibold py-2 px-6 rounded-lg transition-colors hover:bg-gray-800 hover:border-orange-500"
//             >
//                 Login
//             </motion.button>
//         </nav>

//         <main className="text-center pt-20 pb-32">
//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2, ease: 'easeOut'} }}>
//                 <h2 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 leading-tight">
//                     Effortless Savings. <br/> Extraordinary Growth.
//                 </h2>
//                 <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
//                     RoundUp automatically saves your spare change from daily UPI transactions, turning small amounts into significant wealth over time.
//                 </p>
//                 <motion.button
//                     onClick={onLoginClick}
//                     whileHover={{ scale: 1.05, boxShadow: '0px 0px 30px rgba(249, 115, 22, 0.4)' }}
//                     whileTap={{ scale: 0.95 }}
//                     className="mt-12 bg-orange-600 font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all duration-300 flex items-center gap-2 mx-auto"
//                 >
//                     Get Started <ArrowRight className="h-5 w-5" />
//                 </motion.button>
//             </motion.div>
//         </main>
//       </div>
//       <div className="relative z-10 container mx-auto px-6">
//         <Section>
//             <h3 className="text-center text-4xl font-bold mb-16">How It Works</h3>
//             <div className="grid md:grid-cols-3 gap-8 text-center">
//                 <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
//                     <div className="text-orange-500 text-5xl font-bold mb-4">1.</div>
//                     <h4 className="font-bold text-xl mb-2">Link Your UPI</h4>
//                     <p className="text-gray-400">Securely connect your UPI to enable automatic round-up detection.</p>
//                 </div>
//                 <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
//                      <div className="text-orange-500 text-5xl font-bold mb-4">2.</div>
//                     <h4 className="font-bold text-xl mb-2">Spend as Usual</h4>
//                     <p className="text-gray-400">We'll automatically save the spare change every time you transact.</p>
//                 </div>
//                 <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
//                      <div className="text-orange-500 text-5xl font-bold mb-4">3.</div>
//                     <h4 className="font-bold text-xl mb-2">Watch it Grow</h4>
//                     <p className="text-gray-400">Invest your savings into digital gold or withdraw anytime.</p>
//                 </div>
//             </div>
//         </Section>
//         <Footer />
//       </div>
//        <AnimatedGradientBackground />
//     </div>
// );

// const Footer = ({ isDashboard }) => (
//     <footer className={`border-t border-gray-800 mt-20 py-10 ${isDashboard ? 'bg-black' : 'bg-transparent'}`}>
//         <div className="container mx-auto px-6 text-center text-gray-500">
//             <p>&copy; {new Date().getFullYear()} RoundUp. All Rights Reserved.</p>
//             <p className="text-sm mt-2">A hackathon project made with ❤️.</p>
//         </div>
//     </footer>
// );

// export default function RoundUpPage() {
//     const [appState, setAppState] = useState('landing'); // 'landing', 'login', 'upi', 'dashboard'
//     const [currentUser, setCurrentUser] = useState(null);
//     const [showSuccess, setShowSuccess] = useState(false);

//     // --- CHANGE DONE HERE: useEffect to check localStorage on initial load ---
//     useEffect(() => {
//         const storedUser = localStorage.getItem('roundup_currentUser');
//         const storedState = localStorage.getItem('roundup_appState');
//         if (storedUser && storedState === 'dashboard') {
//             setCurrentUser(storedUser);
//             setAppState('dashboard');
//         }
//     }, []); // Empty array ensures this runs only once when the component mounts

//     const handleLoginClick = () => setAppState('login');

//     const handleLogin = (userData) => {
//         setCurrentUser(userData.username); 
//         localStorage.setItem('roundup_currentUser', userData.username); // Save user to localStorage
//         setAppState('upi');
//     };

//     const handleUpiLink = () => {
//         setShowSuccess(true);
//         setTimeout(() => {
//             setShowSuccess(false);
//             setAppState('dashboard');
//             localStorage.setItem('roundup_appState', 'dashboard'); // Save final state to localStorage
//         }, 2500);
//     };

//     const handleLogout = () => {
//         setCurrentUser(null); 
//         setAppState('landing');
//         // --- CHANGE DONE HERE: Clear localStorage on logout ---
//         localStorage.removeItem('roundup_currentUser');
//         localStorage.removeItem('roundup_appState');
//     };

//     return (
//         <div className="bg-black">
//               <AnimatePresence>
//                   {appState === 'login' && (
//                       <ModalContainer key="login-modal">
//                           <LoginModal onLogin={handleLogin} />
//                       </ModalContainer>
//                   )}
//                   {appState === 'upi' && (
//                        <ModalContainer key="upi-modal">
//                            <UpiLinkModal onComplete={handleUpiLink} />
//                        </ModalContainer>
//                   )}
//                   {showSuccess && <SuccessPopup key="success-popup" message="UPI Linked & Auto-Pay Enabled!" onDone={() => {}} />}
//               </AnimatePresence>
            
//             <AnimatePresence>
//                 {appState === 'landing' && !currentUser && ( // Ensure landing page only shows if no user
//                     <motion.div key="landing" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
//                         <LandingPage onLoginClick={handleLoginClick} />
//                     </motion.div>
//                 )}
//             </AnimatePresence>

//             <AnimatePresence>
//                 {appState === 'dashboard' && (
//                     <motion.div key="dashboard" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
//                         <Dashboard onLogout={handleLogout} username={currentUser} />
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </div>
//     );
// }






// import React, { useState, useEffect, useRef } from 'react';
// import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
// import { motion, AnimatePresence, useInView } from 'framer-motion';
// import { DollarSign, Zap, Bell, ArrowRight, TrendingUp, CheckCircle, Wallet, Activity, User, Lock, Rocket, Award, PlusCircle, LogOut, ShieldCheck, PieChart, Users, AtSign } from 'lucide-react';
// import { Link } from 'react-router-dom';

// // --- Import your API functions. Ensure you have the api.js file in your project. ---
// import { fetchRandomUserData, pollLatestTransactions } from './lib/api';


// // --- DUMMY DATA FOR STATIC COMPONENTS (UNCHANGED, AS REQUESTED) ---
// const yearlySavingsData = [
//     { name: 'Jan', savings: 400 }, { name: 'Feb', savings: 300 }, { name: 'Mar', savings: 500 },
//     { name: 'Apr', savings: 780 }, { name: 'May', savings: 600 }, { name: 'Jun', savings: 800 },
//     { name: 'Jul', savings: 950 }, { name: 'Aug', savings: 1100 }, { name: 'Sep', savings: 1280 },
//     { name: 'Oct', savings: 1400 }, { name: 'Nov', savings: 1650 }, { name: 'Dec', savings: 1800 },
// ];

// const weeklySavingsData = [
//     { name: 'Mon', savings: 60 }, { name: 'Tue', savings: 45 }, { name: 'Wed', savings: 80 },
//     { name: 'Thu', savings: 55 }, { name: 'Fri', savings: 120 }, { name: 'Sat', savings: 90 },
//     { name: 'Sun', savings: 30 },
// ];

// // --- UI COMPONENTS ---
// const AnimatedGradientBackground = () => (
//     <div className="absolute inset-0 -z-10 overflow-hidden">
//         <motion.div 
//             className="absolute top-0 left-0 h-[50rem] w-[50rem] bg-orange-900/50 rounded-full blur-[10rem]"
//             animate={{ 
//                 x: [-100, 100, -100],
//                 y: [-100, 100, -100],
//                 scale: [1, 1.2, 1],
//                 rotate: [0, 180, 360],
//             }}
//             transition={{
//                 duration: 40,
//                 ease: "easeInOut",
//                 repeat: Infinity,
//                 repeatType: "mirror"
//             }}
//         />
//         <motion.div 
//             className="absolute bottom-0 right-0 h-[50rem] w-[50rem] bg-amber-900/40 rounded-full blur-[10rem]"
//             animate={{ 
//                 x: [100, -100, 100],
//                 y: [100, -100, 100],
//                 scale: [1, 1.1, 1],
//                 rotate: [0, -180, -360],
//             }}
//             transition={{
//                 duration: 50,
//                 ease: "easeInOut",
//                 repeat: Infinity,
//                 repeatType: "mirror"
//             }}
//         />
//     </div>
// );

// const Section = ({ children }) => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

//     return (
//         <motion.section
//             ref={ref}
//             initial={{ opacity: 0, y: 50 }}
//             animate={isInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="mb-16"
//         >
//             {children}
//         </motion.section>
//     );
// };

// const ModalContainer = ({ children }) => (
//     <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
//     >
//         <AnimatedGradientBackground />
//         {children}
//     </motion.div>
// );

// const LoginModal = ({ onLogin }) => {
//     const [username, setUsername] = useState('');
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [errors, setErrors] = useState({});

//     const validate = () => {
//         const newErrors = {};
//         if (!username.trim()) newErrors.username = 'Username is required';
//         if (!email.trim()) {
//             newErrors.email = 'Email is required';
//         } else if (!/\S+@\S+\.\S+/.test(email)) {
//             newErrors.email = 'Please enter a valid email address';
//         }
//         if (!password) {
//             newErrors.password = 'Password is required';
//         } else if (password.length < 8) {
//             newErrors.password = 'Password must be at least 8 characters long';
//         }
//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const handleLoginClick = () => {
//         if (validate()) {
//             onLogin({ username, email, password });
//         }
//     };

//     const isFormValid = username && email && password;

//     return (
//         <motion.div
//             initial={{ y: 50, opacity: 0 }}
//             animate={{ y: 0, opacity: 1, transition: { type: 'spring' } }}
//             className="bg-gray-900/50 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl shadow-orange-500/10"
//         >
//             <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
//             <p className="text-gray-400 mb-8">Login to continue your savings journey.</p>
//             <div className="space-y-2 text-left">
//                 <div className="relative">
//                     <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
//                     <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className={`w-full bg-gray-800 border ${errors.username ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
//                 </div>
//                 {errors.username && <p className="text-red-500 text-xs mt-1 ml-1">{errors.username}</p>}
                
//                 <div className="relative mt-2">
//                     <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
//                     <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full bg-gray-800 border ${errors.email ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
//                 </div>
//                 {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                
//                 <div className="relative mt-2">
//                     <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
//                     <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={`w-full bg-gray-800 border ${errors.password ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
//                 </div>
//                 {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
//             </div>
//             <motion.button
//                 whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(249, 115, 22, 0.4)' }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={handleLoginClick}
//                 disabled={!isFormValid}
//                 className="w-full mt-8 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 hover:bg-orange-500 disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//                 Login Securely
//             </motion.button>
//         </motion.div>
//     );
// };

// const UpiLinkModal = ({ onComplete }) => (
//     <motion.div
//         initial={{ y: 50, opacity: 0 }}
//         animate={{ y: 0, opacity: 1, transition: { type: 'spring' } }}
//         className="bg-gray-900/50 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl shadow-orange-500/10"
//     >
//         <motion.div initial={{ scale: 0 }} animate={{ scale: 1, transition: { delay: 0.2, type: 'spring' } }}>
//             <Zap className="mx-auto h-16 w-16 text-orange-400 bg-orange-500/10 p-3 rounded-full border-2 border-orange-500/30" />
//         </motion.div>
//         <h2 className="text-2xl font-bold text-white mt-6">One Last Step: Link UPI</h2>
//         <p className="text-gray-400 mt-2">Enable auto-savings by securely linking your UPI ID. This is how the magic happens!</p>
//         <motion.button
//             whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(249, 115, 22, 0.4)' }}
//             whileTap={{ scale: 0.95 }}
//             onClick={onComplete}
//             className="w-full mt-8 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 hover:bg-orange-500"
//         >
//             Link and Authorize
//         </motion.button>
//     </motion.div>
// );

// const SuccessPopup = ({ message, onDone }) => {
//     useEffect(() => {
//         const timer = setTimeout(onDone, 2500);
//         return () => clearTimeout(timer);
//     }, [onDone]);

//     return (
//         <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-green-500/90 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-3 shadow-2xl z-50">
//             <CheckCircle className="h-6 w-6" />
//             <span>{message}</span>
//         </motion.div>
//     );
// };

// const TransactionPopup = ({ transaction, onDone }) => {
//     useEffect(() => {
//         const timer = setTimeout(onDone, 4000); // Hide after 4 seconds
//         return () => clearTimeout(timer);
//     }, [onDone]);

//     return (
//         <motion.div 
//             initial={{ opacity: 0, y: 50 }} 
//             animate={{ opacity: 1, y: 0 }} 
//             exit={{ opacity: 0, y: -50 }} 
//             className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-gray-800/80 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-3 shadow-2xl z-50 border border-orange-500/50"
//         >
//             <Zap className="h-6 w-6 text-orange-400" />
//             <span>+₹{transaction.roundup} saved from {transaction.merchant}!</span>
//         </motion.div>
//     );
// };


// const Dashboard = ({ onLogout, user }) => {
//     const [wallet, setWallet] = useState(null);
//     const [transactions, setTransactions] = useState([]);
//     const [goals, setGoals] = useState([]);
//     const [communityData, setCommunityData] = useState([]);
//     const [showSuccess, setShowSuccess] = useState(null);
//     const [activeBar, setActiveBar] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [newTransactionPopup, setNewTransactionPopup] = useState(null);

//     // This hook sets the initial dashboard data when it loads
//     useEffect(() => {
//         if (user) {
//             const initialInvested = user.investedToGold > 0 ? user.investedToGold : 7500.00;

//             setWallet({
//                 pendingRoundups: user.totalSaved,
//                 savedThisMonth: 1280.00,
//                 totalInvested: initialInvested,
//             });
//             setTransactions(user.transactions.slice().reverse().slice(0, 4));

//             setGoals([
//                 { id: 1, name: 'Thailand Trip', target: 75000, saved: 22500, icon: '✈️' },
//                 { id: 2, name: 'Sony WH-1000XM5', target: 25000, saved: 18000, icon: '🎧' },
//             ]);
//             setCommunityData([
//                  { rank: 1, name: 'Riya S.', savings: 2150 },
//                  { rank: 2, name: 'Karan M.', savings: 1980 },
//                  { rank: 3, name: 'You', savings: 1280, isUser: true },
//                  { rank: 4, name: 'Neha P.', savings: 1150 },
//                  { rank: 5, name: 'Amit J.', savings: 990 },
//             ]);
//             setIsLoading(false);
//         }
//     }, [user]);

//     // This hook polls for live updates
//     useEffect(() => {
//         if (!user?.userId) return;

//         const pollInterval = setInterval(async () => {
//             const newTransactions = await pollLatestTransactions(user.userId);

//             if (newTransactions && newTransactions.length > 0) {
//                 const totalNewRoundup = newTransactions.reduce((sum, tx) => sum + tx.roundup, 0);

//                 setWallet(prev => ({
//                     ...prev,
//                     pendingRoundups: prev.pendingRoundups + totalNewRoundup,
//                     savedThisMonth: prev.savedThisMonth + totalNewRoundup
//                 }));
                
//                 setTransactions(prev => [...newTransactions, ...prev].slice(0, 4));
//                 setNewTransactionPopup(newTransactions[0]);
//             }
//         }, 5000);

//         return () => clearInterval(pollInterval);
//     }, [user?.userId]);
    
//     const handleAction = (type) => {
//         if (!wallet || wallet.pendingRoundups === 0) return;
//         if (type === 'withdraw') {
//             setShowSuccess(`₹${wallet.pendingRoundups.toFixed(2)} Withdrawn!`);
//             setWallet(prev => ({ ...prev, pendingRoundups: 0 }));
//         }
//     };

//     const GoalCard = ({ goal }) => {
//         const percentage = (goal.saved / goal.target) * 100;
//         return (
//             <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700/50 hover:border-orange-500/50 transition-colors duration-300">
//                 <div className="flex items-center gap-4">
//                     <div className="text-3xl bg-gray-700 p-3 rounded-lg">{goal.icon}</div>
//                     <div>
//                         <p className="font-bold text-white">{goal.name}</p>
//                         <p className="text-sm text-orange-400">{Math.round(percentage)}% Complete</p>
//                     </div>
//                 </div>
//                 <div className="mt-4">
//                     <div className="flex justify-between text-xs text-gray-400 mb-1">
//                         <span>₹{goal.saved.toLocaleString()}</span>
//                         <span>₹{goal.target.toLocaleString()}</span>
//                     </div>
//                     <div className="w-full bg-gray-700 rounded-full h-2">
//                         <motion.div
//                             className="bg-gradient-to-r from-orange-500 to-amber-500 h-2 rounded-full"
//                             initial={{ width: 0 }}
//                             animate={{ width: `${percentage}%` }}
//                             transition={{ duration: 1.5, ease: 'easeOut' }}
//                         />
//                     </div>
//                 </div>
//             </div>
//         );
//     };

//     if (isLoading) {
//         return (
//             <div className="bg-black text-white min-h-screen flex items-center justify-center">
//                 <p>Loading Your Dashboard...</p>
//             </div>
//         );
//     }
    
//     return (
//         <div className="bg-black text-white min-h-screen font-sans">
//             <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//                 <AnimatePresence>
//                     {showSuccess && <SuccessPopup message={showSuccess} onDone={() => setShowSuccess(null)} />}
//                     {newTransactionPopup && <TransactionPopup transaction={newTransactionPopup} onDone={() => setNewTransactionPopup(null)} />}
//                 </AnimatePresence>
                
//                 <header className="flex justify-between items-center py-8">
//                     <div>
//                         <h1 className="text-3xl font-bold text-gray-100">RoundUp</h1>
//                     </div>
//                     <div className="flex items-center gap-4">
//                          <p className="text-gray-300 hidden sm:block">Welcome, {user.name}</p>
//                         <motion.button 
//                             onClick={onLogout}
//                             whileHover={{scale: 1.05}}
//                             whileTap={{scale: 0.95}}
//                             className="flex items-center gap-2 text-gray-400 hover:text-white font-semibold bg-gray-800/50 border border-gray-700/80 px-4 py-2 rounded-lg">
//                             <LogOut size={16}/>
//                             <span className="hidden sm:inline">Logout</span>
//                         </motion.button>
//                         <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center font-bold text-white border-2 border-orange-500/50">
//                             {(user.name && user.name[0].toUpperCase())}
//                         </div>
//                     </div>
//                 </header>

//                 <main>
//                     <Section>
//                         <div className="text-center py-16">
//                             <motion.h2 
//                                 initial={{ opacity: 0, y:20 }}
//                                 animate={{ opacity: 1, y:0 }}
//                                 transition={{ duration: 0.8, delay: 0.2 }}
//                                 className="text-4xl md:text-5xl font-bold text-gray-200"
//                             >Your Change, Your Future.</motion.h2>
//                             <motion.p 
//                                 initial={{ opacity: 0, y:20 }}
//                                 animate={{ opacity: 1, y:0 }}
//                                 transition={{ duration: 0.8, delay: 0.4 }}
//                                 className="text-gray-400 mt-4 max-w-xl mx-auto"
//                             >Here is a complete overview of your automated savings and investments.</motion.p>
//                         </div>
//                     </Section>
                
//                     <Section>
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                             <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <div className="flex items-center gap-3 text-gray-400"><Activity size={20}/> Daily Savings</div>
//                                 <p className="text-4xl lg:text-5xl font-bold mt-2 text-orange-400">₹{wallet ? wallet.pendingRoundups.toFixed(2) : '0.00'}</p>
//                             </div>
//                             <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <div className="flex items-center gap-3 text-gray-400"><TrendingUp size={20}/> Saved This Month</div>
//                                 <p className="text-4xl lg:text-5xl font-bold mt-2">₹{wallet ? wallet.savedThisMonth.toFixed(2) : '0.00'}</p>
//                             </div>
//                             <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <div className="flex items-center gap-3 text-gray-400"><ShieldCheck size={20}/> Total Invested</div>
//                                 <p className="text-4xl lg:text-5xl font-bold mt-2">₹{wallet ? wallet.totalInvested.toFixed(2) : '0.00'}</p>
//                             </div>
//                         </div>
//                     </Section>
                    
//                     <Section>
//                        <div className="bg-gradient-to-br from-orange-600 to-amber-700 p-8 rounded-2xl text-white text-center shadow-2xl shadow-orange-600/20 flex flex-col justify-center">
//                             <Wallet className="h-12 w-12 mx-auto text-white/80" />
//                             <p className="text-xl font-semibold mt-3">Ready to Invest your Daily Savings?</p>
//                             <p className="text-5xl font-bold">₹{wallet ? wallet.pendingRoundups.toFixed(2) : '0.00'}</p>
//                             <div className="flex gap-4 mt-6 w-full max-w-md mx-auto">
//                                 <Link to="/gold" className="flex-1">
//                                     <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full bg-white/20 backdrop-blur-sm font-bold py-3 px-4 rounded-lg cursor-pointer">
//                                         Invest Now
//                                     </motion.div>
//                                 </Link>
//                                 <motion.button onClick={() => handleAction('withdraw')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 bg-black/30 font-bold py-3 px-4 rounded-lg">Withdraw</motion.button>
//                             </div>
//                        </div>
//                     </Section>

//                     <Section>
//                       <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <h2 className="text-2xl font-bold mb-4 text-gray-300">Yearly Savings Journey</h2>
//                             <div style={{ width: '100%', height: 300 }}>
//                                 <ResponsiveContainer>
//                                     <AreaChart data={yearlySavingsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
//                                         <defs>
//                                             <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
//                                                 <stop offset="5%" stopColor="#F97316" stopOpacity={0.8}/>
//                                                 <stop offset="95%" stopColor="#F97316" stopOpacity={0}/>
//                                             </linearGradient>
//                                         </defs>
//                                         <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
//                                         <YAxis stroke="#6b7280" fontSize={12} />
//                                         <Tooltip cursor={{stroke: '#F97316', strokeWidth: 1, strokeDasharray: '3 3'}} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563', borderRadius: '10px' }} />
//                                         <Area type="monotone" dataKey="savings" stroke="#F97316" strokeWidth={2} fillOpacity={1} fill="url(#colorSavings)" />
//                                     </AreaChart>
//                                 </ResponsiveContainer>
//                             </div>
//                       </div>
//                     </Section>
//                     <Section>
//                         <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
//                             <div className="lg:col-span-3 bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <h2 className="text-2xl font-bold mb-4 text-gray-300">This Week's Pulse</h2>
//                                 <div style={{ width: '100%', height: 300 }}>
//                                     <ResponsiveContainer>
//                                         <BarChart data={weeklySavingsData} onMouseMove={(state) => { if(state.isTooltipActive) setActiveBar(state.activeTooltipIndex);}} onMouseLeave={() => setActiveBar(null)}>
//                                             <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
//                                             <YAxis stroke="#6b7280" fontSize={12} />
//                                             <Tooltip cursor={{fill: 'rgba(249, 115, 22, 0.1)'}} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563', borderRadius: '10px' }} />
//                                             <Bar dataKey="savings" radius={[4, 4, 0, 0]}>
//                                                 {weeklySavingsData.map((entry, index) => (
//                                                     <Cell key={`cell-${index}`} fill={index === activeBar ? '#EA580C' : '#F97316'} />
//                                                 ))}
//                                             </Bar>
//                                         </BarChart>
//                                     </ResponsiveContainer>
//                                 </div>
//                             </div>
//                             <div className="lg:col-span-2 bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <h2 className="text-2xl font-bold mb-4 text-gray-300">Recent Transactions</h2>
//                                 <div className="space-y-4">
//                                     {transactions.map((tx, index) => (
//                                         <div key={tx._id || index} className="flex items-center justify-between">
//                                             <div className="flex items-center gap-4">
//                                                 <div className="text-2xl bg-gray-800 p-2 rounded-lg">🛍️</div>
//                                                 <div>
//                                                     <p className="font-semibold">{tx.merchant}</p>
//                                                     <p className="text-xs text-gray-400">Spent ₹{tx.amount}</p>
//                                                 </div>
//                                             </div>
//                                             <p className="font-bold text-green-400">+ ₹{tx.roundup}</p>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         </div>
//                     </Section>
//                      <Section>
//                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//                             <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <div className="flex justify-between items-center mb-4">
//                                     <h2 className="text-2xl font-bold text-gray-300">Your Goals</h2>
//                                     <button className="text-orange-500 text-sm font-semibold flex items-center gap-1"><PlusCircle size={16}/> New Goal</button>
//                                 </div>
//                                 <div className="space-y-4">
//                                     {goals.map(goal => <GoalCard key={goal.id} goal={goal} />)}
//                                 </div>
//                             </div>
//                             <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <h2 className="text-2xl font-bold mb-4 text-gray-300">Community Leaderboard</h2>
//                                 <div className="space-y-3">
//                                     {communityData.map(user => (
//                                         <div key={user.rank} className={`flex items-center justify-between p-3 rounded-lg ${user.isUser ? 'bg-orange-600/50 border border-orange-500' : 'bg-gray-800/50'}`}>
//                                            <div className="flex items-center gap-4">
//                                               <span className={`font-bold text-lg w-6 text-center ${user.isUser ? 'text-white' : 'text-gray-400'}`}>{user.rank}</span>
//                                               <p className={`font-semibold ${user.isUser ? 'text-white' : 'text-gray-200'}`}>{user.name}</p>
//                                            </div>
//                                            <p className={`font-bold ${user.isUser ? 'text-white' : 'text-orange-400'}`}>₹{user.savings.toLocaleString()}</p>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         </div>
//                     </Section>
//                      <Section>
//                         <div className="lg:col-span-3 bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <h2 className="text-2xl font-bold mb-4 text-gray-300">Supercharge Your Savings</h2>
//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
//                                 <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
//                                     <Rocket className="mx-auto h-10 w-10 text-orange-400 mb-2"/>
//                                     <h3 className="font-bold">Round-Up Multiplier</h3>
//                                     <p className="text-xs text-gray-400 mt-1">2x or 3x your savings for a week to reach goals faster.</p>
//                                 </div>
//                                 <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
//                                     <Award className="mx-auto h-10 w-10 text-orange-400 mb-2"/>
//                                     <h3 className="font-bold">Savings Streaks</h3>
//                                     <p className="text-xs text-gray-400 mt-1">Build a habit and earn badges for saving multiple days in a row.</p>
//                                 </div>
//                                 <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
//                                     <PlusCircle className="mx-auto h-10 w-10 text-orange-400 mb-2"/>
//                                     <h3 className="font-bold">One-Time Boost</h3>
//                                     <p className="text-xs text-gray-400 mt-1">Add any amount to your savings anytime you want.</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </Section>
//                 </main>
//                 <Footer isDashboard={true} />
//             </div>
//         </div>
//     );
// };

// const LandingPage = ({ onLoginClick }) => (
//     <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">
//         <div className="relative container mx-auto px-6 z-10">
//             <nav className="flex justify-between items-center py-6">
//                 <h1 className="text-3xl font-bold flex items-center gap-2">
//                     <DollarSign className="text-orange-500" />
//                     RoundUp
//                 </h1>
//                 <motion.button
//                     onClick={onLoginClick}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="bg-gray-800/50 border border-gray-700 font-semibold py-2 px-6 rounded-lg transition-colors hover:bg-gray-800 hover:border-orange-500"
//                 >
//                     Login
//                 </motion.button>
//             </nav>

//             <main className="text-center pt-20 pb-32">
//                 <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2, ease: 'easeOut'} }}>
//                     <h2 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 leading-tight">
//                         Effortless Savings. <br/> Extraordinary Growth.
//                     </h2>
//                     <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
//                         RoundUp automatically saves your spare change from daily UPI transactions, turning small amounts into significant wealth over time.
//                     </p>
//                     <motion.button
//                         onClick={onLoginClick}
//                         whileHover={{ scale: 1.05, boxShadow: '0px 0px 30px rgba(249, 115, 22, 0.4)' }}
//                         whileTap={{ scale: 0.95 }}
//                         className="mt-12 bg-orange-600 font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all duration-300 flex items-center gap-2 mx-auto"
//                     >
//                         Get Started <ArrowRight className="h-5 w-5" />
//                     </motion.button>
//                 </motion.div>
//             </main>
//         </div>
//         <div className="relative z-10 container mx-auto px-6">
//             <Section>
//                 <h3 className="text-center text-4xl font-bold mb-16">How It Works</h3>
//                 <div className="grid md:grid-cols-3 gap-8 text-center">
//                     <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
//                         <div className="text-orange-500 text-5xl font-bold mb-4">1.</div>
//                         <h4 className="font-bold text-xl mb-2">Link Your UPI</h4>
//                         <p className="text-gray-400">Securely connect your UPI to enable automatic round-up detection.</p>
//                     </div>
//                     <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
//                          <div className="text-orange-500 text-5xl font-bold mb-4">2.</div>
//                         <h4 className="font-bold text-xl mb-2">Spend as Usual</h4>
//                         <p className="text-gray-400">We'll automatically save the spare change every time you transact.</p>
//                     </div>
//                     <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
//                          <div className="text-orange-500 text-5xl font-bold mb-4">3.</div>
//                         <h4 className="font-bold text-xl mb-2">Watch it Grow</h4>
//                         <p className="text-gray-400">Invest your savings into digital gold or withdraw anytime.</p>
//                     </div>
//                 </div>
//             </Section>
//             <Footer />
//         </div>
//            <AnimatedGradientBackground />
//     </div>
// );

// const Footer = ({ isDashboard }) => (
//     <footer className={`border-t border-gray-800 mt-20 py-10 ${isDashboard ? 'bg-black' : 'bg-transparent'}`}>
//         <div className="container mx-auto px-6 text-center text-gray-500">
//             <p>&copy; {new Date().getFullYear()} RoundUp. All Rights Reserved.</p>
//             <p className="text-sm mt-2">A hackathon project made with ❤️.</p>
//         </div>
//     </footer>
// );

// export default function RoundUpPage() {
//     const [appState, setAppState] = useState('landing');
//     const [currentUser, setCurrentUser] = useState(null);
//     const [showSuccess, setShowSuccess] = useState(false);
//     const [loginFormData, setLoginFormData] = useState(null);

//     useEffect(() => {
//         const storedUser = localStorage.getItem('roundup_currentUser');
//         if (storedUser) {
//             setCurrentUser(JSON.parse(storedUser));
//             setAppState('dashboard');
//         }
//     }, []);

//     const handleLoginClick = () => setAppState('login');

//     const handleLogin = (userData) => {
//         setLoginFormData(userData); 
//         setAppState('upi');
//     };

//     const handleUpiLink = async () => {
//         setShowSuccess(true);
//         const randomUserData = await fetchRandomUserData();
        
//         if (randomUserData) {
//             const finalUserData = {
//                 ...randomUserData,
//                 name: loginFormData.username
//             };

//             setCurrentUser(finalUserData);
//             localStorage.setItem('roundup_currentUser', JSON.stringify(finalUserData));
//         }
        
//         setTimeout(() => {
//             setShowSuccess(false);
//             setAppState('dashboard');
//             localStorage.setItem('roundup_appState', 'dashboard');
//         }, 2500);
//     };

//     const handleLogout = () => {
//         setCurrentUser(null);
//         setLoginFormData(null); 
//         setAppState('landing');
//         localStorage.removeItem('roundup_currentUser');
//         localStorage.removeItem('roundup_appState');
//     };

//     return (
//         <div className="bg-black">
//               <AnimatePresence>
//                     {appState === 'login' && (
//                         <ModalContainer key="login-modal">
//                             <LoginModal onLogin={handleLogin} />
//                         </ModalContainer>
//                     )}
//                     {appState === 'upi' && (
//                            <ModalContainer key="upi-modal">
//                                <UpiLinkModal onComplete={handleUpiLink} />
//                            </ModalContainer>
//                     )}
//                     {showSuccess && <SuccessPopup key="success-popup" message="UPI Linked & Auto-Pay Enabled!" onDone={() => {}} />}
//               </AnimatePresence>
            
//             <AnimatePresence>
//                 {appState === 'landing' && !currentUser && (
//                     <motion.div key="landing" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
//                         <LandingPage onLoginClick={handleLoginClick} />
//                     </motion.div>
//                 )}
//             </AnimatePresence>

//             <AnimatePresence>
//                 {appState === 'dashboard' && currentUser && (
//                     <motion.div key="dashboard" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
//                         <Dashboard onLogout={handleLogout} user={currentUser} />
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </div>
//     );
// }



























// import React, { useState, useEffect, useRef } from 'react';
// import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
// import { motion, AnimatePresence, useInView } from 'framer-motion';
// import { DollarSign, Zap, Bell, ArrowRight, TrendingUp, CheckCircle, Wallet, Activity, User, Lock, Rocket, Award, PlusCircle, LogOut, ShieldCheck, PieChart, Users, AtSign } from 'lucide-react';
// import { Link } from 'react-router-dom';

// // Import your API functions. Make sure you have the api.js file in your project.
// import { fetchRandomUserData, pollLatestTransactions } from './lib/api';


// // DUMMY DATA FOR STATIC COMPONENTS (UNCHANGED, AS REQUESTED)
// const yearlySavingsData = [
//     { name: 'Jan', savings: 400 }, { name: 'Feb', savings: 300 }, { name: 'Mar', savings: 500 },
//     { name: 'Apr', savings: 780 }, { name: 'May', savings: 600 }, { name: 'Jun', savings: 800 },
//     { name: 'Jul', savings: 950 }, { name: 'Aug', savings: 1100 }, { name: 'Sep', savings: 1280 },
//     { name: 'Oct', savings: 1400 }, { name: 'Nov', savings: 1650 }, { name: 'Dec', savings: 1800 },
// ];

// const weeklySavingsData = [
//     { name: 'Mon', savings: 60 }, { name: 'Tue', savings: 45 }, { name: 'Wed', savings: 80 },
//     { name: 'Thu', savings: 55 }, { name: 'Fri', savings: 120 }, { name: 'Sat', savings: 90 },
//     { name: 'Sun', savings: 30 },
// ];

// // --- UI COMPONENTS (All components are unchanged) ---
// const AnimatedGradientBackground = () => (
//     <div className="absolute inset-0 -z-10 overflow-hidden">
//         <motion.div 
//             className="absolute top-0 left-0 h-[50rem] w-[50rem] bg-orange-900/50 rounded-full blur-[10rem]"
//             animate={{ 
//                 x: [-100, 100, -100],
//                 y: [-100, 100, -100],
//                 scale: [1, 1.2, 1],
//                 rotate: [0, 180, 360],
//             }}
//             transition={{
//                 duration: 40,
//                 ease: "easeInOut",
//                 repeat: Infinity,
//                 repeatType: "mirror"
//             }}
//         />
//         <motion.div 
//             className="absolute bottom-0 right-0 h-[50rem] w-[50rem] bg-amber-900/40 rounded-full blur-[10rem]"
//             animate={{ 
//                 x: [100, -100, 100],
//                 y: [100, -100, 100],
//                 scale: [1, 1.1, 1],
//                 rotate: [0, -180, -360],
//             }}
//             transition={{
//                 duration: 50,
//                 ease: "easeInOut",
//                 repeat: Infinity,
//                 repeatType: "mirror"
//             }}
//         />
//     </div>
// );

// const Section = ({ children }) => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

//     return (
//         <motion.section
//             ref={ref}
//             initial={{ opacity: 0, y: 50 }}
//             animate={isInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="mb-16"
//         >
//             {children}
//         </motion.section>
//     );
// };

// const ModalContainer = ({ children }) => (
//     <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
//     >
//         <AnimatedGradientBackground />
//         {children}
//     </motion.div>
// );

// const LoginModal = ({ onLogin }) => {
//     const [username, setUsername] = useState('');
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [errors, setErrors] = useState({});

//     const validate = () => {
//         const newErrors = {};
//         if (!username.trim()) newErrors.username = 'Username is required';
//         if (!email.trim()) {
//             newErrors.email = 'Email is required';
//         } else if (!/\S+@\S+\.\S+/.test(email)) {
//             newErrors.email = 'Please enter a valid email address';
//         }
//         if (!password) {
//             newErrors.password = 'Password is required';
//         } else if (password.length < 8) {
//             newErrors.password = 'Password must be at least 8 characters long';
//         }
//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const handleLoginClick = () => {
//         if (validate()) {
//             onLogin({ username, email, password });
//         }
//     };

//     const isFormValid = username && email && password;

//     return (
//         <motion.div
//             initial={{ y: 50, opacity: 0 }}
//             animate={{ y: 0, opacity: 1, transition: { type: 'spring' } }}
//             className="bg-gray-900/50 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl shadow-orange-500/10"
//         >
//             <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
//             <p className="text-gray-400 mb-8">Login to continue your savings journey.</p>
//             <div className="space-y-2 text-left">
//                 <div className="relative">
//                     <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
//                     <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className={`w-full bg-gray-800 border ${errors.username ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
//                 </div>
//                 {errors.username && <p className="text-red-500 text-xs mt-1 ml-1">{errors.username}</p>}
                
//                 <div className="relative mt-2">
//                     <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
//                     <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full bg-gray-800 border ${errors.email ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
//                 </div>
//                 {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                
//                 <div className="relative mt-2">
//                     <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
//                     <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={`w-full bg-gray-800 border ${errors.password ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
//                 </div>
//                 {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
//             </div>
//             <motion.button
//                 whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(249, 115, 22, 0.4)' }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={handleLoginClick}
//                 disabled={!isFormValid}
//                 className="w-full mt-8 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 hover:bg-orange-500 disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//                 Login Securely
//             </motion.button>
//         </motion.div>
//     );
// };

// const UpiLinkModal = ({ onComplete }) => (
//     <motion.div
//         initial={{ y: 50, opacity: 0 }}
//         animate={{ y: 0, opacity: 1, transition: { type: 'spring' } }}
//         className="bg-gray-900/50 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl shadow-orange-500/10"
//     >
//         <motion.div initial={{ scale: 0 }} animate={{ scale: 1, transition: { delay: 0.2, type: 'spring' } }}>
//             <Zap className="mx-auto h-16 w-16 text-orange-400 bg-orange-500/10 p-3 rounded-full border-2 border-orange-500/30" />
//         </motion.div>
//         <h2 className="text-2xl font-bold text-white mt-6">One Last Step: Link UPI</h2>
//         <p className="text-gray-400 mt-2">Enable auto-savings by securely linking your UPI ID. This is how the magic happens!</p>
//         <motion.button
//             whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(249, 115, 22, 0.4)' }}
//             whileTap={{ scale: 0.95 }}
//             onClick={onComplete}
//             className="w-full mt-8 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 hover:bg-orange-500"
//         >
//             Link and Authorize
//         </motion.button>
//     </motion.div>
// );

// const SuccessPopup = ({ message, onDone }) => {
//     useEffect(() => {
//         const timer = setTimeout(onDone, 2500);
//         return () => clearTimeout(timer);
//     }, [onDone]);

//     return (
//         <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-green-500/90 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-3 shadow-2xl z-50">
//             <CheckCircle className="h-6 w-6" />
//             <span>{message}</span>
//         </motion.div>
//     );
// };

// const TransactionPopup = ({ transaction, onDone }) => {
//     useEffect(() => {
//         const timer = setTimeout(onDone, 2800); // Popup stays for just under 3 seconds
//         return () => clearTimeout(timer);
//     }, [onDone]);

//     return (
//         <motion.div 
//             initial={{ opacity: 0, y: 50 }} 
//             animate={{ opacity: 1, y: 0 }} 
//             exit={{ opacity: 0, y: -50 }} 
//             className="fixed bottom-10 right-10 bg-gray-800/90 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-3 shadow-2xl z-50 border border-orange-500/50"
//         >
//             <Zap className="h-6 w-6 text-orange-400" />
//             <span>+₹{transaction.roundup} saved from {transaction.merchant}!</span>
//         </motion.div>
//     );
// };


// const Dashboard = ({ onLogout, user }) => {
//     const [wallet, setWallet] = useState(null);
//     const [transactions, setTransactions] = useState([]);
//     const [goals, setGoals] = useState([]);
//     const [communityData, setCommunityData] = useState([]);
//     const [showSuccess, setShowSuccess] = useState(null);
//     const [activeBar, setActiveBar] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [newTransactionPopup, setNewTransactionPopup] = useState(null);

//     // Hook to set initial data when dashboard loads
//     useEffect(() => {
//         if (user) {
//             const initialInvested = user.investedToGold > 0 ? user.investedToGold : 7500.00;
//             setWallet({
//                 pendingRoundups: user.totalSaved,
//                 savedThisMonth: 1280.00,
//                 totalInvested: initialInvested,
//             });
//             setTransactions(user.transactions.slice().reverse().slice(0, 4));
//             setGoals([
//                 { id: 1, name: 'Thailand Trip', target: 75000, saved: 22500, icon: '✈️' },
//                 { id: 2, name: 'Sony WH-1000XM5', target: 25000, saved: 18000, icon: '🎧' },
//             ]);
//             setCommunityData([
//                  { rank: 1, name: 'Riya S.', savings: 2150 }, { rank: 2, name: 'Karan M.', savings: 1980 },
//                  { rank: 3, name: 'You', savings: 1280, isUser: true }, { rank: 4, name: 'Neha P.', savings: 1150 },
//                  { rank: 5, name: 'Amit J.', savings: 990 },
//             ]);
//             setIsLoading(false);
//         }
//     }, [user]);

//     // Hook to poll for live updates every 3 seconds
//     useEffect(() => {
//         if (!user?.userId) return;

//         const pollInterval = setInterval(async () => {
//             const newTransactions = await pollLatestTransactions(user.userId);
//             if (newTransactions && newTransactions.length > 0) {
//                 const totalNewRoundup = newTransactions.reduce((sum, tx) => sum + tx.roundup, 0);

//                 setWallet(prev => ({
//                     ...prev,
//                     pendingRoundups: prev.pendingRoundups + totalNewRoundup,
//                     savedThisMonth: prev.savedThisMonth + totalNewRoundup
//                 }));
                
//                 setTransactions(prev => [...newTransactions, ...prev].slice(0, 4));
//                 setNewTransactionPopup(newTransactions[0]);
//             }
//         }, 3000); // Polls every 3 seconds

//         return () => clearInterval(pollInterval);
//     }, [user?.userId]);
    
//     const handleAction = (type) => { /* Unchanged */ };
//     const GoalCard = ({ goal }) => { /* Unchanged */ };

//     if (isLoading) { return <div className="bg-black text-white min-h-screen flex items-center justify-center"><p>Loading...</p></div>; }
    
//     return (
//         <div className="bg-black text-white min-h-screen font-sans">
//             <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//                 <AnimatePresence>
//                     {showSuccess && <SuccessPopup message={showSuccess} onDone={() => setShowSuccess(null)} />}
//                     {newTransactionPopup && <TransactionPopup transaction={newTransactionPopup} onDone={() => setNewTransactionPopup(null)} />}
//                 </AnimatePresence>
                
//                 <header className="flex justify-between items-center py-8">
//                     <div><h1 className="text-3xl font-bold text-gray-100">RoundUp</h1></div>
//                     <div className="flex items-center gap-4">
//                          <p className="text-gray-300 hidden sm:block">Welcome, {user.name}</p>
//                         <motion.button onClick={onLogout} whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="flex items-center gap-2 text-gray-400 hover:text-white font-semibold bg-gray-800/50 border border-gray-700/80 px-4 py-2 rounded-lg">
//                             <LogOut size={16}/>
//                             <span className="hidden sm:inline">Logout</span>
//                         </motion.button>
//                         <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center font-bold text-white border-2 border-orange-500/50">
//                             {(user.name && user.name[0].toUpperCase())}
//                         </div>
//                     </div>
//                 </header>

//                 <main>
//                     <Section><div className="text-center py-16">{/* ... Unchanged ... */}</div></Section>
//                     <Section>
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                             <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <div className="flex items-center gap-3 text-gray-400"><Activity size={20}/> Daily Savings</div>
//                                 <p className="text-4xl lg:text-5xl font-bold mt-2 text-orange-400">₹{wallet ? wallet.pendingRoundups.toFixed(2) : '0.00'}</p>
//                             </div>
//                             <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <div className="flex items-center gap-3 text-gray-400"><TrendingUp size={20}/> Saved This Month</div>
//                                 <p className="text-4xl lg:text-5xl font-bold mt-2">₹{wallet ? wallet.savedThisMonth.toFixed(2) : '0.00'}</p>
//                             </div>
//                             <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                                 <div className="flex items-center gap-3 text-gray-400"><ShieldCheck size={20}/> Total Invested</div>
//                                 <p className="text-4xl lg:text-5xl font-bold mt-2">₹{wallet ? wallet.totalInvested.toFixed(2) : '0.00'}</p>
//                             </div>
//                         </div>
//                     </Section>
//                     <Section>
//                        <div className="bg-gradient-to-br from-orange-600 to-amber-700 p-8 rounded-2xl text-white text-center shadow-2xl shadow-orange-600/20 flex flex-col justify-center">
//                             <Wallet className="h-12 w-12 mx-auto text-white/80" />
//                             <p className="text-xl font-semibold mt-3">Ready to Invest your Daily Savings?</p>
//                             <p className="text-5xl font-bold">₹{wallet ? wallet.pendingRoundups.toFixed(2) : '0.00'}</p>
//                             <div className="flex gap-4 mt-6 w-full max-w-md mx-auto">{/* ... Unchanged Buttons ... */}</div>
//                        </div>
//                     </Section>
//                     <Section><div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                         <h2 className="text-2xl font-bold mb-4 text-gray-300">Yearly Savings Journey</h2>
//                         <div style={{ width: '100%', height: 300 }}>
//                             <ResponsiveContainer><AreaChart data={yearlySavingsData}>{/* ... Chart ... */}</AreaChart></ResponsiveContainer>
//                         </div>
//                     </div></Section>
//                     <Section><div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
//                         <div className="lg:col-span-3 bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <h2 className="text-2xl font-bold mb-4 text-gray-300">This Week's Pulse</h2>
//                             <div style={{ width: '100%', height: 300 }}>
//                                 <ResponsiveContainer><BarChart data={weeklySavingsData}>{/* ... Chart ... */}</BarChart></ResponsiveContainer>
//                             </div>
//                         </div>
//                         <div className="lg:col-span-2 bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <h2 className="text-2xl font-bold mb-4 text-gray-300">Recent Transactions</h2>
//                             <div className="space-y-4">
//                                 {transactions.map((tx, index) => (
//                                     <div key={tx._id || index} className="flex items-center justify-between">
//                                         <div className="flex items-center gap-4">
//                                             <div className="text-2xl bg-gray-800 p-2 rounded-lg">🛍️</div>
//                                             <div>
//                                                 <p className="font-semibold">{tx.merchant}</p>
//                                                 <p className="text-xs text-gray-400">Spent ₹{tx.amount}</p>
//                                             </div>
//                                         </div>
//                                         <p className="font-bold text-green-400">+ ₹{tx.roundup}</p>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div></Section>
//                     <Section><div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//                         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <div className="flex justify-between items-center mb-4">
//                                 <h2 className="text-2xl font-bold text-gray-300">Your Goals</h2>
//                                 <button className="text-orange-500 text-sm font-semibold flex items-center gap-1"><PlusCircle size={16}/> New Goal</button>
//                             </div>
//                             <div className="space-y-4">{goals.map(goal => <GoalCard key={goal.id} goal={goal} />)}</div>
//                         </div>
//                         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                             <h2 className="text-2xl font-bold mb-4 text-gray-300">Community Leaderboard</h2>
//                             <div className="space-y-3">{communityData.map(user => ( <div key={user.rank} /* ... */ >{/* ... */}</div> ))}</div>
//                         </div>
//                     </div></Section>
//                     <Section><div className="lg:col-span-3 bg-gray-900 p-6 rounded-2xl border border-gray-800">
//                         <h2 className="text-2xl font-bold mb-4 text-gray-300">Supercharge Your Savings</h2>
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">{/* ... Unchanged ... */}</div>
//                     </div></Section>
//                 </main>
//                 <Footer isDashboard={true} />
//             </div>
//         </div>
//     );
// };

// const LandingPage = ({ onLoginClick }) => (
//     <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">
//         <div className="relative container mx-auto px-6 z-10">
//             <nav className="flex justify-between items-center py-6">
//                 <h1 className="text-3xl font-bold flex items-center gap-2"><DollarSign className="text-orange-500" />RoundUp</h1>
//                 <motion.button onClick={onLoginClick} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gray-800/50 border border-gray-700 font-semibold py-2 px-6 rounded-lg transition-colors hover:bg-gray-800 hover:border-orange-500">
//                     Login
//                 </motion.button>
//             </nav>
//             <main className="text-center pt-20 pb-32">
//                 <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2, ease: 'easeOut'} }}>
//                     <h2 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 leading-tight">
//                         Effortless Savings. <br/> Extraordinary Growth.
//                     </h2>
//                     <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
//                         RoundUp automatically saves your spare change from daily UPI transactions, turning small amounts into significant wealth over time.
//                     </p>
//                     <motion.button onClick={onLoginClick} whileHover={{ scale: 1.05, boxShadow: '0px 0px 30px rgba(249, 115, 22, 0.4)' }} whileTap={{ scale: 0.95 }} className="mt-12 bg-orange-600 font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all duration-300 flex items-center gap-2 mx-auto">
//                         Get Started <ArrowRight className="h-5 w-5" />
//                     </motion.button>
//                 </motion.div>
//             </main>
//         </div>
//         <div className="relative z-10 container mx-auto px-6">
//             <Section><h3 className="text-center text-4xl font-bold mb-16">How It Works</h3>{/* ... Unchanged ... */}</Section>
//             <Footer />
//         </div>
//         <AnimatedGradientBackground />
//     </div>
// );

// const Footer = ({ isDashboard }) => (
//     <footer className={`border-t border-gray-800 mt-20 py-10 ${isDashboard ? 'bg-black' : 'bg-transparent'}`}>
//         <div className="container mx-auto px-6 text-center text-gray-500">
//             <p>&copy; {new Date().getFullYear()} RoundUp. All Rights Reserved.</p>
//             <p className="text-sm mt-2">A hackathon project made with ❤️.</p>
//         </div>
//     </footer>
// );

// export default function RoundUpPage() {
//     const [appState, setAppState] = useState('landing');
//     const [currentUser, setCurrentUser] = useState(null);
//     const [showSuccess, setShowSuccess] = useState(false);
//     const [loginFormData, setLoginFormData] = useState(null);

//     useEffect(() => {
//         const storedUser = localStorage.getItem('roundup_currentUser');
//         if (storedUser) {
//             setCurrentUser(JSON.parse(storedUser));
//             setAppState('dashboard');
//         }
//     }, []);

//     const handleLoginClick = () => setAppState('login');

//     const handleLogin = (userData) => {
//         setLoginFormData(userData); 
//         setAppState('upi');
//     };

//     const handleUpiLink = async () => {
//         setShowSuccess(true);
//         const randomUserData = await fetchRandomUserData();
        
//         if (randomUserData) {
//             const finalUserData = {
//                 ...randomUserData,
//                 name: loginFormData.username
//             };
//             setCurrentUser(finalUserData);
//             localStorage.setItem('roundup_currentUser', JSON.stringify(finalUserData));
//         }
        
//         setTimeout(() => {
//             setShowSuccess(false);
//             setAppState('dashboard');
//             localStorage.setItem('roundup_appState', 'dashboard');
//         }, 2500);
//     };

//     const handleLogout = () => {
//         setCurrentUser(null);
//         setLoginFormData(null); 
//         setAppState('landing');
//         localStorage.removeItem('roundup_currentUser');
//         localStorage.removeItem('roundup_appState');
//     };

//     return (
//         <div className="bg-black">
//               <AnimatePresence>
//                     {appState === 'login' && <ModalContainer key="login-modal"><LoginModal onLogin={handleLogin} /></ModalContainer>}
//                     {appState === 'upi' && <ModalContainer key="upi-modal"><UpiLinkModal onComplete={handleUpiLink} /></ModalContainer>}
//                     {showSuccess && <SuccessPopup key="success-popup" message="UPI Linked & Auto-Pay Enabled!" onDone={() => {}} />}
//               </AnimatePresence>
            
//             <AnimatePresence>
//                 {appState === 'landing' && !currentUser && <motion.div><LandingPage onLoginClick={handleLoginClick} /></motion.div>}
//             </AnimatePresence>

//             <AnimatePresence>
//                 {appState === 'dashboard' && currentUser && <motion.div><Dashboard onLogout={handleLogout} user={currentUser} /></motion.div>}
//             </AnimatePresence>
//         </div>
//     );
// }















import React, { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { DollarSign, Zap, Bell, ArrowRight, TrendingUp, CheckCircle, Wallet, Activity, User, Lock, Rocket, Award, PlusCircle, LogOut, ShieldCheck, PieChart, Users, AtSign } from 'lucide-react';
import { Link } from 'react-router-dom';


// --- CHANGE: Importing the API functions with the correct path ---
import { assignUser, fetchSimulatedTransaction } from './lib/api';


// --- STATIC DATA for graphs (as requested, this remains) ---
const yearlySavingsData = [
    { name: 'Jan', savings: 400 }, { name: 'Feb', savings: 300 }, { name: 'Mar', savings: 500 },
    { name: 'Apr', savings: 780 }, { name: 'May', savings: 600 }, { name: 'Jun', savings: 800 },
    { name: 'Jul', savings: 950 }, { name: 'Aug', savings: 1100 }, { name: 'Sep', savings: 1280 },
    { name: 'Oct', savings: 1400 }, { name: 'Nov', savings: 1650 }, { name: 'Dec', savings: 1800 },
];

const weeklySavingsData = [
    { name: 'Mon', savings: 60 }, { name: 'Tue', savings: 45 }, { name: 'Wed', savings: 80 },
    { name: 'Thu', savings: 55 }, { name: 'Fri', savings: 120 }, { name: 'Sat', savings: 90 },
    { name: 'Sun', savings: 30 },
];


// --- UI COMPONENTS ---

const AnimatedGradientBackground = () => (
    <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div 
            className="absolute top-0 left-0 h-[50rem] w-[50rem] bg-orange-900/50 rounded-full blur-[10rem]"
            animate={{ 
                x: [-100, 100, -100],
                y: [-100, 100, -100],
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
            }}
            transition={{
                duration: 40,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror"
            }}
        />
        <motion.div 
            className="absolute bottom-0 right-0 h-[50rem] w-[50rem] bg-amber-900/40 rounded-full blur-[10rem]"
            animate={{ 
                x: [100, -100, 100],
                y: [100, -100, 100],
                scale: [1, 1.1, 1],
                rotate: [0, -180, -360],
            }}
            transition={{
                duration: 50,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror"
            }}
        />
    </div>
);

const Section = ({ children }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

    return (
        <motion.section
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-16"
        >
            {children}
        </motion.section>
    );
};


const ModalContainer = ({ children }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
        <AnimatedGradientBackground />
        {children}
    </motion.div>
);

const LoginModal = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters long';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLoginClick = () => {
        if (validate()) {
            onLogin();
        }
    };

    const isFormValid = email && password;

    return (
        <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1, transition: { type: 'spring' } }}
            className="bg-gray-900/50 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl shadow-orange-500/10"
        >
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-gray-400 mb-8">Login to continue your savings journey.</p>
            <div className="space-y-2 text-left">
                <div className="relative mt-2">
                    <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
                    <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full bg-gray-800 border ${errors.email ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                
                <div className="relative mt-2">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={`w-full bg-gray-800 border ${errors.password ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500`}/>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
            </div>
            <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(249, 115, 22, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLoginClick}
                disabled={!isFormValid}
                className="w-full mt-8 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 hover:bg-orange-500 disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Login Securely
            </motion.button>
        </motion.div>
    );
};

const UpiLinkModal = ({ onComplete }) => (
    <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1, transition: { type: 'spring' } }}
        className="bg-gray-900/50 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl shadow-orange-500/10"
    >
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1, transition: { delay: 0.2, type: 'spring' } }}>
            <Zap className="mx-auto h-16 w-16 text-orange-400 bg-orange-500/10 p-3 rounded-full border-2 border-orange-500/30" />
        </motion.div>
        <h2 className="text-2xl font-bold text-white mt-6">One Last Step: Link UPI</h2>
        <p className="text-gray-400 mt-2">Enable auto-savings by securely linking your UPI ID. This is how the magic happens!</p>
        <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(249, 115, 22, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onComplete}
            className="w-full mt-8 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 hover:bg-orange-500"
        >
            Link and Authorize
        </motion.button>
    </motion.div>
);

const SuccessPopup = ({ message, onDone }) => {
    useEffect(() => {
        const timer = setTimeout(onDone, 2500);
        return () => clearTimeout(timer);
    }, [onDone]);

    return (
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-green-500/90 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-3 shadow-2xl z-50">
            <CheckCircle className="h-6 w-6" />
            <span>{message}</span>
        </motion.div>
    );
};

const TransactionPopup = ({ transaction, onDone }) => {
    useEffect(() => {
        const timer = setTimeout(onDone, 2800);
        return () => clearTimeout(timer);
    }, [onDone]);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -50 }} 
            className="fixed bottom-10 right-10 bg-gray-800/90 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-3 shadow-2xl z-50 border border-orange-500/50"
        >
            <Zap className="h-6 w-6 text-orange-400" />
            <span>+₹{transaction.roundup} saved from {transaction.merchant}!</span>
        </motion.div>
    );
};

const Dashboard = ({ onLogout, user, setCurrentUser, onGoToGold }) => {
    const [wallet, setWallet] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [goals, setGoals] = useState([]);
    const [communityData, setCommunityData] = useState([]);
    const [showSuccess, setShowSuccess] = useState(null);
    const [activeBar, setActiveBar] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [newTransactionPopup, setNewTransactionPopup] = useState(null);
    
    useEffect(() => {
        if (user) {
            const initialInvested = user.investedToGold > 0 ? user.investedToGold : 7500.00;
            setWallet({
                pendingRoundups: user.totalSaved,
                savedThisMonth: 1280.00,
                totalInvested: initialInvested,
            });
            setTransactions(user.transactions.slice().reverse().slice(0, 4));
            setGoals([
                { id: 1, name: 'Thailand Trip', target: 75000, saved: 22500, icon: '✈️' },
                { id: 2, name: 'Sony WH-1000XM5', target: 25000, saved: 18000, icon: '🎧' },
            ]);
            setCommunityData([
                { rank: 1, name: 'Riya S.', savings: 2150 },
                { rank: 2, name: 'Karan M.', savings: 1980 },
                { rank: 3, name: 'You', savings: 1280, isUser: true },
                { rank: 4, name: 'Neha P.', savings: 1150 },
                { rank: 5, name: 'Amit J.', savings: 990 },
            ]);
            setIsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (!user?.userId) return;
        const pollInterval = setInterval(async () => {
            const newTransaction = await fetchSimulatedTransaction(user.userId);
            if (newTransaction) {
                setWallet(prev => ({ ...prev, pendingRoundups: prev.pendingRoundups + newTransaction.roundup, savedThisMonth: prev.savedThisMonth + newTransaction.roundup }));
                setTransactions(prev => [newTransaction, ...prev].slice(0, 4));
                setNewTransactionPopup(newTransaction);
            }
        }, 3000);
        return () => clearInterval(pollInterval);
    }, [user?.userId]);
    
    const handleAction = (type) => {
        if (!wallet || wallet.pendingRoundups === 0) return;
        if (type === 'withdraw') {
            setShowSuccess(`₹${wallet.pendingRoundups.toFixed(2)} Withdrawn!`);
            setWallet(prev => ({ ...prev, pendingRoundups: 0 }));
        }
    };

    const GoalCard = ({ goal }) => {
        const percentage = (goal.saved / goal.target) * 100;
        return (
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700/50 hover:border-orange-500/50 transition-colors duration-300">
                <div className="flex items-center gap-4">
                    <div className="text-3xl bg-gray-700 p-3 rounded-lg">{goal.icon}</div>
                    <div>
                        <p className="font-bold text-white">{goal.name}</p>
                        <p className="text-sm text-orange-400">{Math.round(percentage)}% Complete</p>
                    </div>
                </div>
                <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>₹{goal.saved.toLocaleString()}</span>
                        <span>₹{goal.target.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                            className="bg-gradient-to-r from-orange-500 to-amber-500 h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                        />
                    </div>
                </div>
            </div>
        );
    };
    
    if (isLoading) {
        return (
            <div className="bg-black text-white min-h-screen flex items-center justify-center">
                <p>Loading Your Financial Dashboard...</p>
            </div>
        );
    }
    
    return (
        <div className="bg-black text-white min-h-screen font-sans">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatePresence>
                    {showSuccess && <SuccessPopup message={showSuccess} onDone={() => setShowSuccess(null)} />}
                    {newTransactionPopup && <TransactionPopup transaction={newTransactionPopup} onDone={() => setNewTransactionPopup(null)} />}
                </AnimatePresence>
                
                <header className="flex justify-between items-center py-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-100">AuraWallet</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <p className="text-gray-300 hidden sm:block">Welcome!!</p>
                        <motion.button 
                            onClick={onLogout}
                            whileHover={{scale: 1.05}}
                            whileTap={{scale: 0.95}}
                            className="flex items-center gap-2 text-gray-400 hover:text-white font-semibold bg-gray-800/50 border border-gray-700/80 px-4 py-2 rounded-lg">
                            <LogOut size={16}/>
                            <span className="hidden sm:inline">Logout</span>
                        </motion.button>
                        <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center font-bold text-white border-2 border-orange-500/50">
                            {(user.name && user.name[0].toUpperCase())}
                        </div>
                    </div>
                </header>

                <main>
                    <Section>
                        <div className="text-center py-16">
                            <motion.h2 
                                initial={{ opacity: 0, y:20 }}
                                animate={{ opacity: 1, y:0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-4xl md:text-5xl font-bold text-gray-200"
                            >Your Change, Your Future.</motion.h2>
                            <motion.p 
                                initial={{ opacity: 0, y:20 }}
                                animate={{ opacity: 1, y:0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="text-gray-400 mt-4 max-w-xl mx-auto"
                            >Here is a complete overview of your automated savings and investments.</motion.p>
                        </div>
                    </Section>
                
                    <Section>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex items-center gap-3 text-gray-400"><Activity size={20}/> Daily Savings</div>
                                <p className="text-4xl lg:text-5xl font-bold mt-2 text-orange-400">₹{wallet ? wallet.pendingRoundups.toFixed(2) : '0.00'}</p>
                            </div>
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex items-center gap-3 text-gray-400"><TrendingUp size={20}/> Saved This Month</div>
                                <p className="text-4xl lg:text-5xl font-bold mt-2">₹{wallet ? wallet.savedThisMonth.toFixed(2) : '0.00'}</p>
                            </div>
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex items-center gap-3 text-gray-400"><ShieldCheck size={20}/> Total Invested</div>
                                <p className="text-4xl lg:text-5xl font-bold mt-2">₹{wallet ? wallet.totalInvested.toFixed(2) : '0.00'}</p>
                            </div>
                        </div>
                    </Section>
                    
                    <Section>
                       <div className="bg-gradient-to-br from-orange-600 to-amber-700 p-8 rounded-2xl text-white text-center shadow-2xl shadow-orange-600/20 flex flex-col justify-center">
                            <Wallet className="h-12 w-12 mx-auto text-white/80" />
                            <p className="text-xl font-semibold mt-3">Ready to Invest your Daily Savings?</p>
                            <p className="text-5xl font-bold">₹{wallet ? wallet.pendingRoundups.toFixed(2) : '0.00'}</p>
                            <div className="flex gap-4 mt-6 w-full max-w-md mx-auto">
                                <Link to="/gold" className="flex-1">
                                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full bg-white/20 backdrop-blur-sm font-bold py-3 px-4 rounded-lg cursor-pointer">
                                        Invest Now
                                    </motion.div>
                                </Link>
                                <motion.button onClick={() => handleAction('withdraw')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 bg-black/30 font-bold py-3 px-4 rounded-lg">Withdraw</motion.button>
                             {/* <motion.button 
        onClick={onGoToGold} 
        whileHover={{ scale: 1.05 }} 
        whileTap={{ scale: 0.95 }} 
        className="flex-1 w-full bg-white/20 backdrop-blur-sm font-bold py-3 px-4 rounded-lg cursor-pointer"
    >
        Invest Now
    </motion.button>
    <motion.button onClick={() => handleAction('withdraw')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 bg-black/30 font-bold py-3 px-4 rounded-lg">Withdraw</motion.button> */}
                            </div>
                       </div>
                    </Section>

                    <Section>
                      <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                            <h2 className="text-2xl font-bold mb-4 text-gray-300">Yearly Savings Journey</h2>
                            <div style={{ width: '100%', height: 300 }}>
                                <ResponsiveContainer>
                                    <AreaChart data={yearlySavingsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#F97316" stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor="#F97316" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                                        <YAxis stroke="#6b7280" fontSize={12} />
                                        <Tooltip cursor={{stroke: '#F97316', strokeWidth: 1, strokeDasharray: '3 3'}} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563', borderRadius: '10px' }} />
                                        <Area type="monotone" dataKey="savings" stroke="#F97316" strokeWidth={2} fillOpacity={1} fill="url(#colorSavings)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                      </div>
                    </Section>
                    <Section>
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                            <div className="lg:col-span-3 bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h2 className="text-2xl font-bold mb-4 text-gray-300">This Week's Pulse</h2>
                                <div style={{ width: '100%', height: 300 }}>
                                    <ResponsiveContainer>
                                        <BarChart data={weeklySavingsData} onMouseMove={(state) => { if(state.isTooltipActive) setActiveBar(state.activeTooltipIndex);}} onMouseLeave={() => setActiveBar(null)}>
                                            <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                                            <YAxis stroke="#6b7280" fontSize={12} />
                                            <Tooltip cursor={{fill: 'rgba(249, 115, 22, 0.1)'}} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563', borderRadius: '10px' }} />
                                            <Bar dataKey="savings" radius={[4, 4, 0, 0]}>
                                                {weeklySavingsData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={index === activeBar ? '#EA580C' : '#F97316'} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                            <div className="lg:col-span-2 bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h2 className="text-2xl font-bold mb-4 text-gray-300">Recent Transactions</h2>
                                <div className="space-y-4">
                                    {transactions.map((tx, index) => (
                                        <div key={`${tx.merchant}-${tx.roundup}-${index}`} className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="text-2xl bg-gray-800 p-2 rounded-lg">🛍️</div>
                                                <div>
                                                    <p className="font-semibold">{tx.merchant}</p>
                                                    <p className="text-xs text-gray-400">Spent ₹{tx.amount}</p>
                                                </div>
                                            </div>
                                            <p className="font-bold text-green-400">+ ₹{tx.roundup}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Section>
                     <Section>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-2xl font-bold text-gray-300">Your Goals</h2>
                                    <button className="text-orange-500 text-sm font-semibold flex items-center gap-1"><PlusCircle size={16}/> New Goal</button>
                                </div>
                                <div className="space-y-4">
                                    {goals.map(goal => <GoalCard key={goal.id} goal={goal} />)}
                                </div>
                            </div>
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h2 className="text-2xl font-bold mb-4 text-gray-300">Community Leaderboard</h2>
                                <div className="space-y-3">
                                    {communityData.map(user => (
                                        <div key={user.rank} className={`flex items-center justify-between p-3 rounded-lg ${user.isUser ? 'bg-orange-600/50 border border-orange-500' : 'bg-gray-800/50'}`}>
                                           <div className="flex items-center gap-4">
                                              <span className={`font-bold text-lg w-6 text-center ${user.isUser ? 'text-white' : 'text-gray-400'}`}>{user.rank}</span>
                                              <p className={`font-semibold ${user.isUser ? 'text-white' : 'text-gray-200'}`}>{user.name}</p>
                                           </div>
                                           <p className={`font-bold ${user.isUser ? 'text-white' : 'text-orange-400'}`}>₹{user.savings.toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Section>
                     <Section>
                        <div className="lg:col-span-3 bg-gray-900 p-6 rounded-2xl border border-gray-800">
                            <h2 className="text-2xl font-bold mb-4 text-gray-300">Supercharge Your Savings</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
                                    <Rocket className="mx-auto h-10 w-10 text-orange-400 mb-2"/>
                                    <h3 className="font-bold">Round-Up Multiplier</h3>
                                    <p className="text-xs text-gray-400 mt-1">2x or 3x your savings for a week to reach goals faster.</p>
                                </div>
                                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
                                    <Award className="mx-auto h-10 w-10 text-orange-400 mb-2"/>
                                    <h3 className="font-bold">Savings Streaks</h3>
                                    <p className="text-xs text-gray-400 mt-1">Build a habit and earn badges for saving multiple days in a row.</p>
                                </div>
                                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
                                    <PlusCircle className="mx-auto h-10 w-10 text-orange-400 mb-2"/>
                                    <h3 className="font-bold">One-Time Boost</h3>
                                    <p className="text-xs text-gray-400 mt-1">Add any amount to your savings anytime you want.</p>
                                </div>
                            </div>
                        </div>
                    </Section>
                </main>
                <Footer isDashboard={true} />
            </div>
        </div>
    );
};

const LandingPage = ({ onLoginClick }) => (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">
        <div className="relative container mx-auto px-6 z-10">
            <nav className="flex justify-between items-center py-6">
                <h1 className="text-3xl font-bold flex items-center gap-2">
                    <DollarSign className="text-orange-500" />
                    AuraWallet
                </h1>
                <motion.button
                    onClick={onLoginClick}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gray-800/50 border border-gray-700 font-semibold py-2 px-6 rounded-lg transition-colors hover:bg-gray-800 hover:border-orange-500"
                >
                    Login
                </motion.button>
            </nav>

            <main className="text-center pt-20 pb-32">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2, ease: 'easeOut'} }}>
                    <h2 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 leading-tight">
                        Effortless Savings. <br/> Extraordinary Growth.
                    </h2>
                    <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
                        RoundUp automatically saves your spare change from daily UPI transactions, turning small amounts into significant wealth over time.
                    </p>
                    <motion.button
                        onClick={onLoginClick}
                        whileHover={{ scale: 1.05, boxShadow: '0px 0px 30px rgba(249, 115, 22, 0.4)' }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-12 bg-orange-600 font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-all duration-300 flex items-center gap-2 mx-auto"
                    >
                        Get Started <ArrowRight className="h-5 w-5" />
                    </motion.button>
                </motion.div>
            </main>
        </div>
        <div className="relative z-10 container mx-auto px-6">
            <Section>
                <h3 className="text-center text-4xl font-bold mb-16">How It Works</h3>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
                        <div className="text-orange-500 text-5xl font-bold mb-4">1.</div>
                        <h4 className="font-bold text-xl mb-2">Link Your UPI</h4>
                        <p className="text-gray-400">Securely connect your UPI to enable automatic round-up detection.</p>
                    </div>
                    <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
                         <div className="text-orange-500 text-5xl font-bold mb-4">2.</div>
                        <h4 className="font-bold text-xl mb-2">Spend as Usual</h4>
                        <p className="text-gray-400">We'll automatically save the spare change every time you transact.</p>
                    </div>
                    <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
                         <div className="text-orange-500 text-5xl font-bold mb-4">3.</div>
                        <h4 className="font-bold text-xl mb-2">Watch it Grow</h4>
                        <p className="text-gray-400">Invest your savings into digital gold or withdraw anytime.</p>
                    </div>
                </div>
            </Section>
            <Footer />
        </div>
           <AnimatedGradientBackground />
    </div>
);

const Footer = ({ isDashboard }) => (
    <footer className={`border-t border-gray-800 mt-20 py-10 ${isDashboard ? 'bg-black' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} AuraWallet. All Rights Reserved.</p>
            <p className="text-sm mt-2">A hackathon project.</p>
        </div>
    </footer>
);

export default function RoundUpPage() {
    const [appState, setAppState] = useState('landing');
    const [currentUser, setCurrentUser] = useState(null);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('roundup_currentUser');
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
            setAppState('dashboard');
        }
    }, []);

    const handleLogin = () => {
        setAppState('upi');
    };

    const handleUpiLink = async () => {
        setShowSuccess(true);
        const assignedUserData = await assignUser();
        if (assignedUserData) {
            setCurrentUser(assignedUserData);
            localStorage.setItem('roundup_currentUser', JSON.stringify(assignedUserData));
        } else {
            alert("Error: Could not assign a user from the backend. Is the server running and is the database populated?");
        }
        setTimeout(() => {
            setShowSuccess(false);
            setAppState('dashboard');
            localStorage.setItem('roundup_appState', 'dashboard');
        }, 2500);
    };
    
    const handleLogout = () => {
        setCurrentUser(null);
        setAppState('landing');
        localStorage.removeItem('roundup_currentUser');
        localStorage.removeItem('roundup_appState');
    };

    return (
        <div className="bg-black">
              <AnimatePresence>
                    {appState === 'login' && <ModalContainer><LoginModal onLogin={handleLogin} /></ModalContainer>}
                    {appState === 'upi' && <ModalContainer><UpiLinkModal onComplete={handleUpiLink} /></ModalContainer>}
                    {showSuccess && <SuccessPopup message="User Assigned & Ready!" onDone={() => {}} />}
              </AnimatePresence>
            
            <AnimatePresence>
                {appState === 'landing' && !currentUser && <LandingPage onLoginClick={() => setAppState('login')} />}
            </AnimatePresence>

            <AnimatePresence>
                {appState === 'dashboard' && currentUser && <Dashboard onLogout={handleLogout} user={currentUser} />}
            </AnimatePresence>
        </div>
    );
}

