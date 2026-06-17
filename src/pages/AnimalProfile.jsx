import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, CheckCircle, ShieldCheck, Activity, MapPin, Calendar, 
  Droplets, Heart, FileText, QrCode, TrendingUp, Download, Sparkles,
  ChevronRight, Copy, Check, User
} from 'lucide-react';
import { Button } from '../components/ui/Button';

export const AnimalProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('Overview');
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const tabs = ['Overview', 'Milk & Health', 'Reproduction', 'Records', 'Genetics & Lineage', 'IoT & Labs', 'Documents'];

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.05 } }
  };

  return (
    <div className="bg-[#FAFAF7] min-h-screen pb-20 font-sans text-gray-900">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 right-8 z-50 bg-green-600 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 font-semibold"
          >
            <CheckCircle className="w-5 h-5" /> Report Downloaded Successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* 1. Top Hero Section */}
        <div className="mb-6">
          <Link to="/registry" className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Animal Directory
          </Link>
          
          <div className="relative rounded-[2rem] overflow-hidden shadow-sm border border-gray-200 bg-gradient-to-br from-[#0B5D2A] to-[#063F22] min-h-[380px] flex flex-col md:flex-row">
            
            {/* Background Texture */}
            <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
              <img 
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80" 
                alt="Farm Texture" 
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Prominent Cattle Image */}
            <div className="absolute bottom-0 left-1/3 transform -translate-x-1/4 w-[600px] h-auto z-10 hidden lg:block pointer-events-none">
              <img 
                src="https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80" 
                alt="Gauri Cow" 
                className="w-full h-full object-contain drop-shadow-2xl brightness-110 contrast-125"
                style={{ maskImage: 'linear-gradient(to top, transparent 0%, black 15%)', WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 15%)' }}
              />
            </div>

            {/* Left Content */}
            <div className="relative z-20 p-8 md:p-12 md:w-[45%] flex flex-col justify-end min-h-[300px]">
              <div className="flex gap-3 mb-4">
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">Healthy</span>
                <span className="bg-white/90 backdrop-blur text-[#0B5D2A] px-3 py-1 rounded-full text-xs font-bold flex items-center shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Vet Verified
                </span>
              </div>
              <h1 className="text-5xl font-bold text-white mb-2 flex items-center gap-3">
                Gauri <span className="text-2xl text-pink-400">♀</span>
              </h1>
              <h2 className="text-2xl font-semibold text-white/90 mb-3">Gir Cow</h2>
              <p className="text-white/80 max-w-sm text-sm leading-relaxed">
                A hardy indigenous breed known for high milk yield, heat tolerance and disease resistance.
              </p>
            </div>

            {/* Right Side Identity Card */}
            <div className="relative z-20 p-6 md:p-8 md:w-[55%] flex justify-end items-center">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#063F22]/90 backdrop-blur-xl border border-white/10 p-6 rounded-3xl w-full max-w-md shadow-2xl text-white"
              >
                <div className="flex justify-between items-start mb-6 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs text-white/60 mb-1 uppercase tracking-wider font-semibold">MetaPashu ID</p>
                    <div className="flex items-center gap-2">
                      <p className="text-lg font-bold tracking-widest">MP-DT-GIR-12345</p>
                      <button onClick={handleCopy} className="text-white/60 hover:text-white transition">
                        {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="bg-white p-1 rounded-lg">
                    {/* QR Code Placeholder */}
                    <div className="w-12 h-12 bg-black/5 rounded-[4px] flex items-center justify-center">
                      <QrCode className="w-8 h-8 text-black" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm mb-6">
                  <div>
                    <p className="text-white/60 text-xs mb-0.5">Owner</p>
                    <p className="font-medium flex items-center"><User className="w-3.5 h-3.5 mr-1.5 opacity-70" /> Rameshbhai Patel</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs mb-0.5">Location</p>
                    <p className="font-medium flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 opacity-70" /> Anand, Gujarat</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs mb-0.5">Registry Date</p>
                    <p className="font-medium">12 May 2022</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs mb-0.5">Last Updated</p>
                    <p className="font-medium">12 May 2025</p>
                  </div>
                </div>

                <div className="bg-black/20 rounded-xl p-3 flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <div className="bg-green-500 rounded-full p-1.5"><ShieldCheck className="w-4 h-4 text-white" /></div>
                    <span className="font-bold text-sm">Vet Validated</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-white/60 uppercase">Trust Score</p>
                      <p className="font-bold text-xl text-green-400">92<span className="text-xs text-white/50">/100</span></p>
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-white/60 uppercase">MetaPashu Score</p>
                      <p className="font-bold text-xl text-accent">88<span className="text-xs text-white/50">/100</span></p>
                    </div>
                  </div>
                </div>

              </motion.div>
            </div>
          </div>
        </div>

        {/* 2. Metric Strip */}
        <motion.div variants={stagger} initial="hidden" animate="visible" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
          {[
            { label: "Milk Yield Today", value: "18.6 L", icon: Droplets, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Peak Yield", value: "2,850 L", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
            { label: "Lactation No", value: "3", icon: Activity, color: "text-[#0B5D2A]", bg: "bg-green-50" },
            { label: "Days in Milk", value: "142 Days", icon: Calendar, color: "text-[#0B5D2A]", bg: "bg-green-50" },
            { label: "Calving Date", value: "20 Dec 2024", icon: CheckCircle, color: "text-purple-600", bg: "bg-purple-50" },
            { label: "Next Heat", value: "28 May 2025", icon: Heart, color: "text-rose-500", bg: "bg-rose-50" },
            { label: "Reproductive Status", value: "Open", icon: ShieldCheck, color: "text-orange-500", bg: "bg-orange-50" }
          ].map((metric, i) => (
            <motion.div 
              variants={fadeIn}
              whileHover={{ y: -4, scale: 1.02 }}
              key={i} 
              className="bg-white rounded-2xl p-4 shadow-sm border border-[#E5E7E0] flex flex-col items-center text-center transition-all cursor-pointer"
            >
              <div className={`${metric.bg} p-2 rounded-full mb-3`}>
                <metric.icon size={18} className={`${metric.color}`} />
              </div>
              <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mb-1">{metric.label}</p>
              <div className="w-4 h-px bg-gray-200 mb-2"></div>
              <p className="font-extrabold text-gray-900 text-lg">{metric.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* 3. Tab Navigation */}
        <div className="mb-6 border-b border-gray-200">
          <div className="flex overflow-x-auto hide-scrollbar gap-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap pb-4 text-sm font-bold transition-all relative ${
                  activeTab === tab 
                    ? 'text-[#0B5D2A]' 
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0B5D2A] rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="mb-20">
          <AnimatePresence mode="wait">
            
            {/* 4. Overview Dashboard Grid */}
            {activeTab === 'Overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                {/* Left Column */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Milk Performance */}
                  <div className="bg-white p-6 rounded-3xl border border-[#E5E7E0] shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-gray-900">Milk Performance</h3>
                      <button className="text-xs font-semibold text-[#0B5D2A]">View Details</button>
                    </div>
                    <div className="flex justify-between mb-6">
                      <div>
                        <p className="text-[11px] text-gray-500 font-semibold uppercase">Average (Last 7 Days)</p>
                        <p className="text-2xl font-bold text-gray-900">18.6 <span className="text-sm font-normal text-gray-500">L/day</span></p>
                        <p className="text-xs text-green-600 font-bold mt-1">+6.2% vs last week</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] text-gray-500 font-semibold uppercase">30-day yield</p>
                        <p className="text-xl font-bold text-gray-900">2,850 L</p>
                      </div>
                    </div>
                    {/* Mock Line Chart */}
                    <div className="h-24 w-full relative flex items-end">
                      <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                        <path d="M0,30 C20,35 40,15 60,20 C80,25 100,5 100,5 L100,40 L0,40 Z" fill="#0B5D2A" opacity="0.1" />
                        <path d="M0,30 C20,35 40,15 60,20 C80,25 100,5 100,5" fill="none" stroke="#0B5D2A" strokeWidth="2" />
                        <circle cx="100" cy="5" r="2" fill="#0B5D2A" />
                      </svg>
                    </div>
                  </div>

                  {/* Udder Health */}
                  <div className="bg-white p-6 rounded-3xl border border-[#E5E7E0] shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-gray-900">Udder Health / Mastitis Status</h3>
                      <button className="text-xs font-semibold text-[#0B5D2A]">View Details</button>
                    </div>
                    <div className="flex justify-between items-center h-full pb-6">
                      <div>
                        <p className="text-lg font-bold text-[#0B5D2A]">Healthy Udder</p>
                        <p className="text-sm text-gray-500 mb-4">No signs of mastitis</p>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span>
                          <span className="text-xs font-bold text-green-600">Excellent</span>
                        </div>
                      </div>
                      {/* Semi Circle Gauge */}
                      <div className="relative w-24 h-24 flex items-center justify-center">
                         <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                          <path className="text-gray-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="50, 100" />
                          <path className="text-[#0B5D2A]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="47, 100" />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-xl font-bold text-gray-900">94</span>
                          <span className="text-[9px] text-gray-500 uppercase">Score</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Fertility Timeline */}
                  <div className="bg-white p-6 rounded-3xl border border-[#E5E7E0] shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-gray-900">Fertility Timeline</h3>
                      <button className="text-xs font-semibold text-[#0B5D2A]">View Details</button>
                    </div>
                    <div className="flex justify-between mb-4">
                       <div>
                         <p className="text-[10px] text-gray-500 uppercase font-bold">Fertility Index</p>
                         <p className="text-xl font-bold text-gray-900">88<span className="text-sm font-normal text-gray-500">/100</span></p>
                       </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Last Heat</span>
                        <span className="font-bold text-gray-900">29 Apr 2025</span>
                      </div>
                      <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                        <span className="text-gray-500">AI Date</span>
                        <span className="font-bold text-green-600">Accepted</span>
                      </div>
                      <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Conception Status</span>
                        <span className="font-bold text-gray-900">Open</span>
                      </div>
                      <div className="flex justify-between text-sm bg-orange-50 p-2 rounded-lg border border-orange-100">
                        <span className="text-orange-800 font-medium">Best Insemination Window</span>
                        <span className="font-bold text-orange-900">24–30 May 2025</span>
                      </div>
                    </div>
                  </div>

                  {/* Feed Pattern */}
                  <div className="bg-white p-6 rounded-3xl border border-[#E5E7E0] shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-gray-900">Feed Pattern</h3>
                    </div>
                    <div className="flex gap-6 items-center">
                      <div className="w-24 h-24 rounded-full border-[8px] border-[#0B5D2A] border-t-orange-400 border-r-blue-400 flex items-center justify-center relative">
                        <div className="text-center">
                          <p className="font-bold text-lg leading-none">36.4</p>
                          <p className="text-[9px] text-gray-500 uppercase">kg/day</p>
                        </div>
                      </div>
                      <div className="space-y-2 flex-grow">
                        <div className="flex justify-between text-xs"><span className="flex items-center"><span className="w-2 h-2 bg-[#0B5D2A] rounded-full mr-2"></span>Green Fodder</span><span className="font-bold">16.0 kg</span></div>
                        <div className="flex justify-between text-xs"><span className="flex items-center"><span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>Dry Fodder</span><span className="font-bold">8.5 kg</span></div>
                        <div className="flex justify-between text-xs"><span className="flex items-center"><span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>Concentrate</span><span className="font-bold">6.5 kg</span></div>
                        <div className="flex justify-between text-xs"><span className="flex items-center"><span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>By-products</span><span className="font-bold">3.4 kg</span></div>
                        <div className="flex justify-between text-xs"><span className="flex items-center"><span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>Mineral Mix</span><span className="font-bold">2.0 kg</span></div>
                      </div>
                    </div>
                  </div>

                  {/* Calving History */}
                  <div className="bg-white p-6 rounded-3xl border border-[#E5E7E0] shadow-sm md:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-gray-900">Calving History</h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-gray-200 text-xs text-gray-500 uppercase">
                            <th className="pb-3 font-semibold">Date</th>
                            <th className="pb-3 font-semibold">Lactation</th>
                            <th className="pb-3 font-semibold">Gender</th>
                            <th className="pb-3 font-semibold">Weight</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm">
                          <tr className="border-b border-gray-100">
                            <td className="py-3 font-medium">20 Dec 2024</td>
                            <td className="py-3">3rd</td>
                            <td className="py-3">Female</td>
                            <td className="py-3 font-medium">28 kg</td>
                          </tr>
                          <tr className="border-b border-gray-100">
                            <td className="py-3 font-medium">18 Nov 2023</td>
                            <td className="py-3">2nd</td>
                            <td className="py-3">Male</td>
                            <td className="py-3 font-medium">30 kg</td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium">15 Oct 2022</td>
                            <td className="py-3">1st</td>
                            <td className="py-3">Female</td>
                            <td className="py-3 font-medium">26 kg</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-4 bg-gray-50 rounded-lg p-3 text-sm flex items-center text-gray-700">
                      <Calendar className="w-4 h-4 mr-2 text-gray-400" /> Avg. Calving Interval: <strong className="ml-1 text-gray-900">13.1 Months</strong>
                    </div>
                  </div>

                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  
                  {/* Disease & Treatment History */}
                  <div className="bg-white p-6 rounded-3xl border border-[#E5E7E0] shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-gray-900">Disease & Treatment</h3>
                      <button className="text-xs font-semibold text-[#0B5D2A]">View Details</button>
                    </div>
                    <div className="space-y-4 mb-4">
                      <div className="border-l-2 border-[#0B5D2A] pl-3 pb-4 border-b border-gray-100">
                        <p className="text-xs text-gray-500 mb-1">25 Feb 2025 • Dr. Meena V</p>
                        <p className="font-bold text-sm text-gray-900">Deworming</p>
                        <p className="text-sm text-gray-600">Albendazole</p>
                      </div>
                      <div className="border-l-2 border-orange-400 pl-3 pb-4 border-b border-gray-100">
                        <p className="text-xs text-gray-500 mb-1">10 Jan 2025 • Dr. Meena V</p>
                        <p className="font-bold text-sm text-gray-900">Tick Fever</p>
                        <p className="text-sm text-gray-600">Oxytetracycline</p>
                      </div>
                      <div className="border-l-2 border-orange-400 pl-3">
                        <p className="text-xs text-gray-500 mb-1">05 Nov 2024 • Dr. Meena V</p>
                        <p className="font-bold text-sm text-gray-900">Foot & Mouth Mild</p>
                        <p className="text-sm text-gray-600">Supportive Care</p>
                      </div>
                    </div>
                    <div className="bg-green-50 text-green-700 text-sm font-bold p-3 rounded-xl flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" /> Status: No active illness
                    </div>
                  </div>

                  {/* Genetic / Bull Lineage */}
                  <div className="bg-white p-6 rounded-3xl border border-[#E5E7E0] shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-gray-900">Genetic & Lineage</h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <span className="text-xs text-gray-500 block mb-1">Sire</span>
                        <span className="font-bold text-[#0B5D2A]">GIR-EMPEROR-4567</span>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <span className="text-xs text-gray-500 block mb-1">Dam</span>
                        <span className="font-bold text-gray-900">GIR-LAXMI-789</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2 pt-2">
                        <span className="text-gray-500">AI / Semen Source</span>
                        <span className="font-bold text-gray-900 text-right">NDRI Station, Karnal</span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 block mb-1 mt-2">Genetic Note</span>
                        <p className="text-gray-800 text-sm italic">Good udder depth, strong feet & legs, high milk persistency</p>
                      </div>
                    </div>
                  </div>

                  {/* Vet Remarks */}
                  <div className="bg-[#FAFAF7] p-6 rounded-3xl border border-[#E5E7E0] shadow-sm relative overflow-hidden">
                    <div className="absolute -right-4 -top-4 opacity-5">
                      <ShieldCheck className="w-32 h-32" />
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#0B5D2A]">
                        <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80" alt="Vet" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 leading-tight">Dr. Meena Vyas</h4>
                        <p className="text-xs text-gray-500">BVSc & AH • 12 May 2025</p>
                      </div>
                      <div className="ml-auto bg-green-100 text-green-700 p-1.5 rounded-full">
                        <Check className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm relative">
                      <p className="text-sm text-gray-700 leading-relaxed italic relative z-10">
                        "Animal is in good health. Udder condition is excellent. Maintain balanced nutrition and regular mineral supplementation."
                      </p>
                      <div className="mt-4 border-t border-gray-100 pt-3 opacity-60">
                         <span className="font-['Brush_Script_MT'] text-2xl text-[#0B5D2A]">M. Vyas</span>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 5. IoT & Labs Tab */}
            {activeTab === 'IoT & Labs' && (
              <motion.div 
                key="iot"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Chimertech IoT & Lab Records</h2>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-xs font-bold flex items-center">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mr-2 animate-pulse"></div> Connected
                      </span>
                      <span className="text-sm text-gray-500">Last synced: 12 May 2025, 07:45 AM</span>
                    </div>
                  </div>
                  <Button variant="outline" className="hidden sm:flex">View All IoT Data</Button>
                </div>

                {/* Quadmastest and NIRAMM Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#E5E7E0] hover:shadow-lg transition-all relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-bl-full -z-10 group-hover:bg-teal-100 transition-colors"></div>
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="font-bold text-xl text-gray-900 mb-1">Quadmastest</h3>
                        <p className="text-sm text-gray-500">Milk Somatic Cell Count / Udder Health</p>
                      </div>
                      <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-semibold">12 May 2025</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6 mb-6">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">SCC</p>
                        <p className="text-2xl font-bold text-gray-900">1.2 <span className="text-sm font-normal text-gray-500">lakh cells/ml</span></p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Mastitis Risk</p>
                        <p className="text-xl font-bold text-teal-600">Low</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Udder Health</p>
                        <p className="text-xl font-bold text-teal-600">Normal</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Status</p>
                        <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-lg text-sm font-bold border border-teal-100 inline-block">Normal</span>
                      </div>
                    </div>
                    
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Quarter Status</p>
                      <div className="flex gap-3">
                        <div className="bg-teal-50 text-teal-700 px-4 py-2 rounded-xl text-sm font-bold flex-1 text-center border border-teal-100">LF: Normal</div>
                        <div className="bg-teal-50 text-teal-700 px-4 py-2 rounded-xl text-sm font-bold flex-1 text-center border border-teal-100">RF: Normal</div>
                        <div className="bg-orange-50 text-orange-700 px-4 py-2 rounded-xl text-sm font-bold flex-1 text-center border border-orange-100">LR: Monitor</div>
                        <div className="bg-teal-50 text-teal-700 px-4 py-2 rounded-xl text-sm font-bold flex-1 text-center border border-teal-100">RR: Normal</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#E5E7E0] hover:shadow-lg transition-all relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 group-hover:bg-blue-100 transition-colors"></div>
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="font-bold text-xl text-gray-900 mb-1">NIRAMM</h3>
                        <p className="text-sm text-gray-500">Milk Composition & Intelligence</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-6">
                      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Fat</p>
                        <p className="text-2xl font-bold text-gray-900">4.32%</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">SNF</p>
                        <p className="text-2xl font-bold text-gray-900">8.76%</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Protein</p>
                        <p className="text-xl font-bold text-gray-900">3.45%</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Lactose</p>
                        <p className="text-xl font-bold text-gray-900">4.72%</p>
                      </div>
                    </div>
                    
                    <div className="border-t border-gray-100 pt-4 flex gap-4">
                       <div className="flex-1">
                          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Milk Quality</p>
                          <span className="text-blue-600 font-bold">Excellent</span>
                       </div>
                       <div className="flex-1 border-l border-gray-100 pl-4">
                          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Health Insight</p>
                          <span className="text-green-600 font-bold">Stable</span>
                       </div>
                    </div>
                  </div>

                </div>

                {/* IoT Sensors Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#E5E7E0] flex flex-col justify-center">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2 font-semibold">IoT Sensor Feed Intake</p>
                      <p className="text-3xl font-bold text-gray-900 mb-1">21.8 <span className="text-sm font-normal text-gray-500">kg/day avg</span></p>
                      <p className="text-sm text-green-600 font-bold">+5.3% vs last week</p>
                   </div>
                   <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#E5E7E0] flex flex-col justify-center">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2 font-semibold">Activity Daily Avg</p>
                      <p className="text-3xl font-bold text-gray-900 mb-1">285 <span className="text-sm font-normal text-gray-500">min</span></p>
                      <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-lg text-xs font-bold border border-teal-100 self-start mt-1">Status: Normal</span>
                   </div>
                   <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#E5E7E0] flex flex-col justify-center">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2 font-semibold">Rumination Daily Avg</p>
                      <p className="text-3xl font-bold text-gray-900 mb-1">512 <span className="text-sm font-normal text-gray-500">min</span></p>
                      <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-lg text-xs font-bold border border-teal-100 self-start mt-1">Status: Normal</span>
                   </div>
                </div>

                {/* 6. AI Recommendation Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-[#0B5D2A] to-[#063F22] rounded-3xl p-8 text-white relative overflow-hidden shadow-xl mt-8"
                >
                  <div className="absolute right-0 top-0 w-64 h-64 bg-accent/20 blur-3xl rounded-full"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                        <Sparkles className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="text-2xl font-bold">MetaPashu AI Recommendation</h3>
                    </div>
                    
                    <p className="text-white/90 text-lg leading-relaxed max-w-4xl mb-8 font-light">
                      “Gauri is performing well. Milk yield is stable, udder health is normal and fertility timeline is on track. Quadmastest shows low mastitis risk. NIRAMM milk composition is excellent. Continue balanced feeding, clean water access, regular mineral supplementation and repeat udder screening after 14 days.”
                    </p>
                    
                    <div className="flex flex-wrap gap-4">
                      <Button variant="secondary" onClick={handleDownload} className="bg-white text-[#0B5D2A] hover:bg-gray-50 shadow-lg px-6 py-3 rounded-full flex items-center font-bold">
                        <Download className="w-5 h-5 mr-2" /> Download Report
                      </Button>
                      <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-6 py-3 rounded-full flex items-center font-bold">
                        <Sparkles className="w-5 h-5 mr-2" /> Ask MetaPashu AI
                      </Button>
                    </div>
                  </div>
                </motion.div>

              </motion.div>
            )}

            {/* Empty State for other tabs */}
            {!['Overview', 'IoT & Labs'].includes(activeTab) && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 flex flex-col items-center justify-center text-gray-400 bg-white rounded-3xl border border-[#E5E7E0] border-dashed">
                <FileText size={48} className="mb-4 opacity-50" />
                <p className="text-xl font-medium text-gray-600 mb-2">{activeTab} Details</p>
                <p className="text-sm">This module is part of the premium subscription.</p>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AnimalProfile;
