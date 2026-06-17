import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, Activity, Dna, MapPin, User, Bookmark, 
  TrendingUp, Info, Phone, FileText, Filter, Search, ChevronDown, Award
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

const mockBulls = [
  { id: 'MB-101', name: 'Surya Pratap', rank: 1, breed: 'Gir', age: '4.5 Years', owner: 'Prakash Dairy Farms', location: 'Rajkot, Gujarat', score: 92.4, fertility: 94, progeny: 'Top 1% (Avg +400L/lactation)', lineage: 'Sire: Nandish (MB-45), Dam: G-102', verified: true, screened: true, genomic: true },
  { id: 'MB-204', name: 'Mahaveer 108', rank: 2, breed: 'Sahiwal', age: '5.2 Years', owner: 'Haryana Genetics Center', location: 'Karnal, Haryana', score: 89.1, fertility: 91, progeny: 'Top 5% (Avg +350L/lactation)', lineage: 'Sire: Veer (MB-12), Dam: S-88', verified: true, screened: true, genomic: true },
  { id: 'MB-305', name: 'Nandishwar', rank: 3, breed: 'Tharparkar', age: '3.8 Years', owner: 'Desert Breeds Co-op', location: 'Jodhpur, Rajasthan', score: 87.6, fertility: 88, progeny: 'Top 10%', lineage: 'Sire: T-King, Dam: T-44', verified: true, screened: true, genomic: false },
  { id: 'MB-412', name: 'Rajveer', rank: 4, breed: 'Red Sindhi', age: '4.1 Years', owner: 'Singh Breeding Services', location: 'Jaipur, Rajasthan', score: 86.2, fertility: 85, progeny: 'Top 15%', lineage: 'Sire: RS-Prime, Dam: RS-12', verified: true, screened: false, genomic: false },
];

