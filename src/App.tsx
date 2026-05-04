/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Car, 
  Globe, 
  Zap, 
  ShieldCheck, 
  Ship, 
  Languages, 
  Search, 
  ArrowRight, 
  Menu, 
  Bell, 
  User, 
  BarChart3, 
  MapPin, 
  Layers, 
  Cpu, 
  Network, 
  Database, 
  Lock,
  ChevronRight,
  TrendingUp,
  Star,
  CheckCircle2,
  Server,
  Cloud,
  Terminal,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

interface CarListing {
  id: string;
  name: string;
  year: number;
  condition: string;
  auctionSheet: string; // URL or ID
  currentBid: string;
  timeLeft: string;
  image: string;
}

// --- Components ---

const StatusBadge = ({ status }: { status: string }) => {
  const getStatusStyles = () => {
    switch (status.toLowerCase()) {
      case 'live': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'verified': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'translated': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${getStatusStyles()}`}>
      {status}
    </span>
  );
};

const ArchitectureNode = ({ title, desc, icon: Icon, colorClass, delay = 0 }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className={`p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm group hover:bg-white/10 transition-all cursor-default`}
  >
    <div className={`p-2 rounded-lg ${colorClass} w-fit mb-3 group-hover:scale-110 transition-transform`}>
      <Icon size={18} />
    </div>
    <h4 className="text-white font-medium text-sm mb-1">{title}</h4>
    <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
  </motion.div>
);

const TechLayer = ({ title, items, color, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className="relative pl-8 pb-8 last:pb-0"
  >
    <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b ${color}`} />
    <div className="absolute left-[-4px] top-0 w-3 h-3 rounded-full bg-white border-2 border-black" />
    
    <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
      {title}
    </h4>
    <div className="flex flex-wrap gap-2">
      {items.map((item: string, i: number) => (
        <span key={i} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-[10px] font-mono hover:text-white hover:border-white/30 transition-all">
          {item}
        </span>
      ))}
    </div>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'auctions', label: 'Live Auctions', icon: Car },
    { id: 'translator', label: 'Sheet Translator', icon: Globe },
    { id: 'tracking', label: 'Shipment Tracker', icon: Ship },
    { id: 'verification', label: 'Dealer Rating', icon: ShieldCheck },
  ];

  const carListings: CarListing[] = [
    {
      id: '1',
      name: 'Toyota Land Cruiser Prado',
      year: 2022,
      condition: '4.5/A',
      auctionSheet: 'translated',
      currentBid: '¥4,200,000',
      timeLeft: '08m 12s',
      image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: '2',
      name: 'Honda Vezel RS',
      year: 2021,
      condition: '5/S',
      auctionSheet: 'translated',
      currentBid: '¥2,850,000',
      timeLeft: '32m 45s',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: '3',
      name: 'Nissan Dayz Highway Star',
      year: 2023,
      condition: 'New',
      auctionSheet: 'live',
      currentBid: '¥1,500,000',
      timeLeft: '12h 00m',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=400'
    }
  ];

  return (
    <div className="flex h-screen bg-[#050505] text-gray-200 font-sans selection:bg-purple-500/30 overflow-hidden">
      {/* --- Sidebar --- */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="border-r border-white/5 bg-black z-20 hidden md:flex flex-col relative"
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
            <Cpu size={24} />
          </div>
          {isSidebarOpen && (
            <motion.h1 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="text-white font-bold text-lg tracking-tight"
            >
              CarSync <span className="text-xs text-gray-500 block font-normal">Middleware Platform</span>
            </motion.h1>
          )}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all relative group ${
                activeTab === item.id ? 'text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={20} className={activeTab === item.id ? 'text-purple-400' : ''} />
              {isSidebarOpen && <span className="font-medium text-sm tracking-wide">{item.label}</span>}
              {activeTab === item.id && (
                <motion.div 
                  layoutId="active-nav"
                  className="absolute inset-0 bg-white/5 border border-white/10 rounded-lg -z-10"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="p-3 bg-white/5 rounded-xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-xs">
              PK
            </div>
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <p className="text-white text-xs font-semibold truncate">Imtaiz Dawood</p>
                <p className="text-gray-500 text-[10px] truncate">Pakistan Importer</p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* --- Main Content --- */}
      <main className="flex-1 overflow-y-auto relative bg-[#0a0a0a]">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600/10 blur-[120px] -z-10 pointer-events-none" />

        {/* Header */}
        <header className="sticky top-0 z-10 bg-[#0a0a0a]/80 backdrop-blur-md border-bottom border-white/5 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="text" 
                placeholder="Search auctions, VIN, or shippers..."
                className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all placeholder:text-gray-600"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-purple-500 rounded-full border-2 border-[#0a0a0a]" />
            </button>
            <div className="h-6 w-[1px] bg-white/10" />
            <button className="flex items-center gap-2 pl-2 pr-4 py-1.5 bg-white text-black hover:bg-gray-200 rounded-full text-xs font-bold transition-all shadow-lg shadow-white/5">
              Connect to Japan API
            </button>
          </div>
        </header>

        {/* Dynamic Canvas */}
        <div className="p-8 max-w-7xl mx-auto space-y-12">
          
          {activeTab === 'dashboard' && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="space-y-12"
            >
              {/* Architecture Section */}
              <section className="space-y-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Technical Core</h2>
                    <p className="text-gray-400 text-sm">Real-time data flow between Japan Auctions and Global Importers.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold rounded-full border border-emerald-500/20 uppercase tracking-wider">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      JP Nodes Online
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-purple-500/10 text-purple-400 text-[10px] font-bold rounded-full border border-purple-500/20 uppercase tracking-wider">
                      Middleware: Active
                    </span>
                  </div>
                </div>

                {/* Interactive Diagram */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
                  {/* Connectors (Desktop only) */}
                  <div className="hidden lg:block absolute top-1/2 left-1/3 w-1/3 h-px bg-gradient-to-r from-emerald-500/50 via-purple-500/50 to-orange-500/50 -translate-y-1/2 pointer-events-none" />
                  <div className="hidden lg:block absolute top-[60%] left-1/3 w-1/3 h-px bg-gradient-to-r from-emerald-300/20 via-purple-300/20 to-orange-300/20 -translate-y-1/2 rotate-[15deg] origin-left pointer-events-none" />
                  
                  {/* Left Column: Japan */}
                  <div className="space-y-4">
                    <h3 className="text-emerald-400 text-xs font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      Japan Infrastructure
                    </h3>
                    <ArchitectureNode 
                      title="USS / TAA Integration" 
                      desc="Direct API access to 100+ car auction sites with sub-second latency."
                      icon={Car}
                      colorClass="bg-emerald-500/20 text-emerald-400"
                      delay={0.1}
                    />
                    <ArchitectureNode 
                      title="Certified Portals" 
                      desc="Integration with verified exporters and trade associations."
                      icon={Network}
                      colorClass="bg-emerald-500/20 text-emerald-400"
                      delay={0.2}
                    />
                    <ArchitectureNode 
                      title="RO-RO & Container" 
                      desc="Logistics data sync for shipping lines and port authorities."
                      icon={Ship}
                      colorClass="bg-emerald-500/20 text-emerald-400"
                      delay={0.3}
                    />
                  </div>

                  {/* Center Column: Middleware */}
                  <div className="space-y-4 relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent rounded-3xl -z-10 border border-white/5" />
                    <div className="p-6 space-y-4">
                      <h3 className="text-purple-400 text-xs font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2 text-center justify-center">
                        CarSync Middleware Core
                      </h3>
                      <div className="grid grid-cols-1 gap-3">
                        <ArchitectureNode 
                          title="AI Sheet Translator" 
                          desc="Neural translation of JDM auction sheets using custom NLP models."
                          icon={Zap}
                          colorClass="bg-purple-500/20 text-purple-400"
                          delay={0.4}
                        />
                        <ArchitectureNode 
                          title="Escrow Orchestrator" 
                          desc="Multi-currency release logic with smart contract compliance."
                          icon={Lock}
                          colorClass="bg-purple-500/20 text-purple-400"
                          delay={0.5}
                        />
                        <ArchitectureNode 
                          title="Real-time Matcher" 
                          desc="Vector-based semantic search across global JDM inventory."
                          icon={Layers}
                          colorClass="bg-purple-500/20 text-purple-400"
                          delay={0.6}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Global/Pakistan */}
                  <div className="space-y-4">
                    <h3 className="text-orange-400 text-xs font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      Global Markets
                    </h3>
                    <ArchitectureNode 
                      title="Individual & Dealers" 
                      desc="Personal Import and Bulk Buyer accounts with custom tax modules."
                      icon={User}
                      colorClass="bg-orange-500/20 text-orange-400"
                      delay={0.7}
                    />
                    <ArchitectureNode 
                      title="Local Logistics" 
                      desc="Last-mile delivery integration and customs agent modules."
                      icon={MapPin}
                      colorClass="bg-orange-500/20 text-orange-400"
                      delay={0.8}
                    />
                    <ArchitectureNode 
                      title="Fintech Adapters" 
                      desc="Local payment gateway integrations for Africa, Middle East, and Asia."
                      icon={Network}
                      colorClass="bg-orange-500/20 text-orange-400"
                      delay={0.9}
                    />
                  </div>
                </div>
              </section>

              {/* Live Feed Section */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white tracking-tight">Active Live Auctions</h3>
                  <button className="text-purple-400 text-xs font-medium hover:underline flex items-center gap-1 group">
                    View all 12,402 JDM listings <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {carListings.map((car, idx) => (
                    <motion.div 
                      key={car.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * idx }}
                      className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all hover:-translate-y-1"
                    >
                      <div className="aspect-[16/9] overflow-hidden relative">
                        <img 
                          src={car.image} 
                          alt={car.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 flex gap-2">
                          <StatusBadge status="Live" />
                          <StatusBadge status={car.auctionSheet} />
                        </div>
                        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                          <p className="text-white font-bold text-sm">{car.name}</p>
                          <p className="text-gray-400 text-[10px]">{car.year} | Grade: {car.condition}</p>
                        </div>
                      </div>
                      <div className="p-4 flex items-center justify-between">
                        <div>
                          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-1">Current Bid</p>
                          <p className="text-white font-mono font-bold text-sm tracking-tight">{car.currentBid}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-purple-400 text-[10px] font-bold uppercase tracking-wider mb-1">Time Left</p>
                          <p className="text-white font-mono font-bold text-sm tracking-tight">{car.timeLeft}</p>
                        </div>
                      </div>
                      <div className="px-4 pb-4">
                        <button className="w-full py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest text-gray-300 hover:bg-white hover:text-black transition-all">
                          Place Bid
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Stats Footer */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                  <p className="text-emerald-500/60 text-[10px] font-bold uppercase tracking-widest mb-1">Weekly Exports</p>
                  <p className="text-white text-2xl font-bold font-mono">1,248</p>
                  <div className="flex items-center gap-1 text-emerald-400 text-[10px] font-medium mt-1">
                    <TrendingUp size={12} /> +12% from last week
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/10">
                  <p className="text-purple-500/60 text-[10px] font-bold uppercase tracking-widest mb-1">Avg. Translation Time</p>
                  <p className="text-white text-2xl font-bold font-mono">1.4s</p>
                  <p className="text-gray-500 text-[10px] mt-1">AI-Powered OCR Accuracy: 99.2%</p>
                </div>
                <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/10">
                  <p className="text-orange-500/60 text-[10px] font-bold uppercase tracking-widest mb-1">Transit Orders</p>
                  <p className="text-white text-2xl font-bold font-mono">312</p>
                  <p className="text-gray-500 text-[10px] mt-1">Currently at SEA / PORT</p>
                </div>
                <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                  <p className="text-blue-500/60 text-[10px] font-bold uppercase tracking-widest mb-1">Global Verification Score</p>
                  <p className="text-white text-2xl font-bold font-mono">4.92</p>
                  <div className="flex items-center gap-1 text-blue-400 text-[10px] font-medium mt-1">
                    <Star size={12} fill="currentColor" /> Trustpilot Accredited
                  </div>
                </div>
              </div>

              {/* Technical Layered View */}
              <section className="pt-12 border-t border-white/5 space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">Full-Stack Technical Architecture</h3>
                    <p className="text-gray-500 text-sm">A deep dive into the high-availability global stack.</p>
                  </div>
                  <div className="flex gap-4 p-1 bg-white/5 rounded-xl border border-white/10 w-fit">
                    <div className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-gray-400">
                      <Cloud size={14} /> Global AWS Multi-Region
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-2">
                    <TechLayer 
                      title="Presentation & Application" 
                      items={['React 19', 'Framer Motion', 'Tailwind CSS v4', 'Edge Runtime', 'Lucide Icons']}
                      color="from-purple-500 to-blue-500"
                      delay={0.1}
                    />
                    <TechLayer 
                      title="Middleware Services" 
                      items={['AI Translator (Python/PyTorch)', 'Node.js/Express', 'Event Bridge', 'Kafka Streams']}
                      color="from-blue-500 to-emerald-500"
                      delay={0.2}
                    />
                    <TechLayer 
                      title="Data & Persistence" 
                      items={['PostgreSQL (Transactional)', 'MongoDB (Sheets)', 'Redis (Cache)', 'Pinecone (Vector)']}
                      color="from-emerald-500 to-yellow-500"
                      delay={0.3}
                    />
                  </div>
                  <div className="p-8 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden flex flex-col justify-center">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl -z-10" />
                    <Terminal size={40} className="text-white/20 mb-6" />
                    <h4 className="text-white font-bold mb-2">DevOps & Observability</h4>
                    <p className="text-gray-400 text-xs leading-relaxed mb-6">
                      Our infrastructure is fully automated using IAC (Terraform/Crossplane) with a global CDN strategy ensuring sub-100ms response times for users in Karachi, Lahore, and beyond.
                    </p>
                    <div className="space-y-3">
                      {[
                        { label: 'Latency (Japan -> PK)', val: '86ms', color: 'bg-emerald-500' },
                        { label: 'Uptime (SLA)', val: '99.99%', color: 'bg-emerald-500' },
                        { label: 'Active Webhooks', val: '1.2k/s', color: 'bg-blue-500' }
                      ].map((stat, i) => (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-bold uppercase text-gray-500">
                            <span>{stat.label}</span>
                            <span>{stat.val}</span>
                          </div>
                          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                             <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: '85%' }}
                              transition={{ duration: 1, delay: 0.5 + (i * 0.2) }}
                              className={`h-full ${stat.color}`}
                             />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'auctions' && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-purple-500/10 flex items-center justify-center mb-6">
                <Car className="text-purple-400" size={40} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Live Auction Engine</h2>
              <p className="text-gray-400 max-w-md">Connecting to USS Tokyo and TAA Nagoya. Bidding will resume in 04h 12m for the next block.</p>
              <button className="mt-8 px-6 py-3 bg-white text-black font-bold rounded-full flex items-center gap-2 hover:bg-gray-200 transition-all">
                Pre-Bid Now <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {activeTab === 'translator' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto space-y-8">
               <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">Auction Sheet AI Translator</h2>
                      <p className="text-gray-400 text-sm">Upload a Japanese auction sheet to get a detailed condition report in English/Urdu.</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400">
                      <Globe size={24} />
                    </div>
                  </div>

                  <div className={`p-12 border-2 border-dashed rounded-2xl text-center transition-all cursor-pointer ${isTranslating ? 'border-purple-500/50 bg-purple-500/5' : 'border-white/10 hover:border-white/20'}`}
                    onClick={() => {
                       setIsTranslating(true);
                       setTimeout(() => setIsTranslating(false), 2000);
                    }}
                  >
                    {!isTranslating ? (
                      <>
                        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mx-auto mb-4">
                          <Layers size={24} className="text-gray-400" />
                        </div>
                        <p className="text-white font-medium">Click to upload or drag & drop</p>
                        <p className="text-gray-500 text-xs mt-1">PDF, JPG, PNG up to 10MB</p>
                      </>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex justify-center gap-2">
                           {[1,2,3].map(i => (
                             <motion.div 
                              key={i}
                              animate={{ scaleY: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                              className="w-1 h-8 bg-purple-500 rounded-full"
                             />
                           ))}
                        </div>
                        <p className="text-purple-400 font-bold animate-pulse">Analyzing Kanji & Condition Map...</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <p className="text-gray-500 text-[10px] font-bold uppercase mb-2">Recently Translated</p>
                      <div className="space-y-2">
                        {['Prado 2022', 'Vezel 2021', 'Aqua 2020'].map((item, i) => (
                          <div key={i} className="flex items-center justify-between text-xs">
                            <span className="text-white">{item}</span>
                            <span className="text-emerald-400 font-bold uppercase tracking-wider text-[8px]">Grade 4.5/A</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <p className="text-gray-500 text-[10px] font-bold uppercase mb-2">AI Capabilities</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 size={12} className="text-purple-400" />
                          <span className="text-gray-300">Exterior Scratch Mapping</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 size={12} className="text-purple-400" />
                          <span className="text-gray-300">Engine Health Sentiment</span>
                        </div>
                      </div>
                    </div>
                  </div>
               </div>
            </motion.div>
          )}

        </div>
      </main>

      {/* Background Decorative Overlay */}
      <div className="pointer-events-none fixed inset-0 z-30 opacity-[0.03] grayscale bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    </div>
  );
}
