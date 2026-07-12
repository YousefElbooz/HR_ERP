import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DownloadSimple, Plus, Funnel, SortAscending, DotsThreeVertical } from '@phosphor-icons/react';
import type { Policy } from '../types';
import { cn } from '../lib/utils';

const mockPolicies: Policy[] = [
  { id: '1', seqNo: '01', name: 'Annual Leave Policy', reference: 'Labor Law Art. 75', status: 'Active' },
  { id: '2', seqNo: '02', name: 'Sick Leave - Tier 1', reference: 'Health Code Sec 4', status: 'Active' },
  { id: '3', seqNo: '03', name: 'Remote Work Subsidy', reference: 'Internal Pol. RW-02', status: 'Draft' },
  { id: '4', seqNo: '04', name: 'Bereavement Leave', reference: 'Labor Law Art. 82', status: 'Active' },
  { id: '5', seqNo: '05', name: 'Maternity Leave Standard', reference: 'Gov Mandate 2023', status: 'Active' },
];

export function PolicyHub() {
  const [selectedId, setSelectedId] = useState<string>('1');

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Policy Hub</h1>
          <p className="text-sm text-zinc-400 max-w-2xl">
            Manage enterprise request policies, configure benefit rules, and ensure compliance with regional labor laws.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-md text-sm font-semibold hover:bg-zinc-800 hover:text-white transition-colors flex items-center gap-2 shadow-sm">
            <DownloadSimple size={16} />
            Export
          </button>
          <button className="px-4 py-2 bg-indigo-500 text-white rounded-md text-sm font-semibold hover:bg-indigo-400 transition-colors flex items-center gap-2 shadow-sm">
            <Plus size={16} />
            New Policy
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-7 flex flex-col h-[700px]">
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800/80 shadow-sm overflow-hidden flex flex-col h-full refraction-border">
            <div className="px-5 py-4 border-b border-zinc-800/80 bg-zinc-900/80 flex justify-between items-center backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-white tracking-tight">Active Policies</h3>
              <div className="flex gap-2">
                <button className="p-1.5 text-zinc-400 hover:text-white transition-colors bg-zinc-800/50 hover:bg-zinc-800 rounded-md border border-zinc-700/50">
                  <Funnel size={16} />
                </button>
                <button className="p-1.5 text-zinc-400 hover:text-white transition-colors bg-zinc-800/50 hover:bg-zinc-800 rounded-md border border-zinc-700/50">
                  <SortAscending size={16} />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-zinc-900 sticky top-0 z-10 border-b border-zinc-800 shadow-sm">
                  <tr>
                    <th className="px-4 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider text-center w-16">Seq #</th>
                    <th className="px-4 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Policy Name</th>
                    <th className="px-4 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Law Ref.</th>
                    <th className="px-4 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider text-center w-24">Status</th>
                    <th className="px-4 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider text-center w-12">Act</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-zinc-800/30">
                  <AnimatePresence>
                    {mockPolicies.map((p, i) => {
                      const isSelected = p.id === selectedId;
                      return (
                        <motion.tr 
                          key={p.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          onClick={() => setSelectedId(p.id)}
                          className={cn(
                            "cursor-pointer transition-colors relative",
                            isSelected ? "bg-zinc-800/40" : "hover:bg-zinc-800/20"
                          )}
                        >
                          {isSelected && (
                            <motion.td 
                              layoutId="active-policy-indicator"
                              className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500"
                              initial={false}
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                          )}
                          <td className="px-4 py-4 text-center text-zinc-500 font-mono text-xs">{p.seqNo}</td>
                          <td className={cn("px-4 py-4 font-medium", isSelected ? "text-indigo-400" : "text-zinc-200")}>{p.name}</td>
                          <td className="px-4 py-4 text-zinc-500 text-xs">{p.reference}</td>
                          <td className="px-4 py-4 text-center">
                            <span className={cn(
                              "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                              p.status === 'Active' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-zinc-800 text-zinc-400 border-zinc-700"
                            )}>
                              {p.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <button className="text-zinc-500 hover:text-white transition-colors">
                              <DotsThreeVertical size={18} weight="bold" />
                            </button>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="xl:col-span-5 h-[700px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-zinc-900/50 rounded-xl border border-zinc-800/80 shadow-sm flex flex-col h-full overflow-hidden refraction-border"
            >
              <div className="p-6 border-b border-zinc-800/80 bg-zinc-900/80 relative">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-2xl font-bold text-white pr-8 leading-tight">
                    {mockPolicies.find(p => p.id === selectedId)?.name}
                  </h2>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0 mt-1">
                    Active
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-3 text-zinc-400 text-sm">
                  <span className="font-mono text-xs px-2 py-0.5 bg-zinc-800 rounded text-zinc-300 border border-zinc-700">Ref: Labor Law Art. 75</span>
                </div>
                <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                  Standard annual leave entitlement for full-time employees. Governs accrual rates, rollover limits, and sequential tier upgrades based on continuous employment tenure.
                </p>
              </div>

              <div className="flex-1 p-6 overflow-y-auto bg-zinc-950/50">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Eligibility & Parameters</h4>
                  <button className="text-indigo-400 hover:text-indigo-300 text-xs flex items-center gap-1 transition-colors font-medium">
                    <Plus size={14} /> Add Rule
                  </button>
                </div>
                
                <div className="grid grid-cols-1 gap-4">
                  <motion.div whileHover={{ y: -2 }} className="bg-zinc-900 p-5 rounded-lg border border-zinc-800 hover:border-indigo-500/50 transition-colors group relative overflow-hidden shadow-sm">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-zinc-800 group-hover:bg-indigo-500 transition-colors" />
                    <div className="flex justify-between items-start mb-4 pl-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">Tenure Condition</span>
                      <DotsThreeVertical size={16} className="text-zinc-600 cursor-pointer hover:text-white" />
                    </div>
                    <div className="pl-2">
                      <div className="font-mono text-xs text-zinc-300 bg-zinc-950 p-3 rounded border border-zinc-800 mb-4 shadow-inner">
                        tenure_months &gt;= 12
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-2 border-t border-zinc-800 pt-4">
                        <div>
                          <span className="block text-[10px] text-zinc-500 uppercase mb-1 font-bold tracking-wider">Balance Days</span>
                          <span className="text-sm font-semibold text-white">21 Days / Year</span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-zinc-500 uppercase mb-1 font-bold tracking-wider">Wage %</span>
                          <span className="text-sm font-semibold text-emerald-400">100% Base</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
