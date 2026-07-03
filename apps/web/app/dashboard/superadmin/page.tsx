import Link from 'next/link';

const tenants = [
  { name: 'Reserva Colina Norte', state: 'Activo', plan: 'Growth', modules: 'Portería, Paquetes, PQRS, Comunicados', health: 'Saludable', onboarding: 'Completo' },
  { name: 'Mirador del Valle', state: 'Activo', plan: 'Starter', modules: 'Portería, Paquetes, Comunicados', health: 'Observación', onboarding: 'Pendiente branding' },
  { name: 'Torres del Lago', state: 'Inactivo', plan: 'Pilot', modules: 'Portería, PQRS', health: 'Suspendido', onboarding: 'Pausado' },
];

const platformStats = [
  { label: 'Tenants totales', value: '12' },
  { label: 'Tenants activos', value: '9' },
  { label: 'Planes Growth/Premium', value: '5' },
  { label: 'Incidentes abiertos', value: '1' },
];

const recentActivity = [
  'Visitante validado',
  'Paquete registrado',
  'Comunicado publicado',
  'PQRS actualizada',
  'Bitácora de acceso generada',
];

const healthColor: Record<string, string> = {
  Saludable: 'text-emerald bg-emerald/10',
  Observación: 'text-amber-300 bg-amber-400/10',
  Suspendido: 'text-rose-400 bg-rose-400/10',
};

const stateColor: Record<string, string> = {
  Activo: 'text-emerald',
  Inactivo: 'text-slate-500',
};

export default function SuperadminPage() {
  return (
    <main className="min-h-screen px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="glass rounded-[2rem] p-6 shadow-glow">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.2em] text-cyan">DOMUX Platform Console</div>
              <h1 className="mt-2 text-4xl font-semibold">Superadmin</h1>
              <p className="mt-3 max-w-3xl text-slate-300 text-sm leading-7">
                Consola central para crear tenants, revisar estado, asignar planes, habilitar módulos y monitorear salud de la plataforma.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:-translate-y-px">
                Crear tenant
              </button>
              <Link href="/login" className="rounded-full border border-white/10 px-4 py-2.5 text-sm transition hover:border-cyan/40">
                Cambiar rol
              </Link>
            </div>
          </div>
        </div>

        {/* Platform stats */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {platformStats.map((stat) => (
            <div key={stat.label} className="glass rounded-3xl p-5 shadow-glow">
              <div className="text-sm text-slate-400">{stat.label}</div>
              <div className="mt-2 text-3xl font-semibold">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Tenants table + actions */}
        <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="glass rounded-[2rem] p-6 shadow-glow">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Tenants</h2>
              <div className="flex gap-2">
                <button className="rounded-xl border border-white/10 px-3 py-2 text-xs transition hover:bg-white/5">Filtrar</button>
                <button className="rounded-xl border border-white/10 px-3 py-2 text-xs transition hover:bg-white/5">Exportar</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/8 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="pb-3 pr-4">Tenant</th>
                    <th className="pb-3 pr-4">Estado</th>
                    <th className="pb-3 pr-4">Plan</th>
                    <th className="pb-3 pr-4">Módulos</th>
                    <th className="pb-3 pr-4">Salud</th>
                    <th className="pb-3">Onboarding</th>
                  </tr>
                </thead>
                <tbody>
                  {tenants.map((tenant) => (
                    <tr key={tenant.name} className="border-b border-white/5 align-top">
                      <td className="py-4 pr-4 font-medium text-white">{tenant.name}</td>
                      <td className={`py-4 pr-4 text-sm font-medium ${stateColor[tenant.state] ?? 'text-slate-300'}`}>{tenant.state}</td>
                      <td className="py-4 pr-4 text-slate-300">{tenant.plan}</td>
                      <td className="py-4 pr-4 text-slate-400 text-xs leading-6">{tenant.modules}</td>
                      <td className="py-4 pr-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs ${healthColor[tenant.health] ?? 'text-slate-300'}`}>
                          {tenant.health}
                        </span>
                      </td>
                      <td className="py-4 text-slate-400 text-xs">{tenant.onboarding}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6">
            {/* Recent activity */}
            <div className="glass rounded-[2rem] p-6 shadow-glow">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Actividad reciente</h2>
                <div className="rounded-full bg-emerald/10 px-3 py-1 text-xs text-emerald">Live</div>
              </div>
              <div className="space-y-3">
                {recentActivity.map((row, idx) => (
                  <div key={row} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 p-3">
                    <div className="text-sm text-slate-200">{row}</div>
                    <div className="text-xs text-slate-500">Hace {idx + 1}h</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div className="glass rounded-[2rem] p-6 shadow-glow">
              <h2 className="text-lg font-semibold mb-4">Acciones rápidas</h2>
              <div className="space-y-3">
                {[
                  'Encender/apagar módulos por tenant',
                  'Cambiar plan de tenant',
                  'Ver branding y onboarding',
                  'Revisar auditoría de plataforma',
                  'Historial de activaciones',
                ].map((action) => (
                  <button key={action} className="w-full rounded-2xl border border-white/8 bg-white/5 p-3 text-left text-sm text-slate-200 transition hover:border-cyan/30 hover:bg-white/10">
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
