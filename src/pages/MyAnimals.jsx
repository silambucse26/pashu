import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const mockAnimals = [
  { name: 'Gauri', id: 'MP-7845612-001', breed: 'Gir Cow', verified: true, lactation: '2nd', yield: '2.8 L', health: 'Good', fertility: 'Not Due', img: 'https://images.unsplash.com/photo-1596733430284-f74372752191?auto=format&fit=crop&w=400&q=80' },
  { name: 'Kali', id: 'MP-7845612-002', breed: 'Murrah Buffalo', verified: true, lactation: '1st', yield: '3.6 L', health: 'Good', fertility: 'Due in 45 days', img: 'https://images.unsplash.com/photo-1628156157124-7e90ee921fb9?auto=format&fit=crop&w=400&q=80' },
  { name: 'Sona', id: 'MP-7845612-003', breed: 'Sahiwal Cow', verified: true, lactation: '3rd', yield: '1.9 L', health: 'Good', fertility: 'Not Due', img: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=400&q=80' },
];

export const MyAnimals = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Animals</h1>
          <p className="text-gray-500 mt-2">Manage and view the digital twin profiles for all your registered cattle.</p>
        </div>
        <button 
          onClick={() => navigate('/register-animal')}
          className="bg-primary hover:bg-[#094721] text-white px-5 py-2.5 rounded-xl font-bold flex items-center transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Animal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockAnimals.map((animal, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -4 }}
            onClick={() => navigate(`/registry/animal/${animal.id}`)}
            className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all bg-white cursor-pointer relative shadow-sm"
          >
            <div className="absolute top-1/2 -right-3 transform -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-gray-400 z-10 hidden md:flex">
              <ChevronRight className="w-4 h-4" />
            </div>

            <div className="relative h-48 bg-gray-100">
              <img src={animal.img} alt={animal.name} className="w-full h-full object-cover" />
              {animal.verified && (
                <div className="absolute bottom-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" /> VERIFIED
                </div>
              )}
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{animal.name}</h3>
                  <p className="text-sm text-gray-500">{animal.breed}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-medium text-gray-500 block">Lactation</span>
                  <span className="text-sm font-bold text-gray-900">{animal.lactation}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-50 mb-3">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase font-semibold">Milk Yield</p>
                  <p className="text-sm font-bold text-gray-900">{animal.yield}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-gray-400 uppercase font-semibold">Health</p>
                  <p className="text-sm font-bold text-green-600 flex items-center justify-center">
                    <ShieldCheck className="w-3 h-3 mr-1" /> {animal.health}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 uppercase font-semibold">Fertility</p>
                  <p className={`text-sm font-bold flex items-center justify-end ${animal.fertility === 'Not Due' ? 'text-green-600' : 'text-orange-500'}`}>
                    {animal.fertility === 'Not Due' ? <ShieldCheck className="w-3 h-3 mr-1" /> : <Clock className="w-3 h-3 mr-1" />}
                    {animal.fertility}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-[10px] text-gray-400 font-mono">ID: {animal.id}</span>
                <button className="text-primary hover:bg-primary/5 p-1 rounded transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
