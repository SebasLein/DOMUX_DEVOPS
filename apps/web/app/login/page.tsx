'use client';
import Link from 'next/link';
import { domuxCompany } from '@/lib/domux/legal-content';

const users = [
  { role: 'Superadmin', email: 'superadmin@domux.app', password: 'DemoDomux2026*', view: 'Vista global multi-tenant', path: '/dashboard/superadmin' },
  { role: 'Administrador', email: 'admin@altosdomux.com', password: 'DemoDomux2026*', view: 'KPIs, PQRS y comunicados', path: '/dashboard/administrador' },
  { role: 'Portería', email: 'porteria@altosdomux.com', password: 'DemoDomux2026*', view: 'Accesos, paquetes y eventos', path: '/dashboard/porteria' },
  { role: 'Residente', email: 'residente@altosdomux.com', password: 'DemoDomux2026*', view: 'Paquetes, visitas y novedades', path: '/dashboard/residente' },
];

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.12),transparent_25%),linear-gradient(180deg,#07111F_0%,#081725_50%,#0B1322_100%)] px-6 py-12 text-white">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.1fr]">

        {/* Left panel — role selector */}
        <div className="glass rounded-[2rem] p-8 shadow-glow">
          <Link href="/" className="text-sm text-cyan">← Volver al home</Link>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight">Login demo</h1>
          <p className="mt-4 text-slate-300 text-sm leading-7">
            Selecciona una cuenta demo para explorar permisos diferenciados y vistas especializadas por rol.
          </p>

          {/* Demo notice */}
          <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/8 px-4 py-3 text-xs leading-6 text-amber-200/80">
            <strong className="text-amber-300">Aviso de demo:</strong> {domuxCompany.demoNotice}
          </div>

          <div className="mt-8 space-y-4">
            {users.map((user) => (
              <a
                key={user.role}
                href={user.path}
                className="block rounded-3xl border border-white/8 bg-white/5 p-5 transition hover:border-cyan/30 hover:bg-white/10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-lg font-semibold">{user.role}</div>
                    <div className="mt-1 text-sm text-slate-400">{user.view}</div>
                  </div>
                  <div className="rounded-full bg-cyan/10 px-3 py-1 text-xs text-cyan">Entrar →</div>
                </div>
                <div className="mt-4 grid gap-2 text-xs text-slate-400 sm:grid-cols-2">
                  <div><span className="text-slate-500">Email:</span> {user.email}</div>
                  <div><span className="text-slate-500">Clave:</span> {user.password}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Support links */}
          <div className="mt-8 text-xs text-slate-500">
            <p className="mb-3 text-slate-400 font-medium">Soporte y ayuda</p>
            <p>Soporte: {domuxCompany.supportEmail}</p>
            <p>Contacto: {domuxCompany.contactEmail}</p>
            <p>Horario: {domuxCompany.supportHours}</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-xs">
            <Link href="/legal/privacy" className="rounded-lg border border-white/10 px-3 py-2 hover:bg-white/5 transition">Privacidad</Link>
            <Link href="/legal/terms" className="rounded-lg border border-white/10 px-3 py-2 hover:bg-white/5 transition">Términos</Link>
            <Link href="/support" className="rounded-lg border border-white/10 px-3 py-2 hover:bg-white/5 transition">Soporte</Link>
          </div>
        </div>

        {/* Right panel — platform features */}
        <div className="glass rounded-[2rem] p-8 shadow-glow">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              'RBAC activo',
              'Multi-tenant demo',
              'Auditoría base',
              'UI responsive',
              'Landing premium',
              'Arquitectura modular',
              'Páginas legales',
              'Superadmin SaaS',
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-white/8 bg-white/5 p-4 text-sm text-slate-200">{item}</div>
            ))}
          </div>
          <div className="mt-8 rounded-[1.5rem] border border-white/8 bg-[#08111c] p-6">
            <div className="text-sm text-slate-400">Demo flow</div>
            <h2 className="mt-2 text-2xl font-semibold">Explora dashboards por rol sin fricción</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Esta demo evita dependencia de backend para navegación rápida. El API ya incluye endpoints base y usuarios seed para conectar el login real cuando desees.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
