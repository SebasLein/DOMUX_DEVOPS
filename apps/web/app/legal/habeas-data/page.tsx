import Link from 'next/link';
import { domuxCompany } from '@/lib/domux/legal-content';

export default function HabeasDataPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14 text-white">
      <Link href="/" className="text-sm text-cyan hover:underline">← Volver</Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Aviso de Tratamiento de Datos / Habeas Data</h1>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        Documento base para el contexto colombiano. Requiere revisión legal previa a producción.
      </p>
      <section className="mt-10 space-y-6 text-sm leading-8 text-slate-300">
        <p><strong className="text-white">1. Finalidad del aviso.</strong> Informar a titulares, usuarios y demás personas sobre la existencia de políticas de tratamiento aplicables al uso de datos personales dentro de DOMUX.</p>
        <p><strong className="text-white">2. Datos cubiertos.</strong> DOMUX podrá tratar datos de identificación, contacto, hogar/unidad, operación de portería y paquetería, roles, credenciales, registros de auditoría y demás datos necesarios para la correcta prestación del servicio y la seguridad operativa.</p>
        <p><strong className="text-white">3. Finalidades principales.</strong> Gestión operativa de conjuntos residenciales, autenticación, autorización, control de acceso, comunicación institucional, soporte, continuidad, trazabilidad, prevención de fraude, investigación de incidentes, atención de PQRS y mejora del servicio.</p>
        <p><strong className="text-white">4. Derechos del titular.</strong> Los titulares podrán conocer, actualizar, corregir y suprimir sus datos, así como revocar la autorización cuando proceda y no exista deber legal o contractual que impida la supresión.</p>
        <p><strong className="text-white">5. Canales.</strong> Solicitudes de datos personales y privacidad: {domuxCompany.privacyEmail}. Soporte general: {domuxCompany.supportEmail}.</p>
        <p><strong className="text-white">6. Vigencia.</strong> Este aviso opera como texto base de referencia y deberá armonizarse con la política definitiva del responsable del tratamiento y con las reglas específicas del tenant o unidad residencial cuando el servicio pase a entorno productivo.</p>
      </section>
    </main>
  );
}
