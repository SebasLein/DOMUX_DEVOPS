import Link from 'next/link';

const cards = [
  'Eventos del día',
  'Pendientes operativos',
  'Usuarios conectados',
  'Seguridad y trazabilidad'
];

export default function Page() {
  return (
    <main className="min-h-screen px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="glass rounded-[2rem] p-6 shadow-glow">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.2em] text-cyan">Dashboard demo</div>
              <h1 className="mt-2 text-4xl font-semibold">Portería</h1>
              <p className="mt-3 max-w-3xl text-slate-300">Flujo de ingresos, salidas, paquetes y validaciones rápidas.</p>
            </div>
            <Link href="/login" className="rounded-full border border-white/10 px-4 py-2 text-sm">Cambiar rol</Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((item, index) => (
            <div key={item} className="glass rounded-3xl p-5 shadow-glow">
              <div className="text-sm text-slate-400">{item}</div>
              <div className="mt-2 text-3xl font-semibold">{[128, 19, 42, 100][index]}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="glass rounded-[2rem] p-6 shadow-glow">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Actividad reciente</h2>
              <div className="rounded-full bg-emerald/10 px-3 py-1 text-xs text-emerald">Sincronizado</div>
            </div>
            <div className="space-y-3">
              {['Visitante validado', 'Paquete registrado', 'Comunicado publicado', 'PQRS actualizada', 'Bitácora de acceso generada'].map((row, idx) => (
                <div key={row} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 p-4">
                  <div>
                    <div className="font-medium">{row}</div>
                    <div className="text-sm text-slate-400">Evento {idx + 1} · tenant Altos de DOMUX</div>
                  </div>
                  <div className="text-xs text-slate-500">Hace {idx + 1}h</div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-[2rem] p-6 shadow-glow">
            <h2 className="text-xl font-semibold">Acciones rápidas</h2>
            <div className="mt-4 grid gap-3">
              {['Registrar visitante', 'Registrar paquete', 'Consultar auditoría', 'Gestionar comunicados', 'Ver estado de acceso'].map((action) => (
                <button key={action} className="rounded-2xl border border-white/8 bg-white/5 p-4 text-left text-sm transition hover:border-cyan/30 hover:bg-white/10">{action}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
