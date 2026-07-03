import Link from 'next/link';
import { domuxCompany, legalHighlights } from '@/lib/domux/legal-content';

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14 text-white">
      <Link href="/" className="text-sm text-cyan hover:underline">← Volver</Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Política de Privacidad</h1>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        Texto base profesional para revisión jurídica y de protección de datos antes de uso productivo final.
      </p>
      <section className="mt-10 space-y-6 text-sm leading-8 text-slate-300">
        <p><strong className="text-white">1. Responsable.</strong> Para efectos demostrativos, el responsable del tratamiento corresponde a {domuxCompany.legalName}, con sede referencial en {domuxCompany.city}, {domuxCompany.country}.</p>
        <p><strong className="text-white">2. Alcance.</strong> Esta política describe cómo DOMUX recolecta, usa, conserva, protege y, cuando corresponda, comunica datos personales dentro de la plataforma y sus canales asociados.</p>
        <p><strong className="text-white">3. Datos que podríamos tratar.</strong> Dependiendo del rol y módulo habilitado, DOMUX podría tratar datos de identificación, contacto, relación con hogar/unidad, usuario, roles, evidencias operativas, placas, registros de acceso, PQRS, comunicados, bitácoras y metadatos técnicos de autenticación, sesión, auditoría y soporte.</p>
        <p><strong className="text-white">4. Finalidades.</strong> DOMUX podrá tratar datos para operación del servicio, autenticación, autorización, soporte, continuidad, seguridad, trazabilidad, auditoría, atención de solicitudes, mejora del producto, notificaciones, cumplimiento normativo y ejecución de relaciones operativas o contractuales asociadas a la plataforma.</p>
        <ul className="list-disc pl-6 space-y-2">
          {legalHighlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p><strong className="text-white">5. Conservación.</strong> Los datos se conservarán por el tiempo necesario para cumplir la finalidad aplicable, atender continuidad operativa, soporte, auditoría, seguridad, cumplimiento y defensa de derechos.</p>
        <p><strong className="text-white">6. Seguridad.</strong> DOMUX adopta salvaguardas razonables y proporcionales para proteger la confidencialidad, integridad y disponibilidad de la información, incluyendo controles de acceso por rol, manejo de sesiones, segregación por tenant, registros de auditoría, protección de evidencias y medidas organizativas y técnicas de hardening.</p>
        <p><strong className="text-white">7. Encargados y terceros.</strong> Cuando aplique, algunos datos podrán ser tratados por proveedores tecnológicos, infraestructura, almacenamiento, monitoreo, autenticación, soporte o mensajería, bajo controles contractuales y técnicos adecuados al servicio.</p>
        <p><strong className="text-white">8. Derechos del titular.</strong> El titular podrá formular solicitudes de consulta, actualización, corrección, supresión y revocatoria cuando proceda.</p>
        <p><strong className="text-white">9. Canal de privacidad.</strong> {domuxCompany.privacyEmail}</p>
      </section>
    </main>
  );
}
