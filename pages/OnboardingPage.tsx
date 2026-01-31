
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronRight, ArrowLeft, User, 
  Activity, MapPin, Check, 
  Thermometer, Wind, Zap, Navigation,
  Search, X, Plus, AlertCircle
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

interface OnboardingPageProps {
  onComplete: () => void;
}

const commonSuggestions = [
  'Asthma', 'Hypertension', 'Heart Disease', 'Arthritis', 'Anxiety', 
  'Depression', 'PCOS', 'Cholesterol', 'Migraine', 'Obesity',
  'Celiac Disease', 'Anemia', 'Eczema', 'Sleep Apnea', 'Insomnia'
];

const OnboardingPage: React.FC<OnboardingPageProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    conditions: [] as string[],
    city: '',
    state: ''
  });
  const navigate = useNavigate();

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const toggleCondition = (cond: string) => {
    setFormData(prev => {
      if (cond === 'None') {
        return { ...prev, conditions: ['None'] };
      }
      
      const filtered = prev.conditions.filter(c => c !== 'None');
      if (filtered.includes(cond)) {
        const newConditions = filtered.filter(c => c !== cond);
        return { ...prev, conditions: newConditions.length === 0 ? [] : newConditions };
      } else {
        return { ...prev, conditions: [...filtered, cond] };
      }
    });
    setSearchTerm('');
    setShowSuggestions(false);
  };

  const removeCondition = (cond: string) => {
    setFormData(prev => ({
      ...prev,
      conditions: prev.conditions.filter(c => c !== cond)
    }));
  };

  const filteredSuggestions = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return commonSuggestions.filter(s => 
      s.toLowerCase().includes(searchTerm.toLowerCase()) && 
      !formData.conditions.includes(s)
    );
  }, [searchTerm, formData.conditions]);

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim() && !formData.conditions.includes(searchTerm.trim())) {
      toggleCondition(searchTerm.trim());
    }
  };

  const handleSubmit = () => {
    localStorage.setItem('myaqi_user_name', formData.name);
    localStorage.setItem('myaqi_user_age', formData.age);
    localStorage.setItem('myaqi_user_gender', formData.gender);
    localStorage.setItem('myaqi_user_city', formData.city || 'Your Location');
    localStorage.setItem('myaqi_user_conditions', JSON.stringify(formData.conditions));
    onComplete();
    navigate('/dashboard');
  };

  const isStep1Valid = formData.name && formData.age && formData.gender;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-8">
           <button onClick={step > 1 ? handleBack : () => navigate('/')} className="p-2 glass rounded-full hover:bg-white/10 transition-colors">
              <ArrowLeft size={20} />
           </button>
           <div className="flex-1 px-8">
              <div className="h-2.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                 <div 
                   className="h-full bg-primary-600 transition-all duration-700 ease-out"
                   style={{ width: `${(step / 2) * 100}%` }}
                 ></div>
              </div>
           </div>
           <span className="font-bold text-slate-500 text-sm uppercase tracking-wider">Step {step}/2</span>
        </div>

        {step === 1 && (
          <div className="animate-in slide-in-from-right duration-500">
            <h2 className="text-4xl font-bold font-display mb-3 tracking-tight">Basic Details</h2>
            <p className="text-slate-500 mb-10 text-lg">Let's start with the basics to personalize your MyAQI journey.</p>
            
            <GlassCard className="space-y-8 neumorph border-white/40 !p-10">
               <div className="space-y-4">
                  <label className="block text-sm font-black text-slate-500 uppercase tracking-widest">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={22} />
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full pl-14 pr-4 py-5 bg-slate-100 dark:bg-slate-800/50 rounded-2xl outline-none focus:ring-4 focus:ring-primary-500/20 transition-all text-lg font-medium" 
                      placeholder="Enter your full name" 
                    />
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="block text-sm font-black text-slate-500 uppercase tracking-widest">Age</label>
                    <input 
                      type="number" 
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                      className="w-full px-6 py-5 bg-slate-100 dark:bg-slate-800/50 rounded-2xl outline-none focus:ring-4 focus:ring-primary-500/20 transition-all text-lg font-medium" 
                      placeholder="Years" 
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-sm font-black text-slate-500 uppercase tracking-widest">Gender</label>
                    <div className="flex gap-2">
                       {['Male', 'Female', 'Other'].map(g => (
                         <button 
                           key={g}
                           onClick={() => setFormData({...formData, gender: g})}
                           className={`flex-1 py-5 rounded-2xl font-bold transition-all ${formData.gender === g ? 'bg-primary-600 text-white shadow-xl shadow-primary-500/30' : 'bg-slate-100 dark:bg-slate-800/50 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800'}`}
                         >
                           {g}
                         </button>
                       ))}
                    </div>
                  </div>
               </div>

               <button 
                 onClick={handleNext}
                 disabled={!isStep1Valid}
                 className="w-full py-5 bg-primary-600 text-white rounded-3xl font-black text-xl hover:bg-primary-700 transition-all shadow-2xl shadow-primary-600/40 disabled:opacity-50 mt-4"
               >
                 Continue <ChevronRight className="inline-block ml-2" size={24} />
               </button>
            </GlassCard>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in slide-in-from-right duration-500">
            <h2 className="text-4xl font-bold font-display mb-3 tracking-tight">Health & Location</h2>
            <p className="text-slate-500 mb-10 text-lg">Help us tailor your MyAQI dashboard with localized environmental alerts.</p>
            
            <GlassCard className="space-y-10 neumorph border-white/40 !p-10">
               <div>
                  <label className="block text-sm font-black text-slate-500 uppercase tracking-widest mb-6">Environmental Sensitivities</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { name: 'Asthma', icon: Wind },
                      { name: 'Pollen Allergy', icon: Thermometer },
                      { name: 'Heart Condition', icon: Activity },
                      { name: 'None', icon: Check }
                    ].map(item => (
                      <button 
                        key={item.name}
                        onClick={() => toggleCondition(item.name)}
                        className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${formData.conditions.includes(item.name) ? 'border-primary-600 bg-primary-600/10 text-primary-600 shadow-xl' : 'border-slate-100 dark:border-slate-800 text-slate-400 hover:border-primary-300'}`}
                      >
                        <item.icon size={28} />
                        <span className="font-bold text-sm">{item.name}</span>
                      </button>
                    ))}
                  </div>
               </div>

               <div className="space-y-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <label className="block text-sm font-black text-slate-500 uppercase tracking-widest">Your City</label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="text" 
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      placeholder="Enter your city name" 
                      className="w-full pl-12 pr-4 py-4 bg-slate-100 dark:bg-slate-800/50 rounded-2xl outline-none focus:ring-4 focus:ring-primary-500/20 transition-all font-medium" 
                    />
                  </div>
               </div>

               <button 
                 onClick={handleSubmit}
                 disabled={!formData.city}
                 className="w-full py-5 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-3xl font-black text-xl shadow-2xl shadow-primary-600/40"
               >
                 Complete Setup
               </button>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingPage;
