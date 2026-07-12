import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface BentoCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function BentoCard({ title, description, icon, children, className }: BentoCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 400, damping: 25 } }}
      className={cn(
        "refraction-border group flex flex-col justify-between overflow-hidden rounded-2xl bg-card p-6 md:p-8",
        className
      )}
    >
      <div className="mb-6 relative z-10">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-muted/50 text-primary border border-border/50">
          {icon}
        </div>
        <h3 className="mb-3 text-xl font-bold text-foreground tracking-tight">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">{description}</p>
      </div>
      {children && (
        <div className="mt-auto w-full flex-1 relative z-10 flex items-end">
          {children}
        </div>
      )}
      
      {/* Subtle background glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
}
