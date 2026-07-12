import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { FeaturesBento } from '../components/sections/FeaturesBento';
import { CTA } from '../components/sections/CTA';

export function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-50 selection:bg-indigo-500/30">
      <Header />
      <main className="flex-1 flex flex-col items-center w-full">
        <Hero />
        <FeaturesBento />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
