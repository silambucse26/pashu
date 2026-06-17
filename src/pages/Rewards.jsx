import React from 'react';
import { motion } from 'framer-motion';
import { rewards } from '../data/rewards';
import { 
  Trophy, Star, Award, ShieldCheck, Heart, Stethoscope, 
  TrendingUp, Gift, ArrowRight, CheckCircle2 
} from 'lucide-react';

const iconMap = {
  "Milk": Droplets,
  "TrendingUp": TrendingUp,
  "ShieldCheck": ShieldCheck,
  "Heart": Heart,
  "Stethoscope": Stethoscope
};
// I need Droplets icon, importing it above
import { Droplets } from 'lucide-react';

export const Rewards = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">MetaPashu Rewards</h1>
          <p className="text-gray-600">Earn points by keeping your digital twins updated and verified.</p>
        </div>
        <div className="bg-gradient-to-r from-yellow-100 to-amber-100 border border-yellow-200 px-6 py-3 rounded-2xl flex items-center shadow-sm">
          <Trophy size={28} className="text-yellow-600 mr-3" />
          <div>
            <p className="text-sm text-yellow-800 font-medium">Your Balance</p>
            <p className="text-2xl font-bold text-yellow-900">{rewards.points.toLocaleString()} MP</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Tier Status Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:col-span-2 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Award size={160} />
          </div>
          
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="inline-flex bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-sm font-bold flex items-center mb-4 border border-amber-200">
                <Star size={16} className="mr-2 fill-current" /> {rewards.tier}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">You're doing great!</h2>
              <p className="text-gray-600 max-w-md">You've earned {rewards.lifetimePoints.toLocaleString()} MP in your lifetime. Keep updating data to reach Platinum.</p>
            </div>
            
            <div className="mt-8">
              <div className="flex justify-between text-sm font-medium mb-2">
                <span className="text-gray-700">Gold</span>
                <span className="text-emerald-600">{rewards.progressToNext}% to Platinum</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-amber-400 to-amber-500 h-3 rounded-full"
                  style={{ width: `${rewards.progressToNext}%` }}
                ></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* How to Earn */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-emerald-50 rounded-3xl shadow-sm border border-emerald-100 p-8"
        >
          <h3 className="text-xl font-bold text-emerald-900 mb-4 flex items-center">
            <TrendingUp size={20} className="mr-2" /> How to Earn
          </h3>
          <div className="space-y-4">
            {rewards.earnWays.map((way, index) => (
              <div key={index} className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm border border-emerald-50 hover:border-emerald-200 transition cursor-pointer">
                <span className="font-medium text-gray-800">{way.action}</span>
                <span className="text-emerald-700 font-bold bg-emerald-100 px-2 py-1 rounded-lg text-sm">{way.points}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Badges Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-12"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Badges</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {rewards.badges.map((badge, i) => {
            const IconComponent = iconMap[badge.icon] || Award;
            return (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center group hover:border-emerald-200 transition hover:-translate-y-1">
                <div className={`p-4 rounded-full ${badge.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <IconComponent size={32} />
                </div>
                <h4 className="font-bold text-gray-900 text-sm leading-tight">{badge.name}</h4>
              </div>
            );
          })}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Redeem Section */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Gift className="text-emerald-600 mr-2" /> Redeem Rewards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.redeemItems.map((item, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex justify-between items-center hover:border-emerald-300 transition group cursor-pointer">
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{item.name}</h4>
                  <p className="text-sm font-bold text-emerald-600">{item.cost}</p>
                </div>
                <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition">
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Trophy className="text-yellow-500 mr-2" /> Leaderboard
          </h2>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            {rewards.leaderboard.map((user, i) => (
              <div key={i} className="p-4 border-b border-gray-100 last:border-0 flex items-center justify-between hover:bg-gray-50 transition">
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    i === 0 ? 'bg-yellow-100 text-yellow-700' :
                    i === 1 ? 'bg-gray-200 text-gray-700' :
                    i === 2 ? 'bg-amber-200 text-amber-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {user.rank}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{user.name}</h4>
                    {i === 1 && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">You</span>}
                  </div>
                </div>
                <div className="font-bold text-gray-700">{user.points}</div>
              </div>
            ))}
            <div className="p-4 bg-gray-50 text-center border-t border-gray-100">
              <button className="text-emerald-600 font-medium text-sm hover:text-emerald-700">View Full Rankings</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rewards;
