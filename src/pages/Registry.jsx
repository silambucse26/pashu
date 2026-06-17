import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Map, ChevronRight, SlidersHorizontal, ShieldCheck, Activity, LineChart, Award } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { AnimalCard } from '../components/AnimalCard';

const mockFeaturedAnimals = [
  { id: 'GIR-1345', breed: 'Gir', performanceTag: 'Elite Yield', owner: 'Ramesh Patel', location: 'Rajkot, GJ', milkYield: '22.5 L/day', score: 96, fertility: 'Confirmed Pregnant', udderHealth: 'Excellent', vetVerified: true },
  { id: 'SAH-9765', breed: 'Sahiwal', performanceTag: 'High Yield', owner: 'Suresh Kumar', location: 'Karnal, HR', milkYield: '19.2 L/day', score: 92, fertility: 'Open', udderHealth: 'Good', vetVerified: true },
  { id: 'RS-5578', breed: 'Red Sindhi', performanceTag: 'Premium', owner: 'Amit Singh', location: 'Jaipur, RJ', milkYield: '17.8 L/day', score: 89, fertility: 'Inseminated', udderHealth: 'Excellent', vetVerified: true },
  { id: 'THP-3445', breed: 'Tharparkar', performanceTag: 'Heat Tolerant', owner: 'Bhura Ram', location: 'Jodhpur, RJ', milkYield: '15.5 L/day', score: 91, fertility: 'Confirmed Pregnant', udderHealth: 'Good', vetVerified: true },
];

const mockGridAnimals = [
  ...mockFeaturedAnimals,
  { id: 'GIR-1122', breed: 'Gir', performanceTag: 'Good Yield', owner: 'Dinesh B', location: 'Surat, GJ', milkYield: '16.5 L/day', score: 85, fertility: 'Open', udderHealth: 'Good', vetVerified: true },
  { id: 'SAH-8833', breed: 'Sahiwal', performanceTag: 'Standard', owner: 'Vikram S', location: 'Ambala, HR', milkYield: '14.2 L/day', score: 82, fertility: 'Confirmed Pregnant', udderHealth: 'Fair', vetVerified: false },
];

