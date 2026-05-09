import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  BarChart3, Users, Car, DollarSign, ArrowUpRight, 
  ArrowDownRight, MoreVertical, Search, Filter, 
  CheckCircle2, Clock, ShieldAlert, FileText, Download
} from 'lucide-react';
import { CARS } from '../data/cars';
import { formatPrice, cn } from '../lib/utils';

const data = [
  { name: 'Jan', revenue: 450000 },
  { name: 'Feb', revenue: 520000 },
  { name: 'Mar', revenue: 480000 },
  { name: 'Apr', revenue: 610000 },
  { name: 'May', revenue: 550000 },
  { name: 'Jun', revenue: 670000 },
];

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Revenue', value: '$2.84M', icon: DollarSign, trend: '+14%', up: true },
    { label: 'Active Listings', value: '42', icon: Car, trend: '+5', up: true },
    { label: 'New Clients', value: '184', icon: Users, trend: '-2%', up: false },
    { label: 'Inventory Value', value: '$8.2M', icon: BarChart3, trend: '+8.3%', up: true },
  ];

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Top Header */}
      <div className="border-b border-white/5 bg-zinc-950/50 backdrop-blur-md sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
           <div className="flex items-center gap-6">
              <span className="text-white text-sm font-bold uppercase tracking-widest border-r border-white/10 pr-6">Command Center</span>
              <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                <Clock className="w-3 h-3" />
                Live Status: <span className="text-green-500">Normal Operation</span>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-zinc-400 hover:text-white transition-all text-xs font-bold uppercase tracking-widest">
                <Download className="w-4 h-4" />
                Export Ledger
              </button>
              <div className="w-8 h-8 rounded-full bg-white/10 overflow-hidden border border-white/10">
                <img src="https://i.pravatar.cc/100?u=admin" alt="Admin" className="w-full h-full grayscale" />
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Welcome Section */}
        <div>
           <h1 className="text-white text-5xl font-medium tracking-tighter mb-2 italic">Executive Overview</h1>
           <p className="text-zinc-500 font-light">Performance analytics and operational control for the EliteWheels network.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
           {stats.map((stat, i) => (
             <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-zinc-900 border border-white/5 p-8 rounded-[40px] space-y-6"
             >
                <div className="flex justify-between items-start">
                   <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-400">
                      <stat.icon className="w-6 h-6" />
                   </div>
                   <div className={cn("flex items-center gap-1 text-[10px] font-bold", stat.up ? "text-green-500" : "text-red-500")}>
                      {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {stat.trend}
                   </div>
                </div>
                <div>
                   <p className="text-4xl text-white font-semibold tracking-tighter">{stat.value}</p>
                   <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1">{stat.label}</p>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-white">
           <div className="lg:col-span-2 bg-zinc-900/50 border border-white/5 rounded-[40px] p-8 space-y-8">
              <div className="flex justify-between items-center">
                 <div>
                    <h3 className="text-xl font-medium tracking-tight">Revenue Trajectory</h3>
                    <p className="text-zinc-500 text-xs font-light">Projected vs Actual gross merchandise value.</p>
                 </div>
                 <div className="flex gap-2">
                    <button className="bg-white/5 px-4 py-2 rounded-lg text-xs font-bold text-zinc-400">Monthly</button>
                    <button className="bg-white text-black px-4 py-2 rounded-lg text-xs font-bold">Quarterly</button>
                 </div>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#fff" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" vertical={false} />
                      <XAxis dataKey="name" stroke="#525252" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#525252" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '16px', fontSize: '12px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Area type="monotone" dataKey="revenue" stroke="#fff" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
                   </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           <div className="bg-zinc-900/50 border border-white/5 rounded-[40px] p-8 space-y-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-medium tracking-tight mb-6">Network Health</h3>
                <div className="space-y-6">
                   {[
                     { label: 'System Uptime', value: '99.98%', color: 'bg-green-500' },
                     { label: 'Data Latency', value: '14ms', color: 'bg-green-500' },
                     { label: 'Storage Usage', value: '42%', color: 'bg-yellow-500' },
                     { label: 'Security Alerts', value: '0 Critical', color: 'bg-green-500' },
                   ].map((item, i) => (
                     <div key={i} className="space-y-2">
                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                           <span>{item.label}</span>
                           <span className="text-white">{item.value}</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                           <div className={cn("h-full rounded-full transition-all duration-1000", item.color)} style={{ width: item.value.includes('%') ? item.value : '100%' }} />
                        </div>
                     </div>
                   ))}
                </div>
              </div>
              <div className="bg-white text-black p-6 rounded-3xl space-y-3">
                 <ShieldAlert className="w-6 h-6 mb-2" />
                 <h4 className="font-bold text-sm uppercase tracking-widest">Compliance Active</h4>
                 <p className="text-[10px] font-medium leading-relaxed opacity-60 italic">
                   All transactions are monitored under the regional automotive fair-trade board regulations.
                 </p>
              </div>
           </div>
        </div>

        {/* Listings Management Table */}
        <div className="bg-zinc-900/50 border border-white/5 rounded-[40px] overflow-hidden">
           <div className="p-8 border-b border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-xl font-medium tracking-tight text-white">Listings Management</h3>
                <p className="text-zinc-500 text-xs font-light">Review, moderate, and approve network listings.</p>
              </div>
              <div className="flex items-center gap-4 w-full sm:w-auto">
                 <div className="relative flex-grow sm:flex-grow-0">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input type="text" placeholder="Search ID..." className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-white/20 w-full" />
                 </div>
                 <button className="p-2.5 bg-white/5 rounded-full border border-white/10 text-zinc-400 hover:text-white transition-all">
                    <Filter className="w-4 h-4" />
                 </button>
              </div>
           </div>
           
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                    <th className="px-8 py-5">Vehicle Asset</th>
                    <th className="px-8 py-5">Dealer / Seller</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5">Price Point</th>
                    <th className="px-8 py-5">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {CARS.slice(0, 8).map((car, i) => (
                    <tr key={i} className="group hover:bg-white/[0.02] transition-all">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-xl overflow-hidden bg-zinc-800 flex-shrink-0 grayscale group-hover:grayscale-0 transition-all">
                              <img src={car.image} alt={car.model} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                           </div>
                           <div>
                              <p className="text-white text-sm font-medium">{car.brand} {car.model}</p>
                              <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-tight">{car.year} • {car.location}</p>
                           </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-zinc-800 overflow-hidden grayscale">
                              <img src={car.seller.image} alt="seller" />
                           </div>
                           <p className="text-zinc-400 text-sm font-light">{car.seller.name}</p>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                           <div className={cn("w-1.5 h-1.5 rounded-full", car.isPremium ? "bg-green-500" : "bg-yellow-500")} />
                           <span className="text-zinc-400 text-xs font-medium">{car.isPremium ? 'Verified' : 'Pending'}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 whitespace-nowrap">
                        <p className="text-white font-semibold text-sm tracking-tight">{formatPrice(car.price)}</p>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                           <button className="p-2 hover:bg-white/10 rounded-lg transition-all text-zinc-500 hover:text-white">
                              <CheckCircle2 className="w-4 h-4" />
                           </button>
                           <button className="p-2 hover:bg-white/10 rounded-lg transition-all text-zinc-500 hover:text-white">
                              <FileText className="w-4 h-4" />
                           </button>
                           <button className="p-2 hover:bg-white/10 rounded-lg transition-all text-zinc-500 hover:text-red-500">
                              <MoreVertical className="w-4 h-4" />
                           </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
           </div>
           <div className="p-8 border-t border-white/5 flex justify-between items-center">
              <p className="text-zinc-600 text-xs font-light tracking-wide italic">Showing the 8 most recent network entries.</p>
              <div className="flex gap-2">
                <button className="bg-white/5 px-4 py-2 rounded-lg text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-not-allowed">Previous Page</button>
                <button className="bg-white text-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all">Next Page</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
