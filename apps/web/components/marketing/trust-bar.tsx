import { trustPillars } from '@/lib/domux/legal-content';
import { Shield, Radar, Lock, Smartphone } from 'lucide-react';

const icons = [Radar, Shield, Lock, Smartphone];

export function TrustBar() {
  return (
    <section id="confianza" className="py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {trustPillars.map((pillar, i) => {
            const Icon = icons[i];
            return (
              <article key={pillar.title} className="glass rounded-[2rem] p-6 shadow-glow transition hover:-translate-y-1">
                <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-br from-cyan/20 to-violet/20 p-3 text-cyan">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{pillar.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
