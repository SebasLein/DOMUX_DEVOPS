import Link from 'next/link';
import { domuxCompany } from '@/lib/domux/legal-content';

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14 text-white">
      <Link href="/" className="text-sm text-cyan hover:underline">← Volver</Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Contacto</h1>
      <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
        Datos referenciales de contacto corporativo para presentación, validación o relacionamiento inicial del producto.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <article className="glass rounded-[2rem] p-6 shadow-glow">
          <h2 className="text-lg font-semibold">Datos corporativos</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-300">
            <li><span className="text-slate-500">Marca:</span> {domuxCompany.brand}</li>
            <li><span className="text-slate-500">Razón social (demo):</span> {domuxCompany.legalName}</li>
            <li><span className="text-slate-500">Ciudad:</span> {domuxCompany.city}</li>
            <li><span className="text-slate-500">País:</span> {domuxCompany.country}</li>
            <li><span className="text-slate-500">Teléfono:</span> {domuxCompany.phone}</li>
          </ul>
        </article>
        <article className="glass rounded-[2rem] p-6 shadow-glow">
          <h2 className="text-lg font-semibold">Correos de contacto</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-300">
            <li><span className="text-slate-500">Contacto:</span> {domuxCompany.contactEmail}</li>
            <li><span className="text-slate-500">Ventas:</span> {domuxCompany.salesEmail}</li>
            <li><span className="text-slate-500">Soporte:</span> {domuxCompany.supportEmail}</li>
            <li><span className="text-slate-500">Legal:</span> {domuxCompany.legalEmail}</li>
            <li><span className="text-slate-500">Privacidad:</span> {domuxCompany.privacyEmail}</li>
          </ul>
        </article>
      </div>
    </main>
  );
}
