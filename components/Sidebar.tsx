
import React from 'react';
import { 
  Zap, Home, User, BarChart2, 
  Settings, LogOut, Wind, ShieldCheck, X 
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  mobileOpen?: boolean;
  setMobileOpen?: (val: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, activeView, setActiveView, mobileOpen, setMobileOpen }) => {
  const menuItems = [
    { id: 'aqi', name: 'AQI Insights', icon: Wind },
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'advisory', name: 'Personal Advisory', icon: ShieldCheck },
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'analytics', name: 'Insights', icon: BarChart2 },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  const handleNav = (id: string) => {
    setActiveView(id);
    if (setMobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileOpen?.(false)}
      />

      <aside className={`
        fixed h-full z-50 transition-all duration-300 glass border-r border-slate-200 dark:border-slate-800
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        ${collapsed ? 'w-20' : 'w-72'}
        md:block
      `}>
        <div className="p-4 md:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-primary-500/20">
              <Zap className="text-white" />
            </div>
            {(!collapsed || mobileOpen) && (
              <span className="text-xl font-bold font-display tracking-tight text-slate-800 dark:text-white">
                MyAQI
              </span>
            )}
          </div>
          <button 
            className="md:hidden p-2 text-slate-500" 
            onClick={() => setMobileOpen?.(false)}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="mt-6 md:mt-10 px-3 md:px-4 space-y-1 md:space-y-2">
          {menuItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`
                w-full flex items-center gap-4 p-3 md:p-4 rounded-xl md:rounded-2xl transition-all group
                ${activeView === item.id 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900'}
              `}
            >
              <item.icon size={22} className={activeView === item.id ? 'scale-110' : 'group-hover:scale-110 transition-transform'} />
              {(!collapsed || mobileOpen) && <span className="font-semibold text-sm md:text-base">{item.name}</span>}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-8 left-0 w-full px-4">
          <button className="w-full flex items-center gap-4 p-4 text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-all group">
            <LogOut size={22} className="group-hover:translate-x-1 transition-transform" />
            {(!collapsed || mobileOpen) && <span className="font-semibold">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