export const BullIndex = () => {
  return (
    <div className="bg-background min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative pt-20 pb-24 bg-gray-900 overflow-hidden">
        {/* Placeholder for rural farm image background */}
        <div className="absolute inset-0 bg-gray-800 opacity-60">
           <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Bull Index</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 font-light">
            Discover high-performing, verified breeding bulls for better genetics and higher productivity.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-gray-700/50 pt-8">
            <div><p className="text-3xl font-bold text-accent"><CountUp end={18500} suffix="+" /></p><p className="text-sm text-gray-400 uppercase tracking-wider">Verified Bulls</p></div>
            <div><p className="text-3xl font-bold text-accent"><CountUp end={4800} suffix="+" /></p><p className="text-sm text-gray-400 uppercase tracking-wider">High Index Bulls</p></div>
            <div><p className="text-3xl font-bold text-accent"><CountUp end={25} suffix="+" /></p><p className="text-sm text-gray-400 uppercase tracking-wider">Breeds Covered</p></div>
            <div><p className="text-3xl font-bold text-accent"><CountUp end={585} /></p><p className="text-sm text-gray-400 uppercase tracking-wider">Districts</p></div>
          </div>
        </div>
      </section>

      {/* 2. Filter Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="text" placeholder="Search by bull name, ID or owner..." className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent" />
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              {['Breed', 'Age', 'District', 'Verification Level'].map((filter) => (
                <button key={filter} className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-100 flex items-center transition-colors">
                  {filter} <ChevronDown className="w-4 h-4 ml-2 text-gray-400" />
                </button>
              ))}
              <button className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-100 flex items-center transition-colors">
                <Filter className="w-4 h-4 mr-2" /> More Filters
              </button>
              <Button variant="primary" className="py-2.5 px-6 ml-auto md:ml-2 shadow-md">Search Bulls</Button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Bull Cards */}
          <div className="flex-1 min-w-0 space-y-6">
            <div className="flex justify-between items-end mb-2">
              <h2 className="text-2xl font-bold text-gray-900">Top Bulls</h2>
              <span className="text-sm text-gray-500">Showing {mockBulls.length} results</span>
            </div>

            {mockBulls.map((bull, idx) => (
              <motion.div 
                key={bull.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:border-primary/50 transition-colors"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Bull Image & Badges */}
                  <div className="relative w-full md:w-64 h-64 md:h-auto bg-gray-100 flex-shrink-0 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-200">
                    <span className="text-gray-400">[ Bull Image ]</span>
                    
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.2 + (idx * 0.1) }}
                      className="absolute top-4 left-4 bg-accent text-white font-bold px-3 py-1 rounded-lg shadow-md flex items-center"
                    >
                      <Award className="w-4 h-4 mr-1" /> Rank #{bull.rank}
                    </motion.div>

                    {bull.verified && (
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-2.5 py-1 rounded-md shadow-sm border border-gray-100 flex items-center">
                        <ShieldCheck className="w-4 h-4 text-green-600 mr-1.5" />
                        <span className="text-xs font-bold text-gray-800">Verified</span>
                      </div>
                    )}
                  </div>

                  {/* Bull Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                            {bull.name} <span className="text-sm font-medium text-gray-500 ml-3">({bull.id})</span>
                          </h3>
                          <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                            <span className="flex items-center"><Dna className="w-4 h-4 mr-1.5 text-primary" /> {bull.breed}</span>
                            <span className="flex items-center"><User className="w-4 h-4 mr-1.5 text-gray-400" /> {bull.owner}</span>
                            <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5 text-gray-400" /> {bull.location}</span>
                            <span className="text-gray-400">• Age: {bull.age}</span>
                          </div>
                        </div>
                        <button className="p-2 text-gray-400 hover:text-accent hover:bg-accent/10 rounded-full transition-colors">
                          <Bookmark className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex gap-2 mt-4">
                        {bull.screened && <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs px-2 py-1 rounded">Disease Screened</span>}
                        {bull.genomic && <span className="bg-purple-50 text-purple-700 border border-purple-200 text-xs px-2 py-1 rounded">Genomic Profiled</span>}
                      </div>

                      <div className="grid grid-cols-3 gap-4 mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold mb-1 flex items-center">Index Score <Info className="w-3 h-3 ml-1" /></p>
                          <p className="text-2xl font-bold text-primary"><CountUp end={bull.score} decimals={1} /></p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Fertility Score</p>
                          <p className="text-lg font-bold text-gray-900">{bull.fertility}/100</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Progeny Perform</p>
                          <p className="text-sm font-bold text-green-600 flex items-center"><TrendingUp className="w-4 h-4 mr-1" /> {bull.progeny}</p>
                        </div>
                      </div>

                      <div className="mt-4 text-sm text-gray-600">
                        <span className="font-semibold text-gray-900">Lineage: </span> {bull.lineage}
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-100 flex flex-wrap gap-3">
                      <Button variant="primary" className="flex items-center"><Phone className="w-4 h-4 mr-2" /> Contact Owner</Button>
                      <Button variant="outline" className="flex items-center"><FileText className="w-4 h-4 mr-2" /> Request Details</Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="text-center pt-8">
               <Button variant="outline" className="px-8 py-3 rounded-full">Load More Bulls</Button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-full lg:w-80 flex-shrink-0 space-y-6">
            
            {/* Top Ranked Bulls */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm sticky top-44">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center border-b border-gray-100 pb-3">
                <Award className="w-5 h-5 mr-2 text-accent" /> Top Ranked Bulls
              </h3>
              <ul className="space-y-4">
                {[
                  { name: 'Surya Pratap', score: 92.4 },
                  { name: 'Mahaveer 108', score: 89.1 },
                  { name: 'Nandishwar', score: 87.6 },
                  { name: 'Rajveer', score: 86.2 },
                  { name: 'Veer Gaurav', score: 85.4 },
                ].map((topBull, idx) => (
                  <li key={idx} className="flex justify-between items-center group cursor-pointer p-2 hover:bg-gray-50 rounded-lg -mx-2 transition-colors">
                    <div className="flex items-center">
                      <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold mr-3 ${idx < 3 ? 'bg-accent/20 text-accent-light' : 'bg-gray-100 text-gray-500'}`}>
                        {idx + 1}
                      </span>
                      <span className="font-medium text-gray-800 group-hover:text-primary transition-colors">{topBull.name}</span>
                    </div>
                    <span className="font-bold text-gray-900">{topBull.score}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How it's calculated */}
            <div className="bg-primary/5 rounded-2xl border border-primary/20 p-6 shadow-sm sticky top-[420px]">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Info className="w-5 h-5 mr-2 text-primary" /> Index Calculation
              </h3>
              <p className="text-sm text-gray-600 mb-5">The MetaPashu Bull Index is a comprehensive score based on verified data points:</p>
              
              <div className="space-y-3">
                {[
                  { label: 'Progeny Performance', weight: '40%', color: 'bg-green-500' },
                  { label: 'Fertility & Repro', weight: '25%', color: 'bg-blue-500' },
                  { label: 'Health & Disease', weight: '20%', color: 'bg-accent' },
                  { label: 'Genetic Merit', weight: '15%', color: 'bg-purple-500' },
                ].map((calc, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{calc.label}</span>
                      <span className="font-bold text-gray-900">{calc.weight}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${calc.color}`} style={{ width: calc.weight }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 4. Bottom CTA */}
      <section className="py-16">
         <CTABanner 
            title="Better genetics. Stronger herds. Higher productivity."
            description="Choose bulls with confidence. Choose MetaPashu Bull Index."
            buttonText="Search High Index Bulls"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
         />
      </section>

    </div>
  );
};
