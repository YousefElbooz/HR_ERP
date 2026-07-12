import { motion } from 'framer-motion';
import { Plus, ArrowsClockwise, Funnel } from '@phosphor-icons/react';
import type { Customer } from '../types';

const mockCustomers: Customer[] = [
  { id: '1', name: 'Acme Corp', type: 'Enterprise', email: 'billing@acme.com', status: 'active' },
  { id: '2', name: 'Stark Industries', type: 'Corporate', email: 'accounts@stark.com', status: 'active' },
  { id: '3', name: 'Wayne Enterprises', type: 'Enterprise', email: 'finance@wayne.com', status: 'pending' },
  { id: '4', name: 'Oscorp', type: 'SMB', email: 'hello@oscorp.com', status: 'inactive' },
  { id: '5', name: 'Goliath National', type: 'Corporate', email: 'ap@goliath.com', status: 'active' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Customer Hub</h2>
          <p className="text-sm text-zinc-400">Manage relationships and sync with accounting.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-md text-sm font-semibold hover:bg-zinc-800 hover:text-white transition-colors flex items-center gap-2 shadow-sm">
            <Plus size={16} />
            New Customer
          </button>
          <button className="px-4 py-2 bg-indigo-500 text-white rounded-md text-sm font-semibold hover:bg-indigo-400 transition-colors flex items-center gap-2 shadow-sm">
            <ArrowsClockwise size={16} />
            Bulk Add to COA
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8 bg-zinc-900/50 rounded-xl border border-zinc-800/80 shadow-sm overflow-hidden flex flex-col min-h-[600px] refraction-border">
          <div className="px-5 py-4 border-b border-zinc-800/80 bg-zinc-900/80 flex justify-between items-center backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white tracking-tight">Directory</h3>
            <button className="p-1.5 text-zinc-400 hover:text-white transition-colors bg-zinc-800/50 hover:bg-zinc-800 rounded-md border border-zinc-700/50">
              <Funnel size={16} />
            </button>
          </div>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-zinc-900 sticky top-0 z-10 border-b border-zinc-800 shadow-sm">
                <tr>
                  <th className="w-12 px-4 py-3 border-b border-zinc-800">
                    <input type="checkbox" className="rounded border-zinc-700 bg-zinc-950 text-indigo-500 focus:ring-indigo-500/20" />
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider hidden sm:table-cell">Email</th>
                  <th className="px-4 py-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider text-right">Status</th>
                </tr>
              </thead>
              <motion.tbody 
                variants={container}
                initial="hidden"
                animate="show"
                className="text-sm divide-y divide-zinc-800/50"
              >
                {mockCustomers.map((c) => (
                  <motion.tr 
                    key={c.id} 
                    variants={item}
                    className="hover:bg-zinc-800/40 cursor-pointer transition-colors group"
                  >
                    <td className="px-4 py-3">
                      <input type="checkbox" className="rounded border-zinc-700 bg-zinc-950 text-indigo-500 focus:ring-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </td>
                    <td className="px-4 py-3 font-medium text-zinc-200">{c.name}</td>
                    <td className="px-4 py-3 text-zinc-400">{c.type}</td>
                    <td className="px-4 py-3 text-zinc-400 hidden sm:table-cell">{c.email}</td>
                    <td className="px-4 py-3 text-right">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                        c.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                        c.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                        'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>
        </div>
        
        <div className="col-span-12 xl:col-span-4 flex flex-col gap-6">
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800/80 p-6 refraction-border">
            <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">Quick Stats</h3>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-zinc-300">Total Active</span>
                <span className="text-xl font-bold text-white">142</span>
              </div>
              <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-[70%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
