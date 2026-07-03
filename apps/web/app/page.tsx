import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { ProblemsSection, SolutionSection, DashboardsSection, ModulesSection, SecuritySection } from '@/components/sections';
import { TrustBar } from '@/components/marketing/trust-bar';
import { CorporateFooter } from '@/components/marketing/corporate-footer';

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <ProblemsSection />
      <SolutionSection />
      <TrustBar />
      <ModulesSection />
      <DashboardsSection />
      <SecuritySection />
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="glass rounded-[2.25rem] p-8 text-center shadow-glow md:p-12">
            <p className="text-sm uppercase tracking-[0.22em] text-cyan">Demo interactiva</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Convierte la portería en un centro de control residencial inteligente.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Explora la demo multirol y visualiza cómo DOMUX integra operación, seguridad, trazabilidad y experiencia premium en una sola plataforma.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a href="/login" className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-ink shadow-glow transition hover:-translate-y-px">
                Ir al login demo
              </a>
              <a href="/contact" className="rounded-full border border-white/10 px-7 py-3 text-sm font-semibold text-white transition hover:border-cyan/40 hover:bg-white/5">
                Contactar
              </a>
            </div>
          </div>
        </div>
      </section>
      <CorporateFooter />
    </main>
  );
}
