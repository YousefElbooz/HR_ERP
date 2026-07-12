import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, CaretDown } from '@phosphor-icons/react';

export function Onboarding() {
  const navigate = useNavigate();
  const [selectedRegion, setSelectedRegion] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  
  const regions = ['North America (US East)', 'Europe (Frankfurt)', 'Asia Pacific (Tokyo)'];

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto w-full pt-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-3">Company Setup</h1>
        <p className="text-sm text-zinc-400">
          Provision your isolated workspace. Configure foundational settings for your tenant.
        </p>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-900/50 rounded-2xl border border-zinc-800/80 shadow-sm p-8 refraction-border"
      >
        <div className="space-y-8">
          <div className="space-y-3">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Organization Name</label>
            <input 
              type="text" 
              placeholder="e.g. Acme Corp"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-inner"
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Data Residency Region</label>
            
            {/* Custom Tactile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-left flex justify-between items-center hover:border-zinc-700 transition-colors shadow-inner"
              >
                <span className={selectedRegion ? "text-white" : "text-zinc-500"}>
                  {selectedRegion || "Select infrastructure region..."}
                </span>
                <CaretDown size={16} className="text-zinc-500" />
              </button>
              
              {isOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-0 w-full mt-2 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl overflow-hidden z-20"
                >
                  {regions.map(r => (
                    <div 
                      key={r}
                      onClick={() => { setSelectedRegion(r); setIsOpen(false); }}
                      className="px-4 py-3 hover:bg-zinc-800 text-sm text-zinc-300 cursor-pointer flex justify-between items-center group"
                    >
                      {r}
                      {selectedRegion === r && <Check size={16} className="text-indigo-400" />}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
            <p className="text-[11px] text-zinc-500">Your data will be physically isolated in this jurisdiction to comply with local regulations.</p>
          </div>
          
          <div className="pt-6 border-t border-zinc-800/80">
             <button onClick={() => navigate('/dashboard')} className="w-full bg-white text-zinc-950 font-bold px-4 py-3.5 rounded-lg shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 active:scale-95 transition-all">
                Provision Infrastructure
             </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
