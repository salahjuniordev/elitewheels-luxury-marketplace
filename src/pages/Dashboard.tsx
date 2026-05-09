import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, Settings, Heart, Car, BarChart3, MessageCircle, 
  ChevronRight, LogOut, Clock, ShieldCheck, TrendingUp, Bell
} from 'lucide-react';
import { CARS } from '../data/cars';
import { formatPrice, cn } from '../lib/utils';
import CarCard from '../components/CarCard';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const userListings = CARS.slice(0, 3);
  const savedCars = CARS.slice(5, 8);

  const tabs = [
    { name: 'Overview', icon: BarChart3 },
    { name: 'My Listings', icon: Car },
    { name: 'Saved Cars', icon: Heart },
    { name: 'Messages', icon: MessageCircle },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-black flex flex-col md:flex-row pt-20">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-80 bg-zinc-950 border-r border-white/5 p-8 flex flex-col">
        <div className="flex items-center gap-4 mb-12">
           <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zinc-700 to-zinc-900 border border-white/10 flex items-center justify-center text-white font-bold text-xl">
             JB
           </div>
           <div>
              <h3 className="text-white font-medium">Jean-Bertrand</h3>
              <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Verified Collector</p>
           </div>
        </div>

        <nav className="space-y-2 flex-grow">
          {tabs.map(tab => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-xl transition-all group",
                activeTab === tab.name 
                  ? "bg-white text-black font-bold shadow-2xl shadow-white/10" 
                  : "text-zinc-500 hover:text-white hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-4">
                <tab.icon className="w-5 h-5" />
                <span className="text-sm tracking-wide">{tab.name}</span>
              </div>
              <ChevronRight className={cn("w-4 h-4 transition-transform", activeTab === tab.name ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
            </button>
          ))}
        </nav>

        <button className="flex items-center gap-4 p-4 rounded-xl text-zinc-700 hover:text-red-500 transition-all mt-auto group">
          <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          <span className="text-sm font-bold tracking-widest uppercase">Terminate Session</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-8 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-12">
          
          {activeTab === 'Overview' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
               <div className="flex justify-between items-end">
                  <div>
                    <h1 className="text-white text-4xl font-medium tracking-tighter mb-2">Welcome Back,</h1>
                    <p className="text-zinc-500 font-light">Your high-end portfolio is performing as expected.</p>
                  </div>
                  <div className="flex gap-4">
                     <div className="relative">
                       <button className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white transition-all bg-white/5">
                        <Bell className="w-5 h-5" />
                       </button>
                       <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-black rounded-full" />
                     </div>
                  </div>
               </div>

               {/* Stats Grid */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                   { label: 'Portfolio Valuation', value: '$845,000', change: '+12.4%', icon: TrendingUp },
                   { label: 'Active Listings', value: '03', change: 'Live', icon: Car },
                   { label: 'Acquisition Inquires', value: '18', change: '4 New', icon: MessageCircle },
                 ].map((stat, i) => (
                   <div key={i} className="bg-zinc-900 border border-white/10 p-8 rounded-[32px] space-y-4">
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                         <stat.icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-4xl text-white font-medium tracking-tighter">{stat.value}</p>
                        <div className="flex justify-between items-center">
                          <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">{stat.label}</p>
                          <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full font-bold">{stat.change}</span>
                        </div>
                      </div>
                   </div>
                 ))}
               </div>

               {/* Recent Activity / Listings */}
               <div className="space-y-8">
                  <div className="flex justify-between items-end">
                    <h3 className="text-white text-2xl font-medium tracking-tight">Active Portfolio</h3>
                    <button onClick={() => setActiveTab('My Listings')} className="text-zinc-500 text-xs font-bold uppercase tracking-widest hover:text-white transition-all">Expand Inventory</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-80 hover:opacity-100 transition-opacity">
                    {userListings.map(car => <CarCard key={car.id} car={car} />)}
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'My Listings' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
               <div className="flex justify-between items-center">
                  <h1 className="text-white text-4xl font-medium tracking-tighter italic">Manage Inventory</h1>
                  <button onClick={() => window.location.href = '/sell'} className="bg-white text-black px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest">
                    Add Asset
                  </button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {userListings.map(car => (
                    <div key={car.id} className="space-y-4">
                      <CarCard car={car} />
                      <div className="flex gap-3">
                         <button className="flex-grow bg-zinc-900 border border-white/10 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all">Edit</button>
                         <button className="flex-grow bg-red-500/5 text-red-500 border border-red-500/10 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-red-500/10 transition-all">Withdraw</button>
                      </div>
                    </div>
                 ))}
               </div>
            </motion.div>
          )}

          {activeTab === 'Saved Cars' && (
             <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
                <h1 className="text-white text-4xl font-medium tracking-tighter">Your Collection</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {savedCars.map(car => <CarCard key={car.id} car={car} />)}
                </div>
             </motion.div>
          )}

          {activeTab === 'Messages' && (
             <div className="h-[600px] flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-700">
                  <MessageCircle className="w-10 h-10" />
                </div>
                <div>
                   <h2 className="text-white text-2xl font-medium">Encrypted Inbox</h2>
                   <p className="text-zinc-500 font-light max-w-sm mt-3">All dealership communications are end-to-end encrypted for your privacy.</p>
                </div>
             </div>
          )}

          {activeTab === 'Settings' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl space-y-12">
               <h1 className="text-white text-4xl font-medium tracking-tighter">Profile Security</h1>
               <div className="space-y-8">
                  <div className="space-y-4">
                     <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Public Alias</label>
                     <input type="text" defaultValue="Jean-Bertrand M." className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none" />
                  </div>
                  <div className="space-y-4">
                     <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Contact Email</label>
                     <input type="email" defaultValue="jb.mon@horizon.cm" className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none" />
                  </div>
                  <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/10">
                     <div className="flex items-center gap-4">
                        <ShieldCheck className="w-8 h-8 text-green-500" />
                        <div>
                          <p className="text-white font-medium text-sm">Two-Factor Authentication</p>
                          <p className="text-zinc-500 text-xs">Protect your high-value account.</p>
                        </div>
                     </div>
                     <button className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest border border-white/10 px-4 py-2 rounded-full hover:text-white hover:border-white/30 transition-all">Configure</button>
                  </div>
                  <button className="bg-white text-black px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-xs">
                     Secure Updates
                  </button>
               </div>
            </motion.div>
          )}

        </div>
      </main>
    </div>
  );
}
