import { motion } from 'framer-motion';

export function ValidationBuilder() {
  return (
    <div className="flex flex-col gap-6">
      <div className="mb-2">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Validation Rules</h1>
        <p className="text-sm text-zinc-400 max-w-2xl">
          Construct conditional logic and validation pipelines for your organization.
        </p>
      </div>
      
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800/80 shadow-sm p-12 flex flex-col items-center justify-center min-h-[400px] refraction-border">
         <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="text-center"
         >
           <div className="w-16 h-16 bg-zinc-800 rounded-2xl mx-auto mb-6 flex items-center justify-center border border-zinc-700/50">
             <span className="text-2xl">⚙️</span>
           </div>
           <h3 className="text-xl font-semibold text-white mb-2">Rules Engine Provisioned</h3>
           <p className="text-zinc-400 max-w-md mx-auto text-sm">
             Abstract syntax tree builder initialized. 
           </p>
         </motion.div>
      </div>
    </div>
  );
}