export const Registry = () => {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Header & Stats Bar */}
      <div className="bg-white border-b border-gray-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Verified Animal Registry</h1>
            <p className="text-lg text-gray-600">Discover high-performing, vet-verified indigenous pashu with proven performance and health records.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 py-6 border-t border-gray-100">
            {[
              { label: 'Verified Animals', value: '18,500+' },
              { label: 'Animals Registered', value: '1.2L' },
              { label: 'Milk Yield Tracked', value: '4.8Cr L' },
              { label: 'States Covered', value: '25+' },
              { label: 'Avg MetaPashu Score', value: '92/100' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-2xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex justify-between items-center mb-4">
            <Button variant="outline" onClick={() => setShowMobileFilters(!showMobileFilters)} className="flex items-center">
              <SlidersHorizontal className="w-4 h-4 mr-2" /> Filters
            </Button>
            <span className="text-sm text-gray-500">{mockGridAnimals.length} Results</span>
          </div>

          {/* Left Sidebar: Filters */}
          <AnimatePresence>
            {(showMobileFilters || typeof window !== 'undefined' && window.innerWidth >= 1024) && (
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="w-full lg:w-64 flex-shrink-0 bg-white rounded-2xl border border-gray-200 p-5 h-fit lg:sticky lg:top-24"
              >
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <h3 className="font-bold text-gray-900 flex items-center">
                    <Filter className="w-4 h-4 mr-2" /> Filters
                  </h3>
                  <button className="text-xs text-primary hover:underline">Clear all</button>
                </div>

                <div className="space-y-6">
                  {/* Filter Sections */}
                  {[
                    { title: 'Breed', options: ['Gir', 'Sahiwal', 'Red Sindhi', 'Tharparkar', 'Kankrej'] },
                    { title: 'State', options: ['Gujarat', 'Rajasthan', 'Haryana', 'Punjab'] },
                    { title: 'Type', options: ['Milch Animal', 'Breeding Bull', 'Heifer'] },
                    { title: 'Milk Yield', options: ['> 20 L/day', '15 - 20 L/day', '10 - 15 L/day'] },
                    { title: 'Fertility Status', options: ['Pregnant', 'Open', 'Inseminated'] },
                    { title: 'Verification', options: ['Vet Verified Only', 'MetaPashu Certified'] }
                  ].map((filterGroup, idx) => (
                    <div key={idx}>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">{filterGroup.title}</h4>
                      <div className="space-y-2">
                        {filterGroup.options.map((opt, i) => (
                          <label key={i} className="flex items-center cursor-pointer group">
                            <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary mr-3 w-4 h-4" />
                            <span className="text-sm text-gray-600 group-hover:text-gray-900">{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="primary" className="w-full mt-8">Apply Filters</Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Center Content */}
          <div className="flex-1 min-w-0">
            {/* Search Bar */}
            <div className="relative mb-8">
              <input 
                type="text" 
                placeholder="Search by Animal ID, Breed, Owner, or Location..." 
                className="w-full bg-white border border-gray-200 rounded-full py-4 pl-12 pr-6 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-700"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Button variant="primary" className="absolute right-2 top-2 rounded-full px-6 py-2">Search</Button>
            </div>

            {/* Featured Animals Carousel */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                Featured Elite Animals
              </h2>
              <div className="flex overflow-x-auto pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 gap-6 hide-scrollbar">
                {mockFeaturedAnimals.map((animal, idx) => (
                  <div key={idx} className="w-[300px] flex-shrink-0">
                    <AnimalCard animal={animal} />
                  </div>
                ))}
              </div>
            </div>

            {/* Grid */}
            <div>
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-2xl font-bold text-gray-900">All Verified Animals</h2>
                <div className="text-sm text-gray-500 hidden sm:block">Showing {mockGridAnimals.length} results</div>
              </div>
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                }}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {mockGridAnimals.map((animal, idx) => (
                  <motion.div key={idx} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <AnimalCard animal={animal} />
                  </motion.div>
                ))}
              </motion.div>
              
              <div className="mt-10 text-center">
                <Button variant="outline" className="px-8 py-3 rounded-full">Load More Animals</Button>
              </div>
            </div>
          </div>

          {/* Right Panel: Region Map */}
          <div className="w-full lg:w-72 flex-shrink-0 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-5 sticky top-24 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                <Map className="w-5 h-5 mr-2 text-primary" /> Browse by Region
              </h3>
              
              <div className="aspect-[4/5] bg-gray-50 rounded-xl mb-6 relative overflow-hidden border border-gray-100 flex items-center justify-center">
                <div className="text-gray-400 text-sm font-medium flex flex-col items-center">
                  <Map className="w-10 h-10 mb-2 opacity-50" />
                  [ India Map Placeholder ]
                </div>
                {/* Mock map dots */}
                <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-primary rounded-full animate-ping opacity-75"></div>
                <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-primary rounded-full"></div>
                <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-accent rounded-full"></div>
              </div>

              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Top Active States</h4>
              <ul className="space-y-3">
                {['Gujarat', 'Rajasthan', 'Karnataka', 'Maharashtra', 'Haryana'].map((state, idx) => (
                  <li key={idx} className="flex items-center justify-between group cursor-pointer">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors">{state}</span>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div className="border-t border-gray-200 bg-white mt-12 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: ShieldCheck, text: "Vet Verified" },
              { icon: Activity, text: "Health Assured" },
              { icon: LineChart, text: "Performance Tracked" },
              { icon: Award, text: "Trusted Marketplace" }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center">
                <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mb-3">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-semibold text-gray-800">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx="true">{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};
