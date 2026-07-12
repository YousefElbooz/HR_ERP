import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BreathingStatus } from '../ui/MicroInteractions';

export function Hero() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 pt-24 pb-32 flex flex-col lg:flex-row items-center gap-12 lg:gap-8 overflow-hidden">
      {/* Left Typography Column */}
      <div className="flex-1 flex flex-col items-start z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6"
        >
          Enterprise HR, <br/>
          <span className="text-muted-foreground">Isolated for Security</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed"
        >
          Experience uncompromising data sovereignty with our single-tenant architecture. 
          Your company's sensitive human capital data resides on dedicated infrastructure, fully segregated.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link to="/register" className="bg-foreground text-background font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 cursor-pointer text-center">
            Deploy Workspace
          </Link>
          <button className="bg-card text-foreground font-semibold px-8 py-4 rounded-md border border-border hover:bg-muted transition-colors cursor-pointer">
            Request Security Audit
          </button>
        </motion.div>
      </div>

      {/* Right Interactive Column */}
      <motion.div 
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 w-full relative h-[400px] lg:h-[500px]"
      >
        <div className="absolute inset-0 refraction-border rounded-2xl overflow-hidden bg-card/40 flex items-center justify-center p-8">
          {/* Abstract Server / Dashboard Visualization */}
          <div className="w-full h-full relative perspective-[1000px] transform-style-3d">
             <motion.div 
               animate={{ 
                 rotateY: [0, 5, -5, 0],
                 rotateX: [0, 2, -2, 0]
               }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="w-full h-full rounded-xl border border-border/50 bg-background/50 shadow-2xl p-6 flex flex-col gap-6"
             >
                <div className="flex justify-between items-start">
                  <div className="h-8 w-24 bg-muted rounded animate-pulse" />
                  <BreathingStatus />
                </div>

                <div className="flex-1 w-full flex flex-col gap-4 mt-8">
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                     <motion.div 
                       initial={{ width: "0%" }}
                       animate={{ width: "100%" }}
                       transition={{ duration: 2, ease: "easeOut" }}
                       className="h-full bg-primary"
                     />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-20 rounded bg-muted/30 border border-border/50" />
                    ))}
                  </div>
                </div>
             </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
