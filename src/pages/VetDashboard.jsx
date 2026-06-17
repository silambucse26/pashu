import React from 'react';
import { motion } from 'framer-motion';
import { dashboardStats } from '../data/dashboard';
import { vetRequests, healthAlerts } from '../data/vetRequests';
import { 
  ClipboardCheck, 
  AlertTriangle, 
  Activity, 
  ShieldCheck, 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  Clock, 
  User 
} from 'lucide-react';

export const VetDashboard = () => {
  const { vet } = dashboardStats;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Profile Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center"
      >
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full border-4 border-emerald-100 overflow-hidden shadow-lg flex-shrink-0">
            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80" alt="Dr. Kavita Sharma" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{vet.name}</h1>
            <p className="text-gray-600">{vet.title} • {vet.id}</p>
            <div className="flex items-center mt-2 text-sm">
              <span className="flex items-center text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-200">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></div>
                {vet.status}
              </span>
              <span className="ml-3 text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-200 text-xs font-medium">
                Chimertech IoT Partner
              </span>
            </div>
          </div>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition flex items-center">
            <ClipboardCheck size={18} className="mr-2" /> View Appointments
          </button>
        </div>
      </motion.div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Pending Verifications", value: vet.pendingVerifications, icon: ClipboardCheck, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Health Alerts", value: vet.healthAlerts, icon: AlertTriangle, color: "text-orange-600", bg: "bg-orange-50" },
          { label: "Today's Visits", value: vet.todayVisits, icon: Clock, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Animals Under Care", value: vet.animalsUnderCare, icon: ShieldCheck, color: "text-emerald-600", bg: "bg-emerald-50" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-50 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Tasks and Alerts */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Pending Verifications */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <ShieldCheck className="text-emerald-600 mr-2" /> Pending Verifications
              </h2>
              <button className="text-emerald-600 text-sm font-medium hover:text-emerald-700">View All</button>
            </div>
            <div className="divide-y divide-gray-100">
              {vetRequests.map((req, index) => (
                <div key={index} className="p-6 hover:bg-emerald-50/50 transition">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">{req.animalId}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${req.status === 'Pending' ? 'bg-orange-100 text-orange-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {req.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{req.farmerName} • {req.date}</p>
                      <p className="text-sm font-medium text-gray-800">{req.type}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-3 py-1.5 rounded text-sm font-medium transition">
                        Verify Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Herd Health Alerts */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <AlertTriangle className="text-orange-600 mr-2" /> Herd Health Alerts
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {healthAlerts.map((alert, index) => (
                <div key={index} className="p-6 hover:bg-orange-50/50 transition flex justify-between items-center">
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-full ${alert.severity === 'Medium' ? 'bg-orange-100 text-orange-600' : 'bg-yellow-100 text-yellow-600'}`}>
                      <Activity size={20} />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{alert.issue}</h4>
                      <p className="text-sm text-gray-500">Animal ID: {alert.animalId} • {alert.date}</p>
                    </div>
                  </div>
                  <button className="text-emerald-600 hover:text-emerald-700 font-medium text-sm">
                    View Case
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column - Actions & Uploads */}
        <div className="space-y-8">
          
          {/* Test Results Upload */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <UploadCloud className="text-emerald-600 mr-2" /> IoT Test Results Upload
            </h2>
            
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-xl p-4 hover:border-emerald-300 transition group cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-emerald-700 transition">Quadmastest</h3>
                  <div className="bg-blue-100 text-blue-700 p-1.5 rounded-lg">
                    <Activity size={18} />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">Upload somatic cell count and mastitis risk assessment results.</p>
                <button className="w-full bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 border border-gray-200 py-2 rounded-lg text-sm font-medium transition flex items-center justify-center">
                  <UploadCloud size={16} className="mr-2" /> Upload Result
                </button>
              </div>

              <div className="border border-gray-200 rounded-xl p-4 hover:border-emerald-300 transition group cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-emerald-700 transition">NIRAMM</h3>
                  <div className="bg-purple-100 text-purple-700 p-1.5 rounded-lg">
                    <FileText size={18} />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">Upload milk composition (Fat, SNF, Protein) analysis data.</p>
                <button className="w-full bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 border border-gray-200 py-2 rounded-lg text-sm font-medium transition flex items-center justify-center">
                  <UploadCloud size={16} className="mr-2" /> Upload Result
                </button>
              </div>
            </div>

            <button className="w-full mt-6 text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center justify-center">
              View Upload History →
            </button>
          </motion.div>

          {/* Quick Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 p-3 rounded-xl flex items-center transition">
                <CheckCircle2 size={18} className="mr-3" /> Mark Follow-up Required
              </button>
              <button className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 p-3 rounded-xl flex items-center transition">
                <FileText size={18} className="mr-3" /> Add Case Notes
              </button>
              <button className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 p-3 rounded-xl flex items-center transition">
                <User size={18} className="mr-3" /> Contact Farmer
              </button>
            </div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

export default VetDashboard;
