
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, User, Users, MapPin, 
  Wind, Activity, Loader2, Sparkles,
  ArrowLeft, CheckCircle2, AlertTriangle, 
  Stethoscope, Info, Leaf, HeartPulse,
  Home, Smartphone, AlertCircle
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
// Added Gemini API import
import { GoogleGenAI } from "@google/genai";

const AdvisoryPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [form, setForm] = useState({
    age: '',
    gender: '',
    peopleType: 'Adult',
    disease: '',
    city: '',
    aqi: '',
    activity: ''
  });

  useEffect(() => {
    // Prefill from localStorage
    const age = localStorage.getItem('myaqi_user_age');
    const gender = localStorage.getItem('myaqi_user_gender');
    const city = localStorage.getItem('myaqi_user_city');
    const conditionsRaw = localStorage.getItem('myaqi_user_conditions');
    const conditions = conditionsRaw ? JSON.parse(conditionsRaw).filter((c: string) => c !== 'None').join(', ') : '';

    setForm(prev => ({
      ...prev,
      age: age || '',
      gender: gender || '',
      city: city || '',
      disease: conditions || '',
      aqi: '230' // Realistic example default
    }));
  }, []);

  // Updated handleSubmit to use real Gemini AI
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a detailed air quality health advisory for:
        User: ${form.age} year old ${form.gender} (${form.peopleType})
        Condition: ${form.disease || 'No pre-existing conditions'}
        Location: ${form.city}
        Observed AQI: ${form.aqi}
        Intended Physical Activity: ${form.activity}`,
        config: {
          systemInstruction: `You are an expert Environmental Health Specialist. 
          Generate a report with clear sections separated by the line '━━━━━━━━━━━━━━━━━━━━━━'. 
          Use exactly these headers: 
          - Profile Summary
          - Air Quality Risk Assessment
          - Activity Guidance
          - Recommended Precautions (include subheadings Outdoor:, Mask:, Indoor:)
          - Special Care (include subheadings Children:, Elderly:, Respiratory/Heart:)
          - Lifestyle Tips
          - Disclaimer
          Ensure the advice is specifically tailored to the user's age and health conditions. Use bold markdown for emphasis.`,
        }
      });

      if (response.text) {
        setResult({
          success: true,
          message: response.text
        });
      } else {
        throw new Error("Empty response from AI");
      }
    } catch (error) {
      console.error("AI Advisory Generation Error:", error);
      // Fallback in case of API failure
      setResult({
        "success": true,
        "message": `🌿 **Air Quality Health Advisory Report** (Offline Mode)\n\n━━━━━━━━━━━━━━━━━━━━━━\n\n🧍 **Profile Summary**\n${form.age}-year-old ${form.gender.toLowerCase()} in ${form.city} experiencing high pollution levels.\n\n━━━━━━━━━━━━━━━━━━━━━━\n\n📊 **Air Quality Risk Assessment**\n• Risk Level: Very Poor\n• Health Impact: An AQI of ${form.aqi} may lead to a flare-up of symptoms for those with chronic lung conditions.\n\n━━━━━━━━━━━━━━━━━━━━━━\n\n🏃 **Activity Guidance**\n• Activity: ${form.activity || 'Outdoor movement'}\n• Recommendation: Postpone outdoor activities. Stay hydrated and monitor symptoms.`
      });
    } finally {
      setLoading(false);
    }
  };

  const renderFormattedAdvisory = (text: string) => {
    const sections = text.split('━━━━━━━━━━━━━━━━━━━━━━');
    return (
      <div className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <button 
            onClick={() => setResult(null)} 
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-slate-500 hover:text-primary-600 transition-colors font-bold text-sm bg-white dark:bg-slate-900 px-5 py-3 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800"
          >
            <ArrowLeft size={18} /> Re-analyze Vitals
          </button>
          <div className="w-full sm:w-auto flex items-center justify-center gap-2 text-primary-600 font-bold bg-primary-50 dark:bg-primary-950/30 px-6 py-3 rounded-2xl text-sm border border-primary-100 dark:border-primary-900/50 shadow-sm">
            <Sparkles size={16} /> Precision AI Analysis
          </div>
        </div>

        {sections.map((section, idx) => {
          const lines = section.trim().split('\n');
          const titleLine = lines.find(l => l.startsWith('**') || l.includes('**'));
          const title = titleLine?.replace(/\*\*/g, '').replace(/[🌿🧍📊🏃🛡️👨‍👩‍👧‍👦🌱⚠️]/g, '').trim();
          
          return (
            <GlassCard key={idx} className="!p-6 md:!p-10 neumorph border-white/20 relative overflow-hidden">
              <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                 <div className="w-12 h-12 md:w-16 md:h-16 bg-primary-600/10 rounded-2xl md:rounded-[1.5rem] flex items-center justify-center text-primary-600 shrink-0 shadow-inner">
                    {idx === 0 && <Leaf size={28} />}
                    {title?.includes('Profile') && <User size={28} />}
                    {title?.includes('Risk') && <AlertCircle size={28} />}
                    {title?.includes('Activity') && <Activity size={28} />}
                    {title?.includes('Precautions') && <ShieldCheck size={28} />}
                    {title?.includes('Special Care') && <Users size={28} />}
                    {title?.includes('Lifestyle') && <HeartPulse size={28} />}
                    {title?.includes('Disclaimer') && <Info size={28} />}
                    {idx > 0 && !title && <Activity size={28} />}
                 </div>
                 <div className="flex-1 space-y-5 md:space-y-6">
                    {title && (
                      <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4">
                        {title}
                      </h3>
                    )}
                    <div className="space-y-4">
                       {lines.filter(l => l !== titleLine).map((line, lIdx) => {
                         if (!line.trim()) return null;
                         
                         // Special handling for subheadings like "Outdoor:", "Mask:", etc.
                         const isSubHeading = /^[A-Za-z]+:$/.test(line.trim());
                         
                         if (isSubHeading) {
                           return (
                             <h4 key={lIdx} className="text-sm font-black text-primary-600 uppercase tracking-[0.2em] pt-4 mb-2 flex items-center gap-2">
                               {line === 'Outdoor:' && <MapPin size={14} />}
                               {/* Fixed: Replaced invalid Mask icon with valid ShieldCheck */}
                               {line === 'Mask:' && <ShieldCheck size={14} />}
                               {line === 'Indoor:' && <Home size={14} />}
                               {line === 'Children:' && <Users size={14} />}
                               {line === 'Elderly:' && <User size={14} />}
                               {line === 'Respiratory/Heart:' && <Activity size={14} />}
                               {line}
                             </h4>
                           );
                         }

                         const cleanLine = line.replace(/^\•\s*/, '').replace(/\*\*/g, '');
                         return (
                           <div key={lIdx} className={`flex items-start gap-3 ${line.startsWith('•') ? 'pl-2' : ''}`}>
                             {line.startsWith('•') && <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0"></span>}
                             <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                               {cleanLine}
                             </p>
                           </div>
                         );
                       })}
                    </div>
                 </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    );
  };

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto pb-32 overflow-x-hidden">
      {!result ? (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-600">
          <div className="mb-8 md:mb-12 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-3 tracking-tight">Environmental Health Advisory</h1>
            <p className="text-slate-500 text-base md:text-xl">Precise biological impact analysis powered by real-time environmental data.</p>
          </div>

          <GlassCard className="neumorph border-white/20 p-6 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8 md:space-y-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                {/* User Context */}
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <User size={14} className="text-primary-500" /> Bio Age
                  </label>
                  <input 
                    type="number" 
                    value={form.age}
                    onChange={e => setForm({...form, age: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary-500/20 transition-all outline-none font-bold text-lg"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Users size={14} className="text-primary-500" /> Gender
                  </label>
                  <select 
                    value={form.gender}
                    onChange={e => setForm({...form, gender: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary-500/20 transition-all outline-none font-bold text-lg appearance-none cursor-pointer"
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Users size={14} className="text-primary-500" /> Profile Category
                  </label>
                  <select 
                    value={form.peopleType}
                    onChange={e => setForm({...form, peopleType: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary-500/20 transition-all outline-none font-bold text-lg appearance-none cursor-pointer"
                  >
                    <option value="Adult">Adult</option>
                    <option value="Child">Child</option>
                    <option value="Elderly">Elderly</option>
                  </select>
                </div>

                {/* Health State */}
                <div className="space-y-3 lg:col-span-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Stethoscope size={14} className="text-primary-500" /> Health Conditions / Diagnosis
                  </label>
                  <input 
                    type="text" 
                    value={form.disease}
                    onChange={e => setForm({...form, disease: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary-500/20 transition-all outline-none font-bold text-lg"
                    placeholder="e.g. Asthma, Lung disease, none"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <MapPin size={14} className="text-primary-500" /> City Location
                  </label>
                  <input 
                    type="text" 
                    value={form.city}
                    onChange={e => setForm({...form, city: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary-500/20 transition-all outline-none font-bold text-lg"
                    required
                  />
                </div>

                {/* Environmental State */}
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Wind size={14} className="text-primary-500" /> Observed AQI
                  </label>
                  <input 
                    type="number" 
                    value={form.aqi}
                    onChange={e => setForm({...form, aqi: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary-500/20 transition-all outline-none font-bold text-lg"
                    required
                  />
                </div>

                <div className="space-y-3 lg:col-span-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Activity size={14} className="text-primary-500" /> Intended Physical Activity
                  </label>
                  <input 
                    type="text" 
                    value={form.activity}
                    onChange={e => setForm({...form, activity: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary-500/20 transition-all outline-none font-bold text-lg"
                    placeholder="e.g. Yoga, Morning Walk, Running"
                    required
                  />
                </div>
              </div>

              <div className="pt-8 md:pt-12">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-[2rem] font-black text-lg md:text-2xl shadow-2xl shadow-primary-600/30 hover:shadow-primary-600/50 hover:scale-[1.01] transition-all flex items-center justify-center gap-4 disabled:opacity-50 active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={24} /> Synthesizing Advisory Data...
                    </>
                  ) : (
                    <>
                      <Sparkles size={24} /> Generate Complete Health Advisory
                    </>
                  )}
                </button>
              </div>
            </form>
          </GlassCard>
        </div>
      ) : (
        renderFormattedAdvisory(result.message)
      )}
    </div>
  );
};

export default AdvisoryPage;
