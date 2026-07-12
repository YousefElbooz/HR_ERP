import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from '@phosphor-icons/react';
import { cn } from '../../lib/utils';

export function BreathingStatus() {
  return (
    <div className="flex items-center gap-3 bg-card/80 border border-border px-4 py-2 rounded-md shadow-sm backdrop-blur-sm">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex h-3 w-3"
      >
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
      </motion.div>
      <span className="text-sm font-medium text-card-foreground">System Provisioned</span>
    </div>
  );
}

export function LoopingDataStream() {
  const [items, setItems] = useState([
    { id: 1, label: "Tenant A isolated", status: "ok" },
    { id: 2, label: "Encrypted at rest", status: "ok" },
    { id: 3, label: "VPC peered", status: "ok" },
    { id: 4, label: "Audit log sync", status: "ok" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) => {
        const next = [...prev];
        const first = next.shift();
        if (first) next.push(first);
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex flex-col gap-2 overflow-hidden py-2">
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          layout
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{
            layout: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className={cn(
            "flex items-center justify-between p-3 rounded bg-background border border-border shadow-sm",
            i === 0 ? "opacity-40" : "opacity-100"
          )}
        >
          <span className="text-xs font-mono text-muted-foreground">{item.label}</span>
          <ShieldCheck weight="fill" className="text-emerald-500 h-4 w-4" />
        </motion.div>
      ))}
    </div>
  );
}
