import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, ChevronRight, Camera, UploadCloud, 
  MapPin, Droplets, Heart, FileText, ArrowLeft, ShieldCheck 
} from 'lucide-react';

export const RegisterAnimal = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    animalType: 'Cow',
    breed: 'Gir',
    name: '',
    age: '',
    gender: 'Female (Milch)',
    ownerName: 'Rameshbhai Patel',
    mobile: '+91 98765 43210',
    state: 'Gujarat',
    district: 'Anand',
    village: '',
    milkYield: '',
    milkingTimes: '2 times',
    lactationNumber: '',
    calvingDate: '',
    pregnancyStatus: 'Open (Not Pregnant)',
    udderHealth: 'Normal / Healthy',
    verificationAgreed: false
  });
  
  const totalSteps = 8;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
    else navigate('/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button onClick={prevStep} className="flex items-center text-gray-600 hover:text-emerald-700 transition">
          <ArrowLeft size={20} className="mr-2" /> 
          {step === 1 ? 'Cancel' : 'Back'}
        </button>
        <div className="text-sm font-medium text-gray-500">
          Step {step} of {totalSteps}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-2 rounded-full mb-8 overflow-hidden">
        <div 
          className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        ></div>
      </div>

      {/* Form Container */}
      <motion.div 
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8"
      >
        
        {step === 1 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Animal Photos</h2>
              <p className="text-gray-600">Please provide clear photos from all 4 sides for the digital twin.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {['Front View', 'Left Side View', 'Right Side View', 'Rear View'].map((view, i) => (
                <div key={i} className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 hover:border-emerald-500 hover:bg-emerald-50 transition cursor-pointer group">
                  <Camera size={32} className="mb-3 text-gray-400 group-hover:text-emerald-600" />
                  <span className="font-medium">{view}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic Details</h2>
              <p className="text-gray-600">Enter the animal's basic identity information.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Animal Type</label>
                <select name="animalType" value={formData.animalType} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500">
                  <option>Cow</option>
                  <option>Buffalo</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Breed</label>
                <select name="breed" value={formData.breed} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500">
                  <option>Gir</option>
                  <option>Sahiwal</option>
                  <option>Red Sindhi</option>
                  <option>Tharparkar</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name / Tag Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g., Gauri" className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age (Years)</label>
                  <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="4" className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500">
                    <option>Female (Milch)</option>
                    <option>Male (Bull)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="text-center mb-8">
              <MapPin className="mx-auto h-12 w-12 text-emerald-600 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Owner & Location</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Owner Name</label>
                <input type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <select name="state" value={formData.state} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500">
                    <option>Gujarat</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                  <select name="district" value={formData.district} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500">
                    <option>Anand</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Village / Town</label>
                <input type="text" name="village" value={formData.village} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500" />
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <div className="text-center mb-8">
              <Droplets className="mx-auto h-12 w-12 text-blue-500 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Milk Data</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Avg Milk Yield (Liters/Day)</label>
                <input type="number" step="0.1" name="milkYield" value={formData.milkYield} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Milking Times per Day</label>
                <select name="milkingTimes" value={formData.milkingTimes} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500">
                  <option>2 times</option>
                  <option>3 times</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Lactation Number</label>
                <input type="number" min="1" name="lactationNumber" value={formData.lactationNumber} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500" />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <div className="text-center mb-8">
              <Heart className="mx-auto h-12 w-12 text-rose-500 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Health & Fertility</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Calving Date</label>
                <input type="date" name="calvingDate" value={formData.calvingDate} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pregnancy Status</label>
                <select name="pregnancyStatus" value={formData.pregnancyStatus} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500">
                  <option>Open (Not Pregnant)</option>
                  <option>Pregnant (Confirmed)</option>
                  <option>Inseminated (Pending Check)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Udder Health Status</label>
                <select name="udderHealth" value={formData.udderHealth} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:ring-emerald-500 focus:border-emerald-500">
                  <option>Normal / Healthy</option>
                  <option>History of Mastitis</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 6 && (
          <div>
            <div className="text-center mb-8">
              <FileText className="mx-auto h-12 w-12 text-gray-500 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Records & Documents</h2>
            </div>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">Owner ID Proof</h4>
                  <p className="text-sm text-gray-500">Aadhar / Voter ID</p>
                </div>
                <button className="bg-emerald-50 text-emerald-700 p-2 rounded-lg"><UploadCloud size={20}/></button>
              </div>
              <div className="border border-gray-200 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">Animal Purchase Bill</h4>
                  <p className="text-sm text-gray-500">Optional</p>
                </div>
                <button className="bg-emerald-50 text-emerald-700 p-2 rounded-lg"><UploadCloud size={20}/></button>
              </div>
              <div className="border border-gray-200 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">Previous Vet Records</h4>
                  <p className="text-sm text-gray-500">Health or vaccination history</p>
                </div>
                <button className="bg-emerald-50 text-emerald-700 p-2 rounded-lg"><UploadCloud size={20}/></button>
              </div>
            </div>
          </div>
        )}

        {step === 7 && (
          <div>
            <div className="text-center mb-8">
              <ShieldCheck className="mx-auto h-12 w-12 text-emerald-600 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Vet Verification</h2>
              <p className="text-gray-600">Select a veterinarian to verify this profile to increase your Trust Score.</p>
            </div>
            <div className="border border-emerald-200 bg-emerald-50 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-200 p-2 rounded-full"><ShieldCheck className="text-emerald-700"/></div>
                  <div>
                    <h4 className="font-bold text-emerald-900">Dr. Kavita Sharma</h4>
                    <p className="text-sm text-emerald-700">Veterinary Surgeon • Anand</p>
                  </div>
                </div>
                <button className="text-emerald-700 font-medium text-sm">Change</button>
              </div>
              <label className="flex items-start gap-3 bg-white p-4 rounded-lg border border-emerald-100 cursor-pointer">
                <input type="checkbox" name="verificationAgreed" checked={formData.verificationAgreed} onChange={handleChange} className="mt-1 w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                <span className="text-sm text-gray-700">
                  I request verification of this animal data and agree to schedule a visit or remote check.
                </span>
              </label>
            </div>
          </div>
        )}

        {step === 8 && (
          <div className="text-center py-8">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="inline-flex bg-green-100 p-4 rounded-full mb-6"
            >
              <CheckCircle size={48} className="text-green-600" />
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
            <p className="text-gray-600 mb-6">Your animal's Digital Twin has been created.</p>
            
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 inline-block mx-auto">
              <p className="text-sm text-gray-500 mb-1">MetaPashu Animal ID</p>
              <p className="text-2xl font-mono font-bold text-emerald-700">MP-GIR-2025-00012345</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setStep(1)}
                className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
              >
                Register Another Animal
              </button>
              <button 
                onClick={() => navigate('/dashboard')}
                className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-emerald-700 transition"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        )}

        {step < 8 && (
          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
            <button 
              onClick={nextStep}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-medium transition flex items-center"
            >
              {step === 7 ? 'Submit Registration' : 'Next Step'} <ChevronRight size={20} className="ml-2" />
            </button>
          </div>
        )}

      </motion.div>
    </div>
  );
};

export default RegisterAnimal;
