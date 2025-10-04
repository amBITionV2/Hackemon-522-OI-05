import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Gift, Zap, TrendingUp, Download, Award, Briefcase, Star, ShieldCheck, Repeat } from 'lucide-react';

// --- Reusable UI Components ---

const AnimatedSection = ({ children, className, id }) => (
  <motion.section
    id={id}
    className={className}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
  >
    {children}
  </motion.section>
);

// Custom Animated Counter for Numbers
function Counter({ from, to, digits = 4 }) {
  const nodeRef = useRef();

  useEffect(() => {
    const node = nodeRef.current;
    const controls = animate(from, to, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate(value) {
        node.textContent = value.toFixed(digits);
      }
    });
    return () => controls.stop();
  }, [from, to, digits]);

  return <span ref={nodeRef} />;
}


const InvestModal = ({ isOpen, onClose, onConfirm, receiptData, savings }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const receiptContent = `
      Transaction Receipt
      ---------------------
      Date: ${receiptData.date}
      Amount: ₹${receiptData.amount.toLocaleString()}
      Gold Purchased: ${receiptData.gold} grams
      Transaction ID: ${receiptData.id}
    `;
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `receipt-${receiptData.id}.txt`;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a); URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-gray-900 border border-yellow-500/30 rounded-2xl shadow-2xl shadow-yellow-500/10 w-full max-w-md p-8">
        <AnimatePresence mode="wait">
          {!receiptData ? (
            <motion.div key="confirm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="text-2xl font-bold text-white mb-2">Confirm Investment</h2>
              <p className="text-gray-400 mb-6">You are about to invest <span className="font-bold text-white">₹{savings.toLocaleString()}</span> in Digital Gold. This action is irreversible.</p>
              <div className="flex justify-end space-x-4">
                <button onClick={onClose} className="bg-gray-700 text-white font-semibold px-6 py-2 rounded-lg hover:bg-gray-600 transition">Cancel</button>
                <button onClick={onConfirm} className="bg-gradient-to-r from-yellow-500 to-amber-400 text-black font-semibold px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-yellow-500/30 transition-shadow">Confirm</button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="receipt" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/10 text-green-400 rounded-full mx-auto flex items-center justify-center mb-4"><ShieldCheck size={32} /></div>
                <h2 className="text-2xl font-bold text-white mb-2">Investment Successful!</h2>
                <p className="text-gray-400 mb-6">Your receipt is ready for download.</p>
                <div className="bg-gray-800 p-4 rounded-lg text-left text-sm mb-6 space-y-2">
                  <div className="flex justify-between"><span className="text-gray-400">Amount:</span> <span>₹{receiptData.amount.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Gold:</span> <span>{receiptData.gold}g</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Date:</span> <span>{receiptData.date}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Txn ID:</span> <span>{receiptData.id}</span></div>
                </div>
                <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <button onClick={handleDownload} className="bg-gradient-to-r from-yellow-500 to-amber-400 text-black font-semibold px-6 py-3 rounded-lg flex items-center justify-center space-x-2 hover:shadow-lg hover:shadow-yellow-500/30 transition-shadow"><Download size={18} /><span>Download Receipt</span></button>
                  <button onClick={onClose} className="bg-gray-700 text-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-600 transition">Close</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const GiftModal = ({ isOpen, onClose, onGiftConfirm, goldBalance }) => {
    const [step, setStep] = useState(1);
    const [giftData, setGiftData] = useState({ recipient: '', amount: '', message: '' });

    if (!isOpen) return null;

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);
    
    const handleConfirm = () => {
        onGiftConfirm(giftData.amount);
        handleNext();
    };

    const handleClose = () => {
        setStep(1);
        setGiftData({ recipient: '', amount: '', message: '' });
        onClose();
    };

    const isFormValid = giftData.recipient && giftData.amount > 0 && giftData.amount <= goldBalance;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-gray-900 border border-yellow-500/30 rounded-2xl shadow-2xl shadow-yellow-500/10 w-full max-w-md p-8">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div key="step1" initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -30, opacity: 0 }}>
                            <h2 className="text-2xl font-bold text-white mb-2">Gift Gold Shagun</h2>
                            <p className="text-gray-400 mb-6">Your current gold balance: <span className="font-bold text-yellow-400">{goldBalance.toFixed(4)}g</span></p>
                            <div className="space-y-4">
                                <input type="text" placeholder="Recipient's Name or Mobile" value={giftData.recipient} onChange={(e) => setGiftData({...giftData, recipient: e.target.value})} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:outline-none transition" />
                                <input type="number" placeholder="Amount in Grams (e.g., 0.5)" value={giftData.amount} onChange={(e) => setGiftData({...giftData, amount: e.target.value})} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:outline-none transition" />
                                <textarea placeholder="Add a personal message (optional)" value={giftData.message} onChange={(e) => setGiftData({...giftData, message: e.target.value})} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 h-24 resize-none focus:ring-2 focus:ring-yellow-500 focus:outline-none transition" />
                            </div>
                            <div className="flex justify-end space-x-4 mt-6">
                                <button onClick={handleClose} className="bg-gray-700 text-white font-semibold px-6 py-2 rounded-lg hover:bg-gray-600 transition">Cancel</button>
                                <button onClick={handleNext} disabled={!isFormValid} className="bg-gradient-to-r from-yellow-500 to-amber-400 text-black font-semibold px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-yellow-500/30 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed">Next</button>
                            </div>
                        </motion.div>
                    )}
                    {step === 2 && (
                        <motion.div key="step2" initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -30, opacity: 0 }}>
                            <h2 className="text-2xl font-bold text-white mb-2">Confirm Gift</h2>
                            <p className="text-gray-400 mb-6">Please review the details before sending.</p>
                            <div className="bg-gray-800 p-4 rounded-lg text-left text-sm mb-6 space-y-2">
                                <div className="flex justify-between"><span className="text-gray-400">To:</span> <span className="font-semibold">{giftData.recipient}</span></div>
                                <div className="flex justify-between"><span className="text-gray-400">Amount:</span> <span className="font-semibold">{giftData.amount}g Gold</span></div>
                                {giftData.message && <div className="pt-2 border-t border-gray-700"><p className="text-gray-400 text-xs">Message:</p><p className="italic">"{giftData.message}"</p></div>}
                            </div>
                            <div className="flex justify-end space-x-4">
                                <button onClick={handleBack} className="bg-gray-700 text-white font-semibold px-6 py-2 rounded-lg hover:bg-gray-600 transition">Back</button>
                                <button onClick={handleConfirm} className="bg-gradient-to-r from-yellow-500 to-amber-400 text-black font-semibold px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-yellow-500/30 transition-shadow">Send Gift</button>
                            </div>
                        </motion.div>
                    )}
                    {step === 3 && (
                        <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
                            <div className="w-16 h-16 bg-green-500/10 text-green-400 rounded-full mx-auto flex items-center justify-center mb-4"><Gift size={32} /></div>
                            <h2 className="text-2xl font-bold text-white mb-2">Gift Sent Successfully!</h2>
                            <p className="text-gray-400 mb-6">{giftData.amount}g of gold has been sent to {giftData.recipient}.</p>
                            <button onClick={handleClose} className="bg-gray-700 text-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-600 transition w-full">Done</button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    )
};


