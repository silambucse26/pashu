import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, AlertCircle, Trophy, 
  Plus, Stethoscope, Upload, Clock, Calendar, 
  Award, Gift, Medal, Lightbulb, Sun, MapPin, 
  Activity, Heart, ChevronRight, FileText, ArrowRight, MoreVertical, Droplet, Bell, ChevronDown
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CTABanner } from '../components/CTABanner';

// Custom CountUp hook for numbers
const CountUp = ({ end, duration = 2, suffix = '', decimals = 0 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      
      const ease = 1 - Math.pow(1 - percentage, 4);
      setCount(ease * end);
      
      if (percentage < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{count.toFixed(decimals)}{suffix}</span>;
};

const mockAnimals = [
  { name: 'Gauri', id: 'MP-7845612-001', breed: 'Gir Cow', verified: true, lactation: '2nd', yield: '2.8 L', health: 'Good', fertility: 'Not Due', img: 'https://images.unsplash.com/photo-1596733430284-f74372752191?auto=format&fit=crop&w=400&q=80' },
  { name: 'Kali', id: 'MP-7845612-002', breed: 'Murrah Buffalo', verified: true, lactation: '1st', yield: '3.6 L', health: 'Good', fertility: 'Due in 45 days', img: 'https://images.unsplash.com/photo-1628156157124-7e90ee921fb9?auto=format&fit=crop&w=400&q=80' },
  { name: 'Sona', id: 'MP-7845612-003', breed: 'Sahiwal Cow', verified: true, lactation: '3rd', yield: '1.9 L', health: 'Good', fertility: 'Not Due', img: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=400&q=80' },
];

export const FarmerDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-20 bg-[#f9fafb]">
      {/* 1. Hero Welcome Banner */}
      <div className="relative bg-primary text-white overflow-hidden rounded-3xl max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mx-4 mt-4">
        {/* Farm Background Image Placeholder */}
        <div className="absolute inset-0">
           <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80" alt="Farm Background" className="w-full h-full object-cover opacity-30 mix-blend-overlay" />
        </div>
        
        <div className="relative z-10 py-10 md:py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col gap-2">
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-white/80 text-xl font-medium"
                >
                  Welcome back,
                </motion.p>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl md:text-6xl font-bold tracking-tight"
                >
                  Rameshbhai!
                </motion.h1>
                <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-white/80 text-lg"
              >
                Here’s what’s happening on your farm today.
              </motion.p>
            </div>

            {/* Cattle Image */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="hidden lg:block absolute bottom-0 right-[450px] w-[450px] z-10"
            >
              <img src="/cattle.png" alt="Prized Cattle" className="w-full h-auto drop-shadow-2xl rounded-t-[100px] border-4 border-white/10" style={{ maskImage: 'linear-gradient(to top, black 50%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to top, black 80%, transparent 100%)' }} />
            </motion.div>
            
            <div className="flex items-center gap-6 ml-auto z-20 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-primary-dark/40 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center gap-6"
              >
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 p-2 rounded-full"><MapPin className="w-5 h-5 text-white" /></div>
                  <div>
                    <p className="text-sm text-white/80 leading-tight">Village: Kotharpur</p>
                    <p className="text-sm text-white/80 leading-tight">Taluka: Visavadar, Gujarat</p>
                  </div>
                </div>
                <div className="w-px h-10 bg-white/20"></div>
                <div className="flex items-center gap-3">
                  <Sun className="w-8 h-8 text-yellow-400" />
                  <div>
                    <p className="text-xl font-bold leading-none mb-1">28°C</p>
                    <p className="text-sm text-white/80 leading-none">Sunny</p>
                  </div>
                </div>
              </motion.div>

              <div className="w-32 h-32 rounded-full overflow-hidden shadow-2xl border-4 border-white hidden md:block bg-white">
                <img src="/farmer.png" alt="Farmer Rameshbhai" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        
        {/* 2. Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div className="flex items-start gap-4">
              <div className="bg-green-600 rounded-full p-3 text-white"><ShieldCheck className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Total Animals</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">18</p>
                <p className="text-xs text-gray-500 mt-1">12 Cows • 4 Buffaloes • 2 Bulls</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center">
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded flex items-center"><ArrowRight className="w-3 h-3 mr-1 -rotate-45" /> 2</span>
              <span className="text-xs text-gray-400 ml-2">vs last 7 days</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div className="flex items-start gap-4">
              <div className="bg-green-600 rounded-full p-3 text-white"><ShieldCheck className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Verified Animals</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">16</p>
                <p className="text-xs text-gray-500 mt-1">88.9% of total animals</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center">
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded flex items-center"><ArrowRight className="w-3 h-3 mr-1 -rotate-45" /> 2</span>
              <span className="text-xs text-gray-400 ml-2">vs last 7 days</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div className="flex items-start gap-4">
              <div className="bg-blue-500 rounded-full p-3 text-white">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 2v4M14 2v4M8 6h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/></svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Milk Yield Today</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">18.6 L</p>
                <p className="text-xs text-gray-500 mt-1">Avg. 1.55 L/animal</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center">
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded flex items-center"><ArrowRight className="w-3 h-3 mr-1 -rotate-45" /> 1.8L</span>
              <span className="text-xs text-gray-400 ml-2">vs yesterday</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div className="flex items-start gap-4">
              <div className="bg-orange-500 rounded-full p-3 text-white"><Heart className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Health Alerts</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">2</p>
                <p className="text-xs text-gray-500 mt-1">2 animals need attention</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center">
              <button className="text-orange-500 text-sm font-semibold flex items-center hover:underline">View Alerts <ArrowRight className="w-4 h-4 ml-1" /></button>
            </div>
          </div>

          {/* Card 5 */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div className="flex items-start gap-4">
              <div className="bg-purple-500 rounded-full p-3 text-white"><Trophy className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">MetaPashu Points</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">1,250</p>
                <p className="text-xs text-gray-500 mt-1">Redeem rewards & grow</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center">
              <button onClick={() => navigate('/rewards')} className="text-purple-600 text-sm font-semibold flex items-center hover:underline">View Rewards <ArrowRight className="w-4 h-4 ml-1" /></button>
            </div>
          </div>
        </div>

        {/* 3. Quick Action Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Add New Animal', desc: 'Register new animal', icon: Plus, bg: 'bg-green-600', text: 'text-gray-900', path: '/register-animal' },
            { label: 'Update Milk', desc: "Add today's milk yield", icon: Activity, bg: 'bg-blue-500', text: 'text-gray-900' },
            { label: 'Request Vet Visit', desc: 'Book vet consultation', icon: Stethoscope, bg: 'bg-orange-500', text: 'text-gray-900' },
            { label: 'Upload Health Record', desc: 'Add reports & documents', icon: Upload, bg: 'bg-purple-500', text: 'text-gray-900' },
          ].map((action, idx) => (
            <motion.button 
              key={idx}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => action.path && navigate(action.path)}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 text-left hover:shadow-md transition-all"
            >
              <div className={`${action.bg} w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                <action.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className={`font-bold ${action.text}`}>{action.label}</h3>
                <p className="text-xs text-gray-500">{action.desc}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* 4. Main Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Content (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* My Animals */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">My Animals</h2>
                <button onClick={() => navigate('/registry')} className="text-primary font-semibold text-sm flex items-center hover:underline">View All Animals <ChevronRight className="w-4 h-4 ml-1" /></button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {mockAnimals.map((animal, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -4 }}
                    onClick={() => navigate(`/registry/animal/${animal.id}`)}
                    className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all bg-white cursor-pointer relative"
                  >
                    <div className="absolute top-1/2 -right-3 transform -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-gray-400 z-10 hidden md:flex">
                      <ChevronRight className="w-4 h-4" />
                    </div>

                    <div className="relative h-32 bg-gray-100">
                      <img src={animal.img} alt={animal.name} className="w-full h-full object-cover" />
                      {animal.verified && (
                        <div className="absolute bottom-2 left-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center shadow-sm">
                          <ShieldCheck className="w-3 h-3 mr-1" /> VERIFIED
                        </div>
                      )}
                    </div>
                    
                    <div className="p-3">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-gray-900 text-lg leading-none">{animal.name} <span className="text-[11px] font-normal text-gray-500 ml-1">{animal.breed}</span></h3>
                        <span className="text-[10px] text-gray-500">Lactation: {animal.lactation}</span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-1 mb-3 pt-3 border-t border-gray-100">
                        <div>
                          <p className="text-[10px] text-gray-500">Milk Yield</p>
                          <p className="font-bold text-gray-900 text-sm leading-tight">{animal.yield}</p>
                          <p className="text-[9px] text-gray-400">Today</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500">Health</p>
                          <p className={`font-bold text-sm leading-tight flex items-center ${animal.health === 'Good' ? 'text-green-600' : 'text-orange-500'}`}><Activity className="w-3 h-3 mr-0.5" /> {animal.health}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500">Fertility</p>
                          <p className={`font-bold text-sm leading-tight flex items-center ${animal.fertility === 'Not Due' ? 'text-green-600' : 'text-orange-500'}`}><Heart className="w-3 h-3 mr-0.5" /> {animal.fertility}</p>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center text-[10px] text-gray-500">
                        <span>ID: {animal.id}</span>
                        <MoreVertical className="w-4 h-4" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Leaderboard, Rewards, Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Leaderboard */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-900 text-sm">Leaderboard <span className="font-normal text-gray-500">(This Month)</span></h3>
                  <button className="text-primary text-xs font-semibold hover:underline">View Full Leaderboard</button>
                </div>
                <div className="space-y-3">
                  {[
                    { rank: 1, name: 'Rameshbhai G.', loc: 'Kotharpur, Gujarat', pts: 1250, medal: 'text-yellow-500' },
                    { rank: 2, name: 'Bhupatbhai D.', loc: 'Visavadar, Gujarat', pts: 1080, medal: 'text-gray-400' },
                    { rank: 3, name: 'Jagdishbhai M.', loc: 'Una, Gujarat', pts: 950, medal: 'text-amber-600' }
                  ].map((user, i) => (
                    <div key={i} className={`flex items-center justify-between p-2 rounded-lg ${i===0 ? 'bg-green-50' : ''}`}>
                      <div className="flex items-center gap-3">
                        <Trophy className={`w-4 h-4 ${user.medal}`} />
                        <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden">
                          <img src={`https://i.pravatar.cc/100?img=${i+11}`} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-xs">{user.name}</p>
                          <p className="text-[10px] text-gray-500">{user.loc}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 text-xs">{user.pts}</p>
                        <p className="text-[9px] text-gray-500">Points</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rewards & Level */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-4 flex items-center"><Gift className="w-4 h-4 mr-2 text-purple-500" /> Rewards & Level</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-purple-600 rounded-xl transform rotate-45 flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-2xl transform -rotate-45">4</span>
                  </div>
                  <div>
                    <p className="font-bold text-purple-900 text-sm">Level 4</p>
                    <p className="text-xs text-gray-600">Progressing Farmer</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[62%]"></div>
                  </div>
                  <p className="text-right text-[10px] text-gray-500 mt-1">1,250 / 2,000 XP</p>
                </div>
                <button className="w-full border border-gray-200 rounded-lg p-2 flex justify-between items-center text-xs hover:bg-gray-50">
                  <div className="text-left">
                    <p className="text-gray-500 text-[10px]">Next Reward</p>
                    <p className="font-bold text-gray-900">2,000 XP</p>
                  </div>
                  <div className="flex items-center font-bold text-green-600">
                    ₹ 100 Voucher <ChevronRight className="w-3 h-3 ml-1" />
                  </div>
                </button>
              </div>

              {/* Badges Earned */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-4">Badges Earned</h3>
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {[
                    { label: 'Milk Master', icon: Droplet, color: 'text-green-700', bg: 'bg-green-100' },
                    { label: 'Health Guardian', icon: ShieldCheck, color: 'text-green-700', bg: 'bg-green-100' },
                    { label: 'Record Keeper', icon: FileText, color: 'text-purple-700', bg: 'bg-purple-100' },
                    { label: 'Breeding Pro', icon: Award, color: 'text-orange-700', bg: 'bg-orange-100' }
                  ].map((badge, i) => (
                    <div key={i} className="flex flex-col items-center text-center gap-2">
                      <div className={`w-10 h-10 ${badge.bg} rounded-lg flex items-center justify-center transform rotate-45`}>
                        <badge.icon className={`w-5 h-5 ${badge.color} transform -rotate-45`} />
                      </div>
                      <p className="text-[9px] font-semibold text-gray-600 leading-tight mt-1">{badge.label}</p>
                    </div>
                  ))}
                </div>
                <button className="text-xs font-semibold text-primary hover:underline">View All Badges <ChevronRight className="w-3 h-3 inline" /></button>
              </div>

            </div>
          </div>

          {/* Right Column (1/3 width) */}
          <div className="space-y-6">
            
            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center"><Clock className="w-5 h-5 mr-2 text-gray-500" /> Recent Activity</h2>
                <button className="text-primary text-xs font-semibold">View All</button>
              </div>
              <div className="space-y-5">
                {[
                  { title: 'Milk record updated', desc: 'Gauri • 2.8 L', time: 'Today, 7:30 AM', icon: Droplet, color: 'text-blue-500', bg: 'bg-blue-50' },
                  { title: 'Health record uploaded', desc: 'Kali • Deworming', time: 'Yesterday, 6:15 PM', icon: ShieldCheck, color: 'text-green-500', bg: 'bg-green-50' },
                  { title: 'Vet visit completed', desc: 'Sona • Dr. Patel', time: 'Yesterday, 11:45 AM', icon: Stethoscope, color: 'text-orange-500', bg: 'bg-orange-50' },
                  { title: 'Breeding record added', desc: 'Gauri • AI Service', time: '2 May, 8:20 AM', icon: Activity, color: 'text-purple-500', bg: 'bg-purple-50' },
                ].map((act, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className={`${act.bg} ${act.color} w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <act.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-grow">
                      <p className="font-bold text-sm text-gray-900 leading-none mb-1">{act.title}</p>
                      <p className="text-xs text-gray-500">{act.desc}</p>
                    </div>
                    <div className="text-[10px] text-gray-400 text-right">{act.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Due Tasks */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center"><Calendar className="w-5 h-5 mr-2 text-orange-500" /> Due Tasks & Reminders</h2>
                <button className="text-primary text-xs font-semibold">View All</button>
              </div>
              <div className="space-y-4">
                {[
                  { title: 'Kali - Heat Check', time: 'Due today', priority: 'High', color: 'bg-red-50 text-red-600' },
                  { title: 'Sona - Deworming', time: 'Due in 3 days', priority: 'Medium', color: 'bg-orange-50 text-orange-600' },
                  { title: 'Gauri - Pregnancy Check', time: 'Due in 12 days', priority: 'Low', color: 'bg-yellow-50 text-yellow-600' },
                  { title: 'Milk Recording', time: 'Daily task', priority: 'Today', color: 'bg-green-50 text-green-600' },
                ].map((task, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-sm text-gray-900 mb-0.5">{task.title}</p>
                      <p className="text-[11px] text-gray-500">{task.time}</p>
                    </div>
                    <span className={`${task.color} px-2 py-1 rounded text-[10px] font-bold`}>{task.priority}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Did you know */}
            <div className="bg-green-50 rounded-2xl border border-green-100 p-6 relative overflow-hidden">
              <div className="flex items-center mb-3 text-green-800">
                <Lightbulb className="w-5 h-5 mr-2" />
                <h3 className="font-bold">Did you know?</h3>
              </div>
              <p className="text-sm text-green-900 leading-relaxed max-w-[70%]">
                Regular deworming every 3 months improves milk yield by up to 20%.
              </p>
              <button className="text-green-800 font-bold text-sm mt-4 flex items-center hover:underline">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </button>
              
              <div className="absolute -bottom-4 right-0 w-28 h-28 object-cover">
                 <img src="https://images.unsplash.com/photo-1595844730298-b960ff86cf50?auto=format&fit=crop&w=200&q=80" alt="Farmer" className="w-full h-full object-cover object-top mask-image-gradient-b" style={{ maskImage: 'linear-gradient(to top, transparent, black)' }}/>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-8">
         <CTABanner 
            title="Grow your herd. Grow your prosperity."
            description="Build trust. Track performance. Earn rewards. Grow together."
            buttonText="Explore Marketplace"
            onClick={() => navigate('/registry')}
         />
      </div>

    </div>
  );
};

export default FarmerDashboard;
