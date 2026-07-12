import { Database, HardDrives, GlobeHemisphereWest } from '@phosphor-icons/react';
import { BentoCard } from '../ui/BentoCard';
import { LoopingDataStream } from '../ui/MicroInteractions';

export function FeaturesBento() {
  return (
    <section className="w-full bg-background py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">
            Infrastructure
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight max-w-2xl">
            Architected for complete data isolation.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(320px,auto)]">
          {/* Feature 1 - Spans 2 columns on desktop */}
          <BentoCard
            title="Dedicated Servers"
            description="Your application instance runs on isolated compute resources. No noisy neighbors, no shared memory spaces, ensuring consistent performance and rigid security boundaries."
            icon={<HardDrives size={24} weight="duotone" />}
            className="md:col-span-2"
          >
            <div className="w-full mt-8 rounded-xl bg-background/40 border border-border/50 p-4 relative overflow-hidden backdrop-blur-sm">
              <LoopingDataStream />
            </div>
          </BentoCard>

          {/* Feature 2 - Spans 1 column */}
          <BentoCard
            title="Isolated Databases"
            description="Zero risk of cross-tenant data leakage. Every client receives a physically separated database instance, encrypted at rest with keys you control."
            icon={<Database size={24} weight="duotone" />}
            className="md:col-span-1"
          />

          {/* Feature 3 - Spans full width on desktop */}
          <BentoCard
            title="Data Sovereignty"
            description="Deploy your workspace in specific geographic regions to comply strictly with GDPR, CCPA, or local data residency laws. Your data never leaves your chosen jurisdiction."
            icon={<GlobeHemisphereWest size={24} weight="duotone" />}
            className="md:col-span-3 lg:col-span-3"
          />
        </div>
      </div>
    </section>
  );
}
