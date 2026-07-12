import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  SquaresFour, 
  ListChecks, 
  Gear,
  SignOut,
  Folder,
  Wrench
} from '@phosphor-icons/react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { name: 'Reports', href: '/dashboard', icon: SquaresFour },
  { name: 'Requests', href: '/requests', icon: ListChecks },
];

const adminNavItems = [
  { name: 'Request Groups', href: '/admin/request-groups', icon: Folder },
  { name: 'Request Types', href: '/admin/request-types', icon: Wrench },
];

export function AppSidebar() {
  const location = useLocation();
  const pathname = location.pathname;
  const { user, logout } = useAuth();

  const initials = user?.name 
    ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : '??';

  return (
    <nav className="fixed left-0 top-0 h-screen w-[260px] flex flex-col py-6 bg-zinc-950 border-r border-zinc-800 z-20">
      <div className="px-6 mb-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-indigo-500 flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">Core ERP</h1>
            <p className="text-xs text-zinc-400">Enterprise Resource Planning</p>
          </div>
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto px-4 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.name} 
              to={item.href}
              className={cn(
                "relative flex items-center gap-3 px-4 py-3 rounded-md transition-colors duration-200",
                isActive ? "text-white font-bold" : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active-indicator"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-r-md"
                  transition={{ type: "spring" as const, stiffness: 300, damping: 30 }}
                />
              )}
              {isActive && (
                 <motion.div 
                 layoutId="sidebar-active-bg"
                 className="absolute inset-0 bg-indigo-500/10 rounded-md"
                 transition={{ type: "spring" as const, stiffness: 300, damping: 30 }}
               />
              )}
              <Icon size={20} weight={isActive ? "fill" : "regular"} className="relative z-10" />
              <span className="text-sm relative z-10">{item.name}</span>
            </Link>
          );
        })}

        {(user?.role === 'company_admin' || user?.role === 'hr_admin') && (
          <>
            <div className="mt-6 mb-2 px-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">
              Administration
            </div>
            {adminNavItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              
              return (
                <Link 
                  key={item.name} 
                  to={item.href}
                  className={cn(
                    "relative flex items-center gap-3 px-4 py-3 rounded-md transition-colors duration-200",
                    isActive ? "text-white font-bold" : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                  )}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="sidebar-active-indicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-r-md"
                      transition={{ type: "spring" as const, stiffness: 300, damping: 30 }}
                    />
                  )}
                  {isActive && (
                     <motion.div 
                     layoutId="sidebar-active-bg"
                     className="absolute inset-0 bg-indigo-500/10 rounded-md"
                     transition={{ type: "spring" as const, stiffness: 300, damping: 30 }}
                   />
                  )}
                  <Icon size={20} weight={isActive ? "fill" : "regular"} className="relative z-10" />
                  <span className="text-sm relative z-10">{item.name}</span>
                </Link>
              );
            })}
          </>
        )}
      </div>

      <div className="mt-auto px-4 pt-4 border-t border-zinc-800">
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden flex items-center justify-center">
            <span className="text-xs text-zinc-400">{initials}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-white font-medium">{user?.name || 'Unknown User'}</span>
            <span className="text-[10px] text-zinc-500 capitalize">{user?.role?.replace('_', ' ') || 'Guest'}</span>
          </div>
        </div>
        
        <button className="w-full flex items-center gap-3 px-4 py-2 mt-2 text-zinc-400 hover:text-white transition-colors duration-200">
          <Gear size={18} />
          <span className="text-sm">Settings</span>
        </button>
        <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-2 text-zinc-400 hover:text-white transition-colors duration-200">
          <SignOut size={18} />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </nav>
  );
}
