import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { LayoutGrid, Bell, Command, Zap, ArrowUpRight, Layers, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- DATA UNTUK CHART ---
const data = [
  { name: 'Oct', revenue: 4000, predict: 4000 },
  { name: 'Nov', revenue: 5200, predict: 5200 },
  { name: 'Dec', revenue: 6100, predict: 6100 },
  { name: 'Jan', revenue: null, predict: 7800 },
  { name: 'Feb', revenue: null, predict: 8900 },
  { name: 'Mar', revenue: null, predict: 9500 },
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function App() {
  // 1. SEMUA STATE ADA DI SINI
  const [currentPage, setCurrentPage] = useState('Dashboard');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStep, setSyncStep] = useState('');

  // 2. FUNGSI HANDLE CONNECT
  const handleConnect = (name) => {
    setIsSyncing(true);
    setSyncStep(`Connecting to ${name}...`);
    
    setTimeout(() => setSyncStep('Fetching historical data...'), 1500);
    setTimeout(() => setSyncStep('Nexus AI is analyzing trends...'), 3000);
    setTimeout(() => {
      setIsSyncing(false);
      setCurrentPage('Dashboard'); 
    }, 4500);
  };

  const [searchQuery, setSearchQuery] = useState("");

const handleSearch = (e) => {
  if (e.key === 'Enter' && searchQuery.trim() !== "") {
    // 1. Pindahkan halaman ke Nexus Brain
    setCurrentPage('Nexus Brain');
    
    // 2. Logika tambahan: Kamu bisa mengirim query ini 
    // agar langsung terjawab di halaman Brain (Opsional untuk nanti)
    console.log("Mencari lewat AI:", searchQuery);
    
    // 3. (Opsional) Kosongkan search bar setelah pindah
    // setSearchQuery(""); 
  }
};

  // 3. SUB-COMPONENTS (Didefinisikan di dalam App agar akses state mudah)
  const ConnectPage = () => (
  <motion.div 
    initial="hidden" 
    animate="visible" 
    variants={containerVariants} 
    className="p-4 md:p-8 max-w-4xl mx-auto space-y-6 md:space-y-10 mb-24 md:mb-0"
  >
    <div className="text-left md:text-center space-y-2">
      <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Connect Data</h2>
      <p className="text-sm md:text-base text-slate-500 font-medium">Link your marketplace to Nexus AI intelligence.</p>
    </div>

    {/* LIST CONTAINER */}
    <div className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-6">
      {[
        { name: 'Shopify', imgSrc: 'https://cdn.worldvectorlogo.com/logos/shopify.svg', theme: 'from-emerald-50' },
        { name: 'Amazon', imgSrc: 'https://images.seeklogo.com/logo-png/28/2/amazon-logo-png_seeklogo-286206.png', theme: 'from-orange-50' },
        { name: 'TikTok Shop', imgSrc: 'https://images.seeklogo.com/logo-png/34/1/tiktok-logo-png_seeklogo-340606.png', theme: 'from-slate-100' },
        { name: 'Shopee', imgSrc: 'https://cdn.worldvectorlogo.com/logos/shopee-1.svg', theme: 'from-orange-100' },
        { name: 'Meta Ads', imgSrc: 'https://images.seeklogo.com/logo-png/42/2/meta-new-facebook-2021-logo-png_seeklogo-423961.png', theme: 'from-blue-50' },
        { name: 'Stripe', imgSrc: 'https://cdn.worldvectorlogo.com/logos/stripe-4.svg', theme: 'from-indigo-50' },
      ].map((platform) => (
        <motion.div 
          key={platform.name} 
          whileTap={{ scale: 0.98 }}
          className={`bg-gradient-to-r ${platform.theme} to-white p-5 rounded-[2rem] border border-slate-200 shadow-sm flex items-center justify-between gap-4 group transition-all hover:border-indigo-300`}
        >
          {/* Sisi Kiri: Ikon & Nama */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 p-2.5 bg-white rounded-2xl shadow-sm border border-slate-100 flex-shrink-0 group-hover:rotate-6 transition-transform">
              <img src={platform.imgSrc} alt={platform.name} className="w-full h-full object-contain" />
            </div>
            <div>
              <h4 className="font-bold text-base text-slate-900">{platform.name}</h4>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Connect Store</p>
            </div>
          </div>

          {/* Sisi Kanan: Tombol */}
          <button 
            onClick={() => handleConnect(platform.name)}
            className="px-5 py-3 rounded-xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest transition-all active:bg-indigo-600 shadow-md"
          >
            Link
          </button>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

  const BrainPage = () => (
    <motion.div initial="hidden" animate="visible" variants={containerVariants} className="p-8 max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col">
      <div className="flex-1 bg-white rounded-[2rem] border border-slate-200 shadow-sm p-6 overflow-y-auto space-y-6 mb-4 custom-scrollbar">
        <div className="flex gap-4">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
            <Zap size={14} className="text-white" fill="white" />
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none border border-slate-100 max-w-[80%]">
            <p className="text-sm font-medium leading-relaxed">Hello Ranzz! I've analyzed your store data. I noticed a potential stock-out in your Singapore warehouse.</p>
          </div>
        </div>
      </div>
      <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none border border-slate-100 max-w-[80%]">
  <motion.p 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1, delay: 0.5 }}
    className="text-sm font-medium leading-relaxed"
  >
    Hello Ranzz! I've analyzed your store data. I noticed a potential stock-out in your <span className="text-indigo-600 font-bold">Singapore warehouse</span>.
  </motion.p>
</div>
      <div className="relative group">
        <Sparkles size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" />
        <input 
          type="text" 
          placeholder="Type your message to Nexus Brain..." 
          className="w-full bg-slate-200/80 border border-slate-300 rounded-[2rem] py-5 pl-14 pr-20 outline-none focus:ring-4 focus:ring-indigo-100 focus:bg-slate-200 transition-all font-semibold text-slate-800" 
        />
        <button className="absolute right-3 top-2.5 p-3 bg-indigo-600 text-white rounded-2xl">
          <Send size={20} />
        </button>
      </div>
    </motion.div>
  );

  const InventoryPage = () => (
  <motion.div 
    initial="hidden" 
    animate="visible" 
    variants={containerVariants} 
    className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 md:space-y-8 mb-20 md:mb-0"
  >
    {/* HEADER SECTION */}
    <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-4">
      <div>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Smart Inventory</h2>
        <p className="text-sm text-slate-500 font-medium">AI-driven stock replenishment alerts.</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl text-[10px] md:text-xs font-black border border-emerald-100 uppercase tracking-wider">
          98% Stock Accuracy
        </div>
      </div>
    </div>

    {/* TABLE CONTAINER */}
    <div className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
      {/* Wrapper untuk scroll horizontal di mobile */}
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[700px]"> 
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-6 md:px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Product Name</th>
              <th className="px-6 md:px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Current Stock</th>
              <th className="px-6 md:px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">AI Forecast</th>
              <th className="px-6 md:px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Status</th>
              <th className="px-6 md:px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {[
              { id: 1, name: 'Ultra-Light Running Shoes', stock: 12, demand: 'High', status: 'Critical', color: 'bg-rose-500' },
              { id: 2, name: 'Oversized Cotton Hoodie', stock: 142, demand: 'Stable', status: 'Healthy', color: 'bg-emerald-500' },
              { id: 3, name: 'Wireless Noise Cancelling Headphones', stock: 45, demand: 'Increasing', status: 'Low Stock', color: 'bg-amber-500' },
              { id: 4, name: 'Minimalist Leather Wallet', stock: 8, demand: 'Spiking', status: 'Critical', color: 'bg-rose-500' },
              { id: 5, name: 'Smart Fitness Tracker v2', stock: 67, demand: 'Stable', status: 'Healthy', color: 'bg-emerald-500' },
              { id: 6, name: 'Portable Power Bank 20k', stock: 3, demand: 'Spiking', status: 'Critical', color: 'bg-rose-500' },
            ].map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 md:px-8 py-5">
                  <p className="font-bold text-slate-800 text-sm md:text-base">{item.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">SKU: NEX-00{item.id}</p>
                </td>
                <td className="px-6 md:px-8 py-5 font-bold text-slate-600 text-sm">{item.stock} Units</td>
                <td className="px-6 md:px-8 py-5">
                  <div className="flex items-center gap-2">
                    <ArrowUpRight size={14} className="text-indigo-500" />
                    <span className="text-xs md:text-sm font-bold text-indigo-600">{item.demand}</span>
                  </div>
                </td>
                <td className="px-6 md:px-8 py-5">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${item.color} shadow-sm`} />
                    <span className="text-[10px] md:text-xs font-black text-slate-700 uppercase tracking-wide">{item.status}</span>
                  </div>
                </td>
                <td className="px-6 md:px-8 py-5">
                  <button className="bg-slate-900 md:opacity-0 md:group-hover:opacity-100 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-indigo-600 active:scale-95">
                    Restock
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </motion.div>
);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900 font-sans overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-64 border-r border-slate-200 bg-white p-6 hidden md:flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-3 mb-10 px-2 cursor-pointer" onClick={() => setCurrentPage('Dashboard')}>
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg"><Zap size={18} className="text-white" fill="white" /></div>
          <span className="font-bold text-xl tracking-tight">Nexus AI</span>
        </div>
        <nav className="space-y-1.5 flex-1">
          {[{ id: 'Dashboard', icon: <LayoutGrid size={18} />, label: 'Dashboard' }, { id: 'Connect Data', icon: <Layers size={18} />, label: 'Connect Data' }, { id: 'Nexus Brain', icon: <Sparkles size={18} />, label: 'Nexus Brain' },{ id: 'Inventory', icon: <LayoutGrid size={18} />, label: 'Smart Inventory' },].map((item) => (
            <button key={item.id} onClick={() => setCurrentPage(item.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${currentPage === item.id ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'}`}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative bg-[#F8FAFC]">
        
        {/* OVERLAY LOADING SYNCING */}
        <AnimatePresence>
          {isSyncing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[100] bg-white/90 backdrop-blur-xl flex flex-col items-center justify-center">
              <div className="w-24 h-24 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-2xl relative">
                <Zap size={40} className="text-white animate-pulse" fill="white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{syncStep}</h3>
              <div className="w-64 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 4.5 }} className="h-full bg-indigo-600" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* HEADER */}
       <header className="h-20 md:h-24 border-b border-slate-200 bg-white/70 backdrop-blur-md px-4 md:px-8 flex items-center shrink-0 z-40">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2 bg-slate-200/80 px-3 py-2 rounded-xl flex-1 max-w-[200px] md:max-w-[450px]">
          <Command size={14} className="text-slate-500" />
          <input 
            type="text" 
            placeholder="Ask Nexus AI..." 
            className="bg-transparent text-xs outline-none w-full font-semibold"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
        
        <div className="flex items-center gap-3 md:gap-6 ml-4">
          <Bell size={18} className="text-slate-400" />
          <div className="w-9 h-9 md:w-11 md:h-11 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl md:rounded-2xl shadow-lg flex items-center justify-center text-white font-black text-xs">
            RS
          </div>
        </div>
      </div>
    </header>

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="wait">
            {currentPage === 'Dashboard' ? (
              <motion.section key="dashboard" variants={containerVariants} initial="hidden" animate="visible" exit={{ opacity: 0 }} className="p-8 lg:p-12 max-w-[1600px] mx-auto space-y-10">
                
                {/* BANNER BIRU */}
                <motion.div variants={itemVariants} className="bg-indigo-600 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden min-h-[300px] flex items-center">
                   <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-center gap-8">
                     <div className="max-w-2xl">
                       <span className="bg-white/20 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] mb-6 inline-block border border-white/20">Market Intelligence</span>
                       <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Predicted demand spike in Singapore.</h2>
                       <p className="text-xl text-indigo-100 font-medium italic">"Shift inventory by Feb 1st to capture <span className="text-white font-black underline">$12,400</span> in additional revenue."</p>
                     </div>
                     <button className="bg-white text-indigo-600 px-10 py-5 rounded-2xl font-black text-sm shadow-xl hover:bg-indigo-50 transition-colors shrink-0">
                       Approve Strategy
                     </button>
                   </div>
                   <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-500 rounded-full blur-[120px] opacity-50" />
                </motion.div>

                {/* STATS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { label: 'Current Revenue', value: '$124,500', trend: '+12%', color: 'text-emerald-500' },
                    { label: 'AI Prediction', value: '$156,000', trend: '+25%', color: 'text-indigo-500' },
                    { label: 'Market Mood', value: 'Positive', trend: 'Stable', color: 'text-slate-400' }
                  ].map((stat, i) => (
                    <motion.div key={i} variants={itemVariants} className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-all">
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">{stat.label}</p>
                      <div className="flex items-center justify-between">
                        <h3 className="text-5xl font-bold text-slate-800 tracking-tighter">{stat.value}</h3>
                        <span className={`text-xs font-black ${stat.color}`}>{stat.trend}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                {/* CHART */}
                {/* CHART - Diperlebar dan Dipertinggi */}
{/* Ganti Container Chart kamu dengan ini */}
<motion.div variants={itemVariants} className="bg-white p-4 md:p-14 rounded-[2rem] md:rounded-[3rem] border border-slate-200 shadow-sm">
   <div className="mb-6">
     <h3 className="text-lg md:text-2xl font-bold text-slate-900">Revenue Analytics</h3>
   </div>
   {/* Tinggi otomatis: 250px di HP, 450px di Desktop */}
   <div className="h-[250px] md:h-[450px] w-full">
     <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
          <XAxis dataKey="name" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
          <YAxis tick={{fontSize: 10}} axisLine={false} tickLine={false} />
          <Tooltip 
            contentStyle={{fontSize: '10px', borderRadius: '10px'}} 
            allowEscapeViewBox={{ x: true, y: true }}
          />
          <Area type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={3} fill="url(#colorRev)" />
        </AreaChart>
     </ResponsiveContainer>
   </div>
</motion.div>
              </motion.section>
            ) : currentPage === 'Connect Data' ? (
              <ConnectPage key="connect" />
            ) : currentPage === 'Inventory' ? (
              <InventoryPage key="inventory" />
            ) : (
              <BrainPage key="brain" />
            )}
          </AnimatePresence>
          <div className="h-20" />
        </div>
      </main>
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-slate-200 px-6 py-3 flex justify-between items-center z-[100]">
  {[
    { id: 'Dashboard', icon: <LayoutGrid size={20} /> },
    { id: 'Connect Data', icon: <Layers size={20} /> },
    { id: 'Inventory', icon: <LayoutGrid size={20} /> },
    { id: 'Nexus Brain', icon: <Sparkles size={20} /> },
  ].map((item) => (
    <button
      key={item.id}
      onClick={() => setCurrentPage(item.id)}
      className={`p-3 rounded-2xl transition-all ${currentPage === item.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-400'}`}
    >
      {item.icon}
    </button>
  ))}
</nav>
    </div>
  );
}