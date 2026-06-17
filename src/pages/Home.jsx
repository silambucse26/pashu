import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  BadgeCheck, Activity, Calendar, Droplet, 
  Database, LineChart, ShieldCheck, Trophy, Store, 
  ClipboardEdit, Stethoscope, TrendingUp, Wallet,
  User, Users, ShoppingCart, Quote, Star, ArrowRight, Heart,
  CheckCircle, HelpCircle
} from 'lucide-react';
import { Button } from '../components/ui/Button';

const CountUp = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      
      const ease = 1 - Math.pow(1 - percentage, 4);
      setCount(Math.floor(ease * end));
      
      if (percentage < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

export const Home = () => {
  const navigate = useNavigate();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="bg-background overflow-hidden font-sans">
      
      {/* 1. Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-32 lg:pb-40 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background/50 z-0"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none z-0"></div>
        
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeIn} className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent/10 text-accent-dark font-semibold text-sm mb-6 border border-accent/20 backdrop-blur-sm shadow-sm">
                <span className="mr-2">🇮🇳</span> Bharat ka Pashu, Digital Bharat ka Vishwas
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-gray-900 leading-[1.1] mb-6 tracking-tight">
                India's Digital Twin Platform for <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-light">High-Performing</span> Indigenous Pashu
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl font-light">
                Register, verify, track and improve your valuable milch animals and breeding bulls with digital twin profiles, Chimertech IoT products and veterinary validation.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Link to="/register-animal">
                  <Button variant="primary" className="py-4 px-8 rounded-full text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1 w-full sm:w-auto">
                    Register Animal
                  </Button>
                </Link>
                <Link to="/registry">
                  <Button variant="outline" className="py-4 px-8 rounded-full text-lg bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-1 w-full sm:w-auto">
                    Explore Verified Animals
                  </Button>
                </Link>
                <Link to="/vets">
                  <Button variant="ghost" className="py-4 px-6 rounded-full text-lg text-primary font-semibold flex items-center hover:bg-primary/5 transition-all w-full sm:w-auto">
                    Join as Vet <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[600px] w-full hidden lg:block"
            >
              {/* Abstract Blobs */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-accent/10 rounded-full blur-3xl"></div>
              
              {/* Main Image */}
              <div className="absolute inset-0 flex justify-center items-center z-10">
                <div className="w-[450px] h-[550px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white relative bg-gray-100">
                  <img src="/cattle.png" alt="Premium Cattle" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Floating Cards / Dashboards */}
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 -left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 z-20 flex items-center gap-4"
              >
                <div className="bg-green-100 p-2.5 rounded-xl text-green-600"><BadgeCheck className="w-6 h-6" /></div>
                <div>
                  <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-wider">Status</p>
                  <p className="text-sm font-bold text-gray-900">Verified Animal</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-32 -right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 z-20 flex items-center gap-4"
              >
                <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600"><Droplet className="w-6 h-6" /></div>
                <div>
                  <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-wider">Milk Yield Today</p>
                  <p className="text-base font-bold text-gray-900">18.6 L</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-16 left-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 z-20"
              >
                <div className="flex items-center gap-3 mb-1">
                  <Activity className="text-primary w-5 h-5" />
                  <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-wider">Health Score</p>
                </div>
                <p className="text-xl font-bold text-gray-900">92<span className="text-sm text-gray-500">/100</span></p>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-48 -right-4 bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-white/50 z-20"
              >
                <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-0.5">Pregnancy</p>
                <p className="text-sm font-bold text-green-600 flex items-center"><Heart className="w-3.5 h-3.5 mr-1 fill-current" /> Confirmed</p>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute top-8 right-24 bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-white/50 z-20 flex items-center gap-3"
              >
                <div className="bg-accent/10 p-2 rounded-lg text-accent-dark"><Calendar className="w-4 h-4" /></div>
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Last Health Check</p>
                  <p className="text-xs font-bold text-gray-900">12 May 2025</p>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Feature Strip */}
      <section className="relative z-30 -mt-16 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { icon: Database, title: "Digital Twin Profile", desc: "Unique ID, lineage, pedigree, photos, documents & more in one trusted profile." },
            { icon: LineChart, title: "Milk Performance Tracking", desc: "Track daily yield, fat, SNF and trends with smart dashboards." },
            { icon: ShieldCheck, title: "Health Verification", desc: "Vet validated health records, vaccination, tests and treatments for complete trust." },
            { icon: Trophy, title: "Gamified Rewards", desc: "Earn points, badges and rank. Unlock benefits and recognition." },
            { icon: Store, title: "Verified Marketplace", desc: "Buy and sell verified animals and semen from trusted breeders and farms." }
          ].map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-lg shadow-gray-200/50 border border-white/60 flex flex-col items-start transition-all"
            >
              <div className="bg-primary/10 p-3 rounded-xl mb-4 text-primary">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 text-[15px] mb-2 leading-tight">{feature.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="py-24 bg-background">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 text-lg">Four simple steps to transform your farm management and increase profitability.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary/10 via-primary/30 to-primary/10 z-0"></div>
            
            {[
              { step: 1, title: "Register", desc: "Add animal details, photos and documents.", icon: ClipboardEdit },
              { step: 2, title: "Vet Verify", desc: "Veterinary officer verifies and validates the profile.", icon: Stethoscope },
              { step: 3, title: "Track & Improve", desc: "Track performance, health and get smart recommendations.", icon: TrendingUp },
              { step: 4, title: "Earn & Grow", desc: "Earn rewards, improve rank and grow your herd value.", icon: Trophy }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full bg-white shadow-xl border-4 border-background flex items-center justify-center mb-6 relative group hover:border-primary/20 transition-all">
                  <div className="absolute inset-2 bg-primary/5 rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm shadow-md">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm max-w-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Chimertech IoT Integration */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Chimertech IoT Integration
              </h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                MetaPashu seamlessly integrates with Chimertech’s advanced IoT products for accurate, real-time and lab-quality insights.
              </p>
              
              <div className="space-y-6">
                <div className="bg-background rounded-2xl p-6 border border-gray-100 flex gap-6 items-start hover:shadow-lg transition-shadow group">
                  <div className="w-16 h-16 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Activity className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Quadmastest</h3>
                    <p className="text-gray-600 leading-relaxed">On-farm milk analysis and mastitis screening for SCC, udder health and milk quality insights.</p>
                  </div>
                </div>
                
                <div className="bg-background rounded-2xl p-6 border border-gray-100 flex gap-6 items-start hover:shadow-lg transition-shadow group">
                  <div className="w-16 h-16 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Database className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">NIRAMM</h3>
                    <p className="text-gray-600 leading-relaxed">Real-time milk intelligence for fat, SNF, protein, lactose and cattle health indicators.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[500px] bg-gray-100 rounded-3xl overflow-hidden border border-gray-200"
            >
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" alt="Dashboard showing IoT Data" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-primary/20 flex flex-col justify-end p-10">
                <h3 className="text-white text-2xl font-bold mb-2">Data-Driven Dairy</h3>
                <p className="text-white/80">Connect devices directly to your digital twin profile.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Who Uses MetaPashu & Impact Stats */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Who Uses MetaPashu</h2>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: User, label: "Farmers" },
                  { icon: Stethoscope, label: "Vets" },
                  { icon: Users, label: "FPOs / Cooperatives" },
                  { icon: ShoppingCart, label: "Buyers / Breeders" }
                ].map((user, idx) => (
                  <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center gap-4 hover:bg-white/20 transition-colors">
                    <div className="bg-white/20 p-3 rounded-lg"><user.icon className="w-6 h-6" /></div>
                    <span className="font-semibold text-lg">{user.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8 content-center">
              <div>
                <p className="text-5xl font-extrabold text-accent mb-2"><CountUp end={1.2} suffix="L+" decimals={1} /></p>
                <p className="text-white/80 font-medium">Animals Registered</p>
              </div>
              <div>
                <p className="text-5xl font-extrabold text-accent mb-2"><CountUp end={18500} suffix="+" /></p>
                <p className="text-white/80 font-medium">Verified by Vets</p>
              </div>
              <div>
                <p className="text-5xl font-extrabold text-accent mb-2"><CountUp end={4.8} suffix="Cr L" decimals={1} /></p>
                <p className="text-white/80 font-medium">Milk Yield Tracked Annually</p>
              </div>
              <div>
                <p className="text-5xl font-extrabold text-accent mb-2"><CountUp end={85} suffix="Cr+" /></p>
                <p className="text-white/80 font-medium">Farmer Value Generated (₹)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-24 bg-background">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted by the Dairy Community</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: "Rameshbhai", 
                role: "Gir Breeder, Junagadh", 
                text: "MetaPashu has changed the way we manage our animals. Milk yield has improved and buyers now trust our animals more.",
                avatar: "https://images.unsplash.com/photo-1595844730298-b960ff86cf50?auto=format&fit=crop&w=150&q=80"
              },
              { 
                name: "Dr. Kavita Sharma", 
                role: "Veterinary Officer", 
                text: "As a vet, the platform makes verification easy and transparent. Farmers are happier and more connected.",
                avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80"
              },
              { 
                name: "Suresh Patil", 
                role: "FPO President, Kolhapur", 
                text: "Our FPO uses MetaPashu to track all member herds. It helps us plan better and get premium prices.",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative hover:shadow-lg transition-shadow"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
                <div className="flex items-center gap-1 text-accent mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-700 text-lg mb-8 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom CTA */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-16">
        <div className="bg-primary rounded-[3rem] p-12 lg:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-accent opacity-10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Build trust. Track performance.<br/><span className="text-accent">Earn rewards. Grow together.</span>
            </h2>
            <Link to="/register-animal">
              <Button variant="secondary" className="px-10 py-5 rounded-full text-xl font-bold shadow-xl mt-4 hover:scale-105 transition-transform bg-accent text-white border-none hover:bg-accent-light">
                Register Your Animal Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
