import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MapPin, Droplet, Activity, Heart, User, Bookmark } from 'lucide-react';

export const AnimalCard = ({ animal }) => {
  const [isSaved, setIsSaved] = useState(false);
  const navigate = useNavigate();

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={() => navigate(`/registry/animal/${animal.id}`)}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative h-48 bg-gray-100 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=400&q=80" 
            alt={animal.breed} 
            className="w-full h-full object-cover"
          />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-sm">
            {animal.breed}
          </span>
          <span className="bg-white/90 backdrop-blur text-gray-800 text-xs font-semibold px-2 py-1 rounded-md shadow-sm border border-gray-100">
            {animal.performanceTag}
          </span>
        </div>
        
        <div className="absolute top-3 right-3">
          <motion.button 
            whileTap={{ scale: 0.8 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsSaved(!isSaved);
            }}
            className="p-2 bg-white/90 backdrop-blur rounded-full shadow-sm hover:text-accent transition-colors"
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-accent text-accent' : 'text-gray-500'}`} />
          </motion.button>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">{animal.id}</h3>
            <div className="flex items-center text-sm text-gray-500 mb-1">
              <User className="w-3.5 h-3.5 mr-1" /> {animal.owner}
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <MapPin className="w-3.5 h-3.5 mr-1" /> {animal.location}
            </div>
          </div>
          {animal.vetVerified && (
            <div className="flex flex-col items-center bg-green-50 px-2 py-1.5 rounded-lg border border-green-100">
              <ShieldCheck className="w-5 h-5 text-green-600 mb-0.5" />
              <span className="text-[10px] font-bold text-green-700 uppercase tracking-tight">Verified</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <div className="flex items-center text-xs text-gray-500 mb-1">
              <Droplet className="w-3.5 h-3.5 mr-1 text-blue-500" /> Yield
            </div>
            <p className="font-semibold text-gray-900 text-sm">{animal.milkYield}</p>
          </div>
          <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <div className="flex items-center text-xs text-gray-500 mb-1">
              <Activity className="w-3.5 h-3.5 mr-1 text-primary" /> Score
            </div>
            <p className="font-semibold text-gray-900 text-sm">{animal.score}/100</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm">
          <div className="flex items-center text-gray-600">
            <Heart className="w-4 h-4 mr-1.5 text-red-400" />
            <span className="text-xs font-medium">{animal.fertility}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Activity className="w-4 h-4 mr-1.5 text-blue-400" />
            <span className="text-xs font-medium">{animal.udderHealth}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
