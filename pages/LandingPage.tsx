
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, Shield, MapPin, 
  ArrowRight, CheckCircle2, Star, 
  Activity, Zap, Globe, Smartphone, 
  ShieldCheck, LayoutDashboard, Menu, X,
  Wind
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

const LandingPage: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Background Animated Gradient */}
      <div className="fixed inset-0 -z-10 bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-500/10 blur-[120px] rounded-full animate-float"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-accent-500/10 blur-[100px] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-primary-600 to-accent-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
              <Zap className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight font-display">MyAQI</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#features" className="hover:text-primary-500 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary-500 transition-colors">How it works</a>
            <a href="#testimonials" className="hover:text-primary-500 transition-colors">Trust</a>
            <Link to="/auth" className="px-6 py-2.5 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 active:scale-95">
              Get Started
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass absolute top-full left-0 w-full p-6 flex flex-col gap-4 border-t border-white/10 animate-fade-in">
             <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
             <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How it works</a>
             <Link to="/auth" className="w-full py-3 bg-primary-600 text-center text-white rounded-xl">Get Started</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary-500/20 text-primary-600 dark:text-primary-400 font-semibold mb-6 animate-bounce">
              <Zap size={16} />
              <span>Future of Environmental Intelligence</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.1] mb-6 tracking-tight">
              Know Your Air. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500">Live Healthier. Anywhere.</span> <br />
              Personalized.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              MyAQI provides real-time environmental insights tailored to your location and health needs. Breathe easier with local air quality alerts and smart analytics.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/auth" className="group w-full sm:w-auto px-8 py-4 bg-primary-600 text-white rounded-full text-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary-700 transition-all shadow-xl shadow-primary-600/30">
                Get Started Free
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#features" className="w-full sm:w-auto px-8 py-4 glass rounded-full text-lg font-semibold flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-800 hover:bg-white/10 transition-all">
                Explore Features
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i + 50}/100/100`} className="w-10 h-10 rounded-full border-2 border-slate-50 dark:border-slate-950" alt="user" />
                ))}
              </div>
              <p className="text-sm font-medium text-slate-500">Trusted by 10,000+ users worldwide</p>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
             <div className="relative z-10 animate-float">
                <GlassCard className="!p-0 overflow-hidden neumorph border-white/40">
                   <div className="bg-gradient-to-r from-primary-600 to-primary-800 p-6 flex justify-between items-center text-white">
                      <div>
                        <h4 className="font-semibold text-lg">MyAQI Snapshot</h4>
                        <p className="text-primary-100 text-sm">Real-time stats updated</p>
                      </div>
                      {/* Fix: Added Wind to lucide-react imports to fix error on line 108 */}
                      <Wind className="animate-pulse" />
                   </div>
                   <div className="p-6 grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-white/50 dark:bg-black/20">
                         <p className="text-slate-500 text-xs mb-1">Local AQI</p>
                         <h3 className="text-2xl font-bold flex items-center gap-2">42 <span className="text-sm font-normal">US AQI</span></h3>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/50 dark:bg-black/20">
                         <p className="text-slate-500 text-xs mb-1">Temperature</p>
                         <h3 className="text-2xl font-bold flex items-center gap-2">24 <span className="text-sm font-normal">°C</span></h3>
                      </div>
                      <div className="col-span-2 h-32 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-end justify-between p-4 gap-2">
                        {[40, 70, 45, 90, 65, 80, 50, 85].map((h, i) => (
                          <div key={i} className="w-full bg-primary-500/30 rounded-t-md relative group">
                            <div style={{height: `${h}%`}} className="w-full bg-primary-500 rounded-t-md transition-all duration-500 group-hover:bg-accent-500"></div>
                          </div>
                        ))}
                      </div>
                   </div>
                </GlassCard>
             </div>

             {/* Floating Icons */}
             <div className="absolute top-10 -left-8 glass p-4 rounded-2xl shadow-xl animate-float" style={{animationDelay: '1s'}}>
                {/* Fix: Added Wind to lucide-react imports to fix error on line 132 */}
                <Wind className="text-primary-500" />
             </div>
             <div className="absolute bottom-10 -right-8 glass p-4 rounded-2xl shadow-xl animate-float" style={{animationDelay: '1.5s'}}>
                <ShieldCheck className="text-accent-500" />
             </div>
             <div className="absolute -top-10 right-20 glass p-4 rounded-2xl shadow-xl animate-float" style={{animationDelay: '0.5s'}}>
                <MapPin className="text-primary-500" />
             </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-100/50 dark:bg-slate-900/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">Smarter Features for Clearer Air</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-16 max-w-2xl mx-auto">
            Our platform combines cutting-edge satellite data with local sensor telemetry to keep you informed and safe.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              /* Fix: Added Wind to lucide-react imports to fix error on line 154 */
              { title: 'Real-time AQI Tracking', desc: 'Monitor air quality with minute-by-minute updates.', icon: Wind, color: 'text-primary-500' },
              { title: 'Health Advisories', desc: 'Get customized safety tips based on your health profile.', icon: Shield, color: 'text-red-500' },
              { title: 'Global Coverage', desc: 'Access environmental data for thousands of cities globally.', icon: Globe, color: 'text-accent-500' },
              { title: 'Hyper-Local Data', desc: 'Satellite-grade precision for your exact neighborhood.', icon: MapPin, color: 'text-purple-500' },
              { title: 'Secure & Private', desc: 'Your personal data stays strictly on your device.', icon: ShieldCheck, color: 'text-blue-500' },
              { title: 'Interactive Analytics', desc: 'Visualize trends and historical environmental shifts.', icon: LayoutDashboard, color: 'text-orange-500' },
            ].map((feature, i) => (
              <GlassCard key={i} className="text-left group cursor-default border-transparent hover:border-primary-500/20">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-slate-100 dark:bg-slate-800 mb-6 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white`}>
                  <feature.icon className={feature.color + " group-hover:text-white transition-colors"} size={28} />
                </div>
                <h4 className="text-xl font-bold mb-3 font-display">{feature.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 dark:border-slate-800">
         <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
               <div className="flex items-center gap-2 mb-6">
                  <Zap className="text-primary-600 w-8 h-8" />
                  <span className="text-2xl font-bold tracking-tight">MyAQI</span>
               </div>
               <p className="text-slate-500 max-w-sm">Empowering users with actionable environmental intelligence to live healthier, cleaner lives.</p>
            </div>
            <div>
               <h5 className="font-bold mb-6">Product</h5>
               <ul className="space-y-4 text-slate-500">
                  <li><a href="#" className="hover:text-primary-500">Features</a></li>
                  <li><a href="#" className="hover:text-primary-500">Onboarding</a></li>
                  <li><a href="#" className="hover:text-primary-500">Dashboard</a></li>
               </ul>
            </div>
            <div>
               <h5 className="font-bold mb-6">Support</h5>
               <ul className="space-y-4 text-slate-500">
                  <li><a href="#" className="hover:text-primary-500">About</a></li>
                  <li><a href="#" className="hover:text-primary-500">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-primary-500">Terms of Service</a></li>
               </ul>
            </div>
         </div>
         <div className="container mx-auto px-6 mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500">
            <p>© 2024 MyAQI. Environmental Intelligence for Everyone.</p>
         </div>
      </footer>
    </div>
  );
};

export default LandingPage;
