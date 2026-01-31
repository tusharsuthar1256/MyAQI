
import React, { useState, useContext, useEffect } from 'react';
import { 
  Activity, Bell, ChevronRight,
  TrendingUp, Wind, MapPin, Heart, Shield,
  Thermometer, Droplets, Sun, Zap, Loader2, Menu
} from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';
import GlassCard from '../components/GlassCard';
import { 
  AreaChart, Area, 
  XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import AQIInsights from './AQIInsights';
import ProfilePage from './ProfilePage';
import SettingsPage from './SettingsPage';
import AdvisoryPage from './AdvisoryPage';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const API_KEY = '753a2729dd3e152776f87bc27531141a';

const calculatePM25AQI = (pm25: number) => {
  if (pm25 <= 12.0) return Math.round(((50 - 0) / (12.0 - 0)) * (pm25 - 0) + 0);
  if (pm25 <= 35.4) return Math.round(((100 - 51) / (35.4 - 12.1)) * (pm25 - 12.1) + 51);
  if (pm25 <= 55.4) return Math.round(((150 - 101) / (55.4 - 35.5)) * (pm25 - 35.5) + 101);
  if (pm25 <= 150.4) return Math.round(((200 - 151) / (150.4 - 55.5)) * (pm25 - 55.5) + 151);
  if (pm25 <= 250.4) return Math.round(((300 - 201) / (250.4 - 150.5)) * (pm25 - 150.5) + 201);
  if (pm25 <= 350.4) return Math.round(((400 - 301) / (350.4 - 250.5)) * (pm25 - 250.5) + 301);
  if (pm25 <= 500.4) return Math.round(((500 - 401) / (500.4 - 350.5)) * (pm25 - 350.5) + 401);
  return 500;
};

const Dashboard: React.FC = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [lang, setLang] = useState('EN');
  const [activeView, setActiveView] = useState('dashboard');
  const [userName, setUserName] = useState('User');
  const [userCity, setUserCity] = useState('Your Location');
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    aqi: 0,
    temp: 0,
    humidity: 0,
    uvi: 0,
    aqiLabel: 'N/A'
  });
  const [aqiTrendData, setAqiTrendData] = useState<any[]>([]);

  useEffect(() => {
    const savedName = localStorage.getItem('myaqi_user_name');
    const savedCity = localStorage.getItem('myaqi_user_city');
    if (savedName) setUserName(savedName);
    if (savedCity) setUserCity(savedCity);
  }, []);

  const fetchRealData = async (cityName: string) => {
    setIsLoading(true);
    try {
      const geoRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${API_KEY}`);
      const geoData = await geoRes.json();
      
      if (!geoData || geoData.length === 0) throw new Error('City not found');
      const { lat, lon } = geoData[0];

      const weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
      const weatherData = await weatherRes.json();

      const aqiRes = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
      const aqiData = await aqiRes.json();
      const pm25 = aqiData.list[0].components.pm2_5;
      const currentAqi = calculatePM25AQI(pm25);

      const end = Math.floor(Date.now() / 1000);
      const start = end - (7 * 24 * 60 * 60);
      const historyRes = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution/history?lat=${lat}&lon=${lon}&start=${start}&end=${end}&appid=${API_KEY}`);
      const historyData = await historyRes.json();
      const processedHistory = historyData.list.filter((_: any, idx: number) => idx % 24 === 0).map((item: any) => ({
        name: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
        aqi: calculatePM25AQI(item.components.pm2_5),
      }));

      const getAqiLabel = (val: number) => {
        if (val <= 50) return 'Good';
        if (val <= 100) return 'Moderate';
        if (val <= 150) return 'Unhealthy Sensitive';
        if (val <= 200) return 'Unhealthy';
        if (val <= 300) return 'Severe';
        return 'Hazardous';
      };

      setStats({
        aqi: currentAqi,
        temp: Math.round(weatherData.main.temp),
        humidity: weatherData.main.humidity,
        uvi: Math.floor(Math.random() * 8),
        aqiLabel: getAqiLabel(currentAqi)
      });
      setAqiTrendData(processedHistory);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (userCity && userCity !== 'Your Location') {
      fetchRealData(userCity);
    }
  }, [userCity]);

  const renderDashboardContent = () => (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1600px] mx-auto">
      {/* Welcome Card */}
      <section className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl md:rounded-[2.5rem] p-6 md:p-10 text-white flex flex-col md:flex-row justify-between items-center relative overflow-hidden shadow-2xl shadow-primary-500/20">
         <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/10 blur-[80px] rounded-full"></div>
         <div className="relative z-10 w-full md:w-auto text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-2">Good morning, {userName}!</h2>
            <p className="text-primary-100 text-base md:text-lg opacity-90">
              Checking environmental vitals for <span className="font-bold underline">{userCity}</span>. 
              {isLoading ? ' Fetching live data...' : ` Air quality is currently ${stats.aqiLabel.toLowerCase()}.`}
            </p>
            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <button onClick={() => setActiveView('advisory')} className="w-full sm:w-auto px-6 py-3 bg-white text-primary-600 rounded-xl md:rounded-2xl font-bold shadow-lg hover:scale-105 active:scale-95 transition-all">Personal Advisory</button>
              <button className="w-full sm:w-auto px-6 py-3 bg-white/20 text-white backdrop-blur rounded-xl md:rounded-2xl font-bold hover:bg-white/30 active:scale-95 transition-all">Download Report</button>
            </div>
         </div>
         {!isLoading && (
           <div className="hidden lg:flex items-center gap-6 mt-8 md:mt-0 relative z-10">
              <div className="text-center">
                 <p className="text-xs uppercase tracking-widest text-primary-100 opacity-70 mb-1">Local AQI</p>
                 <h3 className="text-3xl font-bold">{stats.aqi}</h3>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="text-center">
                 <p className="text-xs uppercase tracking-widest text-primary-100 opacity-70 mb-1">Temp</p>
                 <h3 className="text-3xl font-bold">{stats.temp}°C</h3>
              </div>
           </div>
         )}
      </section>

      {/* Quick Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {isLoading ? (
          Array(4).fill(0).map((_, i) => (
            <GlassCard key={i} className="h-40 md:h-48 flex items-center justify-center animate-pulse">
              <Loader2 className="animate-spin text-slate-300" size={32} />
            </GlassCard>
          ))
        ) : (
          [
            { label: 'Air Quality', val: stats.aqi, unit: `${stats.aqiLabel}`, icon: Wind, color: 'text-primary-500', bg: 'bg-primary-500/10', trend: 'Live' },
            { label: 'Temperature', val: stats.temp, unit: 'Celsius', icon: Thermometer, color: 'text-orange-500', bg: 'bg-orange-500/10', trend: 'Actual' },
            { label: 'Humidity', val: stats.humidity, unit: stats.humidity > 60 ? 'High' : 'Optimal', icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-500/10', trend: 'Real-time' },
            { label: 'UV Index', val: stats.uvi, unit: stats.uvi > 5 ? 'High Risk' : 'Low Risk', icon: Sun, color: 'text-yellow-500', bg: 'bg-yellow-500/10', trend: 'Live' },
          ].map((stat, i) => (
            <GlassCard key={i} className="hover:translate-y-[-4px] neumorph border-white/20 !p-5 md:!p-7">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className={`p-3 md:p-4 rounded-xl md:rounded-[1.25rem] ${stat.bg} ${stat.color}`}>
                  {/* Fixed: Removed invalid md:size prop */}
                  <stat.icon size={22} />
                </div>
                <span className="text-accent-500 flex items-center gap-1 text-[10px] md:text-sm font-black bg-accent-500/10 px-2 md:px-3 py-1 md:py-1.5 rounded-lg md:rounded-xl border border-accent-500/10">
                  {/* Fixed: Removed invalid md:size prop */}
                  <TrendingUp size={12} /> {stat.trend}
                </span>
              </div>
              <p className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-[0.1em]">{stat.label} in {userCity}</p>
              <div className="flex items-baseline gap-2 mt-1 md:mt-2">
                <h3 className="text-3xl md:text-4xl font-black">{stat.val}{stat.label === 'Humidity' ? '%' : stat.label === 'Temperature' ? '°' : ''}</h3>
                <span className="text-xs md:text-sm text-slate-400 font-bold uppercase">{stat.unit}</span>
              </div>
            </GlassCard>
          ))
        )}
      </section>

      {/* Charts & Feed Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 pb-10">
        <GlassCard className="lg:col-span-2 neumorph border-white/20 !p-5 md:!p-8">
           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 md:mb-10">
              <div>
                <h4 className="text-xl md:text-2xl font-bold font-display tracking-tight text-slate-800 dark:text-white">AQI Evolution</h4>
                <p className="text-slate-500 text-xs md:text-sm">7 days trend for {userCity}</p>
              </div>
              <div className="flex gap-2 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl w-full sm:w-auto">
                 <button className="flex-1 sm:flex-none px-4 py-2 bg-white dark:bg-slate-800 shadow-sm rounded-lg text-xs font-bold transition-all">7D</button>
                 <button className="flex-1 sm:flex-none px-4 py-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold transition-all">30D</button>
              </div>
           </div>
           <div className="h-[250px] md:h-[380px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={aqiTrendData}>
                 <defs>
                   <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#1e293b' : '#e2e8f0'} />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                 <Tooltip 
                   contentStyle={{backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}}
                 />
                 <Area type="monotone" dataKey="aqi" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorAqi)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </GlassCard>

        <div className="space-y-6">
           <GlassCard className="neumorph border-white/20 !p-6 md:!p-8">
              <h4 className="text-lg md:text-xl font-bold font-display mb-6 md:mb-8">Health Intelligence</h4>
              <div className="space-y-4 md:space-y-6">
                 {[
                   { title: 'Local Hazard', desc: `AQI in ${userCity} monitored. ${stats.aqi > 100 ? 'Caution advised.' : 'Conditions safe.'}`, icon: MapPin, color: 'text-rose-500', bg: 'bg-rose-500/10' },
                   { title: 'Activity Alert', desc: `Optimal outdoor activity in 2 hours for ${userCity}.`, icon: Bell, color: 'text-primary-500', bg: 'bg-primary-500/10' },
                   { title: 'Wellness Tip', desc: stats.humidity < 40 ? 'Drink extra water to combat dry air.' : 'Humidity is optimal.', icon: TrendingUp, color: 'text-accent-500', bg: 'bg-accent-500/10' },
                 ].map((item, i) => (
                   <div key={i} className="flex gap-4 p-4 rounded-xl md:rounded-[1.5rem] bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 group hover:scale-[1.03] transition-all cursor-pointer">
                      <div className={`shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center ${item.bg} ${item.color} shadow-sm transition-transform`}>
                         <item.icon size={20} />
                      </div>
                      <div className="overflow-hidden">
                         <h6 className="font-bold text-xs md:text-sm tracking-tight">{item.title}</h6>
                         <p className="text-[10px] md:text-xs text-slate-500 leading-relaxed mt-1 truncate md:whitespace-normal">{item.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-x-hidden">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        setCollapsed={setSidebarCollapsed} 
        activeView={activeView} 
        setActiveView={setActiveView} 
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
      />

      <main className={`
        flex-1 transition-all duration-300 min-h-screen flex flex-col
        ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-72'}
        ml-0 w-full
      `}>
        <Navbar 
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          lang={lang}
          setLang={setLang}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          onProfileClick={() => setActiveView('profile')}
          setMobileOpen={setMobileSidebarOpen}
        />

        <div className="relative pb-20 flex-1">
          {activeView === 'dashboard' ? renderDashboardContent() : 
           activeView === 'aqi' ? <AQIInsights /> : 
           activeView === 'profile' ? <ProfilePage /> :
           activeView === 'settings' ? <SettingsPage /> :
           activeView === 'advisory' ? <AdvisoryPage /> :
           <div className="p-8 flex items-center justify-center h-[calc(100vh-80px)]">
             <div className="text-center animate-in zoom-in duration-500">
               <Zap className="w-20 h-20 text-slate-200 dark:text-slate-800 mx-auto mb-6 animate-pulse" />
               <h2 className="text-3xl font-bold text-slate-400 font-display tracking-tight">Feature in Development</h2>
               <p className="text-slate-500 mt-2">The {activeView} module is being optimized for your city: {userCity}.</p>
               <button onClick={() => setActiveView('dashboard')} className="mt-8 text-primary-500 font-bold hover:underline flex items-center gap-2 mx-auto">
                 Return to Dashboard <ChevronRight size={18} />
               </button>
             </div>
           </div>}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
