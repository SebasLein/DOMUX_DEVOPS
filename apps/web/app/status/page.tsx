export default function StatusPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14 text-white">
      <h1 className="text-4xl font-semibold tracking-tight">Estado del servicio</h1>
      <p className="mt-4 text-base leading-8 text-slate-300">
        Estado operativo, incidentes recientes, ventanas de mantenimiento y actualizaciones relevantes de la plataforma DOMUX.
      </p>
      <div className="mt-8 glass rounded-[2rem] p-6 shadow-glow">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-emerald animate-pulse" />
          <span className="text-emerald font-medium">Todos los sistemas operativos</span>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Esta vista puede evolucionar hacia un status page real por tenant o por plataforma, mostrando SLAs, tiempos de respuesta y ventanas de mantenimiento programado.
        </p>
      </div>
    </main>
  );
}