// --- Main Gold Component ---
function Gold() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false);
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [userData, setUserData] = useState({
    name: 'Aarav',
    savings: 5000,
    totalInvested: 72350,
    goldBalance: 11.8523, // in grams
    investmentHistory: [
      { date: '2024-09-15', amount: 10000 },
      { date: '2024-08-28', amount: 5000 },
      { date: '2024-08-05', amount: 7500 },
    ],
    achievements: [
        { icon: Star, title: "First Investment", unlocked: true },
        { icon: Briefcase, title: "₹50k Invested", unlocked: true },
        { icon: Award, title: "10g Gold Baron", unlocked: true },
        { icon: TrendingUp, title: "Market Savvy", unlocked: false },
    ]
  });
  
  const chartData = [
    { name: 'Jan', price: 6300 }, { name: 'Feb', price: 6350 },
    { name: 'Mar', price: 6400 }, { name: 'Apr', price: 6380 },
    { name: 'May', price: 6500 }, { name: 'Jun', price: 6550 },
    { name: 'Jul', price: 6600 }, { name: 'Aug', price: 6580 },
    { name: 'Sep', price: 6700 }, { name: 'Oct', price: 6750 },
  ];
  
  const portfolioData = [
      { name: 'Digital Gold', value: userData.totalInvested },
      { name: 'Cash Savings', value: userData.savings },
  ];
  const COLORS = ['#FDB813', '#4A5568'];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { ease: "easeOut" } }
  };
  
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800/80 backdrop-blur-sm border border-yellow-500/30 p-3 rounded-lg shadow-lg">
          <p className="label text-white">{`${payload[0].name} : ₹${payload[0].value.toLocaleString()}`}</p>
        </div>
      );
    }
    return null;
  };


  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInvestClick = () => {
    setReceipt(null);
    setIsInvestModalOpen(true);
  };

  const handleConfirmInvestment = () => {
    const goldPurchased = (userData.savings / chartData[chartData.length - 1].price);
    setReceipt({
      amount: userData.savings,
      gold: goldPurchased.toFixed(4),
      date: new Date().toLocaleDateString('en-IN'),
      id: `txn_${Math.random().toString(36).substr(2, 9)}`,
    });
    setUserData(prev => ({
        ...prev,
        totalInvested: prev.totalInvested + prev.savings,
        goldBalance: prev.goldBalance + goldPurchased,
        savings: 0 // Reset savings after investment
    }));
  };
  
  const handleGiftConfirm = (amount) => {
      setUserData(prev => ({
          ...prev,
          goldBalance: prev.goldBalance - parseFloat(amount)
      }));
  };

  return (
    <div className="antialiased bg-black text-gray-200">
      <InvestModal 
        isOpen={isInvestModalOpen} 
        onClose={() => setIsInvestModalOpen(false)} 
        onConfirm={handleConfirmInvestment}
        receiptData={receipt}
        savings={userData.savings}
      />
      <GiftModal
        isOpen={isGiftModalOpen}
        onClose={() => setIsGiftModalOpen(false)}
        onGiftConfirm={handleGiftConfirm}
        goldBalance={userData.goldBalance}
      />
      
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-yellow-500/20' : ''}`}>
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold gold-gradient-text">AURA GOLD</div>
          <nav className="hidden md:flex items-center space-x-8 text-sm">
            <a href="#dashboard" className="text-gray-300 hover:text-white transition">Dashboard</a>
            <a href="#history" className="text-gray-300 hover:text-white transition">Activity</a>
            <a href="#features" className="text-gray-300 hover:text-white transition">Features</a>
          </nav>
          <button onClick={handleInvestClick} disabled={userData.savings <= 0} className="bg-gradient-to-r from-yellow-500 to-amber-400 text-black font-bold px-6 py-2 rounded-lg text-sm hover:shadow-lg hover:shadow-yellow-500/30 transition-shadow transform hover:-translate-y-px disabled:opacity-50 disabled:cursor-not-allowed">
            Invest ₹{userData.savings.toLocaleString()}
          </button>
        </div>
      </header>

      <main>
        <section className="h-screen flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 z-0 flex items-center justify-center">
            <div className="relative w-[500px] h-[500px] max-w-full max-h-full">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-yellow-500/10 rounded-full blur-3xl"></div>
                <motion.div className="absolute inset-0 border-2 border-yellow-500/20 rounded-full" animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}></motion.div>
                <motion.div className="absolute inset-[10%] border-2 border-yellow-500/40 rounded-full" animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}></motion.div>
                <motion.div className="absolute inset-[20%] border-2 border-yellow-500/60 rounded-full" animate={{ rotate: 360 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }}></motion.div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          </div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">
                Your Savings, <span className="gold-gradient-text">Now Golden.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8">
                Welcome back, {userData.name}. Seamlessly transfer your savings and convert them into timeless, secure 24K Digital Gold.
              </p>
            </motion.div>
          </div>
        </section>

        <AnimatedSection id="dashboard" className="container mx-auto px-6 -mt-32 md:-mt-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-gray-900/50 border border-yellow-500/20 backdrop-blur-xl rounded-2xl p-4 md:p-8 shadow-2xl shadow-yellow-500/5">
              <h3 className="text-xl font-bold mb-6">Gold Performance</h3>
              <div className="h-80 w-full"><ResponsiveContainer width="100%" height="100%"><LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}><CartesianGrid strokeDasharray="1 1" stroke="rgba(255, 255, 255, 0.05)" /><XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} /><YAxis stroke="#9CA3AF" fontSize={12} tickFormatter={(v) => `₹${v}`} /><Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #FDB813' }} /><Line type="monotone" dataKey="price" stroke="#FDB813" strokeWidth={2} dot={false} activeDot={{ r: 8 }} /></LineChart></ResponsiveContainer></div>
            </div>
            <div className="space-y-8">
                <div className="bg-gray-900/50 border border-yellow-500/20 backdrop-blur-xl rounded-2xl p-6 shadow-2xl shadow-yellow-500/5 h-full flex flex-col justify-center">
                    <h4 className="font-bold mb-4">Portfolio Overview</h4>
                    <div className="h-40 w-full"><ResponsiveContainer><PieChart><Pie data={portfolioData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} innerRadius={45} paddingAngle={5} isAnimationActive={true} animationDuration={800}><Cell key={`cell-0`} fill={COLORS[0]} /><Cell key={`cell-1`} fill={COLORS[1]} /></Pie><Tooltip content={<CustomTooltip />} /><Legend iconSize={10} wrapperStyle={{ fontSize: '14px' }} /></PieChart></ResponsiveContainer></div>
                    <div className="text-center mt-4">
                        <p className="text-2xl font-bold gold-gradient-text"><Counter from={0} to={userData.goldBalance} />g</p>
                        <p className="text-gray-400 text-sm">Total Gold Balance</p>
                    </div>
                </div>
            </div>
          </div>
        </AnimatedSection>
        
        <AnimatedSection id="history" className="py-24">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold mb-8 text-center">Your Journey So Far</h2>
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                      <div>
                          <h3 className="text-2xl font-bold mb-6">Recent Activity</h3>
                          <motion.div className="space-y-4" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>{userData.investmentHistory.map((item, i) => (<motion.div variants={itemVariants} key={i} className="bg-gray-900/50 p-4 rounded-lg flex justify-between items-center border border-transparent hover:border-yellow-500/30 transition-colors"><p className="text-gray-400">{item.date}</p><p className="font-bold text-lg text-green-400">+ ₹{item.amount.toLocaleString()}</p></motion.div>))}
                          </motion.div>
                      </div>
                      <div>
                          <h3 className="text-2xl font-bold mb-6">Achievements</h3>
                          <motion.div className="grid grid-cols-2 gap-4" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>{userData.achievements.map((ach, i) => (<motion.div variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }} transition={{ type: "spring", stiffness: 300 }} key={i} className={`bg-gray-900/50 p-4 rounded-lg text-center border ${ach.unlocked ? 'border-yellow-500/30' : 'border-gray-700'} transition-all ${!ach.unlocked && 'opacity-50'}`}><ach.icon className={`mx-auto mb-2 ${ach.unlocked ? 'text-yellow-400' : 'text-gray-500'}`} size={32} /><h4 className="font-bold text-sm">{ach.title}</h4></motion.div>))}
                          </motion.div>
                      </div>
                </div>
            </div>
        </AnimatedSection>

        <AnimatedSection id="features" className="py-24 bg-black/20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12"><h2 className="text-4xl md:text-5xl font-extrabold mb-4">Powerful Features</h2><p className="text-lg text-gray-400 max-w-2xl mx-auto">Tools to automate and enhance your investment journey.</p></div>
                <div className="grid md:grid-cols-2 gap-8">
                    <motion.div whileHover={{ scale: 1.02, y: -8 }} transition={{ type: "spring", stiffness: 200 }} className="bg-gray-900/50 border border-yellow-500/20 backdrop-blur-xl rounded-2xl p-8 shadow-2xl shadow-yellow-500/5">
                        <div className="flex items-center space-x-4 mb-4"><div className="p-3 bg-yellow-500/10 rounded-lg"><Gift className="text-yellow-400" size={24}/></div><h3 className="text-2xl font-bold">Gift Gold Shagun</h3></div>
                        <p className="text-gray-400 mb-6">Celebrate special moments by gifting pure 24K Digital Gold. A timeless gift for your loved ones.</p>
                        <button onClick={() => setIsGiftModalOpen(true)} className="bg-gray-800 text-white font-semibold px-6 py-2 rounded-lg hover:bg-gray-700 transition w-full">Send a Gift</button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02, y: -8 }} transition={{ type: "spring", stiffness: 200 }} className="bg-gray-900/50 border border-yellow-500/20 backdrop-blur-xl rounded-2xl p-8 shadow-2xl shadow-yellow-500/5">
                        <div className="flex items-center space-x-4 mb-4"><div className="p-3 bg-yellow-500/10 rounded-lg"><Repeat className="text-yellow-400" size={24}/></div><h3 className="text-2xl font-bold">Automated Investing (SIP)</h3></div>
                        <p className="text-gray-400 mb-6">Set up a Systematic Investment Plan to automatically invest a fixed amount weekly or monthly.</p>
                        <button className="bg-gray-800 text-white font-semibold px-6 py-2 rounded-lg hover:bg-gray-700 transition w-full">Setup SIP</button>
                    </motion.div>
                </div>
            </div>
        </AnimatedSection>
      </main>
      
      <footer className="bg-black/30 py-16 border-t border-yellow-500/10">
          <div className="container mx-auto px-6 text-center text-gray-500">
              <p>&copy; {new Date().getFullYear()} Aura Gold. All Rights Reserved. Built for a Hackathon.</p>
          </div>
      </footer>
    </div>
  );
};

export default Gold;
