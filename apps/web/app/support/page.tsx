import Link from 'next/link';
import { domuxCompany } from '@/lib/domux/legal-content';

const faqs = [
  {
    q: '¿Cómo solicito soporte?',
    a: 'Puedes escribir a soporte@domux.app o usar el canal de contacto del proyecto. Para incidencias operativas, se recomienda incluir tenant, rol, módulo afectado y hora aproximada del evento.',
  },
  {
    q: '¿Qué información debo enviar?',
    a: 'Describe el flujo, pantallas, rol, tenant, mensajes vistos, hora del incidente y, si aplica, evidencia controlada como captura o video corto.',
  },
  {
    q: '¿DOMUX tiene tiempos de atención?',
    a: 'Sí. En este paquete demostrativo se plantea atención hábil de lunes a viernes y priorización según criticidad operativa.',
  },
];

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14 text-white">
      <Link href="/" className="text-sm text-cyan hover:underline">← Volver</Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Soporte DOMUX</h1>
      <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
        Centro de soporte para incidencias funcionales, técnicas, operativas, de acceso y consultas sobre privacidad, trazabilidad o funcionamiento general del entorno.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <article className="glass rounded-[2rem] p-6 shadow-glow">
          <h2 className="text-lg font-semibold">Canales de atención</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-300">
            <li><span className="text-slate-500">Soporte:</span> {domuxCompany.supportEmail}</li>
            <li><span className="text-slate-500">Contacto general:</span> {domuxCompany.contactEmail}</li>
            <li><span className="text-slate-500">Privacidad:</span> {domuxCompany.privacyEmail}</li>
            <li><span className="text-slate-500">Legal:</span> {domuxCompany.legalEmail}</li>
            <li><span className="text-slate-500">Horario:</span> {domuxCompany.supportHours}</li>
          </ul>
        </article>
        <article className="glass rounded-[2rem] p-6 shadow-glow">
          <h2 className="text-lg font-semibold">Clasificación de prioridad</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-300">
            <li><span className="text-rose-400 font-medium">Crítica:</span> caída de autenticación, portería, auditoría o pérdida de acceso a tenant.</li>
            <li><span className="text-amber-300 font-medium">Alta:</span> error en registro de visitas, paquetes, notificaciones o roles.</li>
            <li><span className="text-cyan font-medium">Media:</span> problema visual, inconsistencia de dashboard, mejora funcional.</li>
            <li><span className="text-slate-400 font-medium">Baja:</span> consulta, copy, ajustes menores no bloqueantes.</li>
          </ul>
        </article>
      </div>
      <section className="mt-10 glass rounded-[2rem] p-8 shadow-glow">
        <h2 className="text-lg font-semibold">Preguntas frecuentes</h2>
        <div className="mt-5 space-y-4">
          {faqs.map((item) => (
            <article key={item.q} className="rounded-2xl border border-white/8 bg-white/5 p-5">
              <h3 className="text-sm font-semibold text-white">{item.q}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
