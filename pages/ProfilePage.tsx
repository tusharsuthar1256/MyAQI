
import React, { useEffect, useState } from 'react';
import { 
  Mail, Calendar, MapPin, User,
  Edit3, Heart, ShieldCheck, UserCircle, Activity
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

const ProfilePage: React.FC = () => {
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    city: '',
    conditions: [] as string[]
  });

  useEffect(() => {
    const name = localStorage.getItem('myaqi_user_name') || 'User';
    const email = localStorage.getItem('myaqi_user_email') || 'notset@example.com';
    const age = localStorage.getItem('myaqi_user_age') || 'N/A';
    const gender = localStorage.getItem('myaqi_user_gender') || 'N/A';
    const city = localStorage.getItem('myaqi_user_city') || 'Your Location';
    const conditionsRaw = localStorage.getItem('myaqi_user_conditions');
    const conditions = conditionsRaw ? JSON.parse(conditionsRaw) : [];

    setUserData({ name, email, age, gender, city, conditions });
  }, []);

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-5xl mx-auto">
      {/* Header Profile Section */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl md:rounded-[3rem] blur-2xl opacity-20"></div>
        <GlassCard className="relative overflow-hidden !p-6 md:!p-10 border-white/20 neumorph">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className="relative">
              <div className="w-28 h-28 md:w-40 md:h-40 rounded-full border-4 border-primary-500 p-1">
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=0ea5e9&color=fff&size=200`}
                  className="w-full h-full rounded-full object-cover shadow-2xl"
                  alt="profile"
                />
              </div>
              <button className="absolute bottom-1 right-1 p-2 md:p-3 bg-primary-600 text-white rounded-xl md:rounded-2xl shadow-xl hover:scale-110 transition-transform">
                {/* Fixed: Removed invalid md:size prop */}
                <Edit3 size={16} />
              </button>
            </div>
            
            <div className="flex-1 text-center md:text-left space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight">{userData.name}</h2>
              <p className="text-slate-500 text-base md:text-lg flex items-center justify-center md:justify-start gap-2">
                <MapPin size={18} className="text-primary-500" /> {userData.city}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                 <span className="px-4 py-1.5 bg-primary-500/10 text-primary-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-primary-500/20">
                    MyAQI Member
                 </span>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Profile Info Details */}
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          <GlassCard className="neumorph border-white/10 !p-6 md:!p-8">
            <h3 className="text-xl font-bold font-display mb-6 md:mb-8">Personal Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
              {[
                { label: 'Full Name', value: userData.name, icon: User },
                { label: 'Email Address', value: userData.email, icon: Mail },
                { label: 'Age', value: `${userData.age} Years`, icon: Calendar },
                { label: 'Gender', value: userData.gender, icon: UserCircle },
              ].map((info, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-primary-500 transition-colors">
                    <info.icon size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{info.label}</p>
                    <p className="text-base md:text-lg font-semibold text-slate-700 dark:text-slate-200">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Environmental Sensitivities */}
        <div className="space-y-6 md:space-y-8">
          <GlassCard className="neumorph border-white/10 !p-6 md:!p-8 h-full">
            <h3 className="text-xl font-bold font-display mb-6">Sensitivities</h3>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {userData.conditions.length > 0 && !userData.conditions.includes('None') ? (
                userData.conditions.map((cond, i) => (
                  <div key={i} className="flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 bg-rose-500/10 text-rose-600 rounded-xl border border-rose-500/20 font-bold text-xs md:text-sm">
                    <Heart size={14} fill="currentColor" />
                    {cond}
                  </div>
                ))
              ) : (
                <div className="flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 bg-emerald-500/10 text-emerald-600 rounded-xl border border-emerald-500/20 font-bold text-xs md:text-sm">
                   <ShieldCheck size={14} /> None noted
                </div>
              )}
            </div>
            <button className="w-full mt-6 md:mt-8 py-3.5 md:py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 text-slate-400 rounded-xl md:rounded-2xl text-xs md:text-sm font-bold hover:border-primary-500 hover:text-primary-500 transition-all flex items-center justify-center gap-2">
              <Activity size={16} /> Update Preferences
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
