import Link from 'next/link';
import { domuxCompany } from '@/lib/domux/legal-content';

const legalLinks = [
  { href: '/legal/terms', label: 'Términos' },
  { href: '/legal/privacy', label: 'Privacidad' },
  { href: '/legal/habeas-data', label: 'Habeas Data' },
  { href: '/legal/cookies', label: 'Cookies' },
  { href: '/support', label: 'Soporte' },
  { href: '/contact', label: 'Contacto' },
  { href: '/status', label: 'Estado del servicio' },
];

export function CorporateFooter() {
  return (
    <footer className="border-t border-white/5 py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan to-violet font-black text-ink text-lg">D</div>
              <div>
                <div className="text-sm font-semibold tracking-[0.22em] text-white">DOMUX</div>
                <div className="text-xs text-slate-500">Residential Security OS</div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Plataforma SaaS multi-tenant para gestión residencial, trazabilidad operativa y control seguro de procesos.
            </p>
            <p className="mt-3 text-xs text-slate-600">{domuxCompany.copyright}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-cyan mb-4">Legal y cumplimiento</p>
            <ul className="space-y-2 text-sm text-slate-400">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link className="transition hover:text-white" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-cyan mb-4">Contacto</p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>{domuxCompany.contactEmail}</li>
              <li>{domuxCompany.supportEmail}</li>
              <li>{domuxCompany.legalEmail}</li>
              <li>{domuxCompany.phone}</li>
              <li>{domuxCompany.city}, {domuxCompany.country}</li>
              <li className="text-slate-500">{domuxCompany.supportHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-amber-400/15 bg-amber-400/5 px-5 py-4 text-xs leading-6 text-amber-200/80">
          <strong className="text-amber-300">Aviso importante:</strong> {domuxCompany.demoNotice}
        </div>
      </div>
    </footer>
  );
}
