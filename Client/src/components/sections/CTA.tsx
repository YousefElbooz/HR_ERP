import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section className="w-full bg-background pb-32 pt-16">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="refraction-border rounded-3xl bg-muted/20 p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between relative overflow-hidden"
        >
          {/* Decorative ambient glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="mb-10 lg:mb-0 lg:mr-12 text-center lg:text-left relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-5">
              Ready to secure your workforce data?
            </h2>
            <p className="text-lg text-muted-foreground">
              Begin the provisioning process. Our automated systems will deploy your isolated infrastructure in minutes.
            </p>
          </div>
          
          <div className="relative z-10 shrink-0">
            <Link to="/register" className="inline-block text-center bg-foreground text-background font-bold px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-1 active:scale-95 transition-all whitespace-nowrap">
              Deploy Workspace
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
