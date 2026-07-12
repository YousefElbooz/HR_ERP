import { MagnifyingGlass, Bell, Question } from '@phosphor-icons/react';

export function TopNavBar() {
  return (
    <header className="fixed top-0 right-0 left-0 md:left-[260px] z-10 flex justify-between items-center px-6 h-16 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 transition-all">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-indigo-400 hidden md:block">HRM Suite</h2>
      </div>
      
      <div className="flex-1 max-w-md mx-6 hidden lg:block">
        <div className="relative">
          <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input 
            className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-zinc-100 placeholder:text-zinc-500 shadow-inner" 
            placeholder="Search policies, rules, requests..." 
            type="text"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4 shrink-0">
        <button className="text-zinc-400 hover:text-white transition-colors relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-zinc-950"></span>
        </button>
        <button className="text-zinc-400 hover:text-white transition-colors">
          <Question size={20} />
        </button>
      </div>
    </header>
  );
}
