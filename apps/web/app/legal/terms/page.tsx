import Link from 'next/link';
import { domuxCompany } from '@/lib/domux/legal-content';

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14 text-white">
      <Link href="/" className="text-sm text-cyan hover:underline">← Volver</Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Términos y Condiciones de Uso</h1>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        Documento base de referencia para entorno demostrativo y preproductivo. Debe ser revisado por asesoría jurídica antes de uso productivo definitivo.
      </p>
      <section className="mt-10 space-y-6 text-sm leading-8 text-slate-300">
        <p><strong className="text-white">1. Titular del servicio.</strong> DOMUX es una plataforma SaaS multi-tenant para gestión operativa y administrativa de propiedad horizontal. Para esta versión demostrativa, los datos corporativos de contacto son placeholders institucionales administrados por {domuxCompany.legalName}.</p>
        <p><strong className="text-white">2. Objeto.</strong> Estos términos regulan el acceso, navegación y uso de la plataforma, así como las responsabilidades asociadas a cuentas, roles, contenidos, evidencias y configuraciones operativas dentro del sistema.</p>
        <p><strong className="text-white">3. Naturaleza del entorno.</strong> El presente entorno puede operar con datos, rutas, textos y funcionalidades de demostración, validación técnica o preproducción. DOMUX podrá limitar, pausar o modificar módulos, flujos o datos cuando ello resulte necesario para mantenimiento, pruebas, seguridad o evolución del servicio.</p>
        <p><strong className="text-white">4. Uso autorizado.</strong> El usuario se obliga a utilizar la plataforma de forma lícita, diligente y acorde con su rol, alcance funcional y tenant autorizado. Está prohibido: i) intentar acceder a tenants, hogares o módulos no autorizados; ii) extraer, replicar o reutilizar contenidos o datos sin autorización; iii) alterar evidencias, registros o trazabilidad del sistema; iv) compartir credenciales o permitir accesos de terceros no autorizados.</p>
        <p><strong className="text-white">5. Cuentas y credenciales.</strong> Cada cuenta es personal, intransferible y asociada a un perfil funcional. El usuario es responsable de custodiar sus credenciales y de notificar inmediatamente cualquier sospecha de uso no autorizado.</p>
        <p><strong className="text-white">6. Integridad operativa.</strong> DOMUX podrá mantener auditoría de acciones críticas, historiales, evidencias y metadatos de operación con fines de seguridad, soporte, continuidad, mejora del servicio y cumplimiento aplicable.</p>
        <p><strong className="text-white">7. Disponibilidad y continuidad.</strong> DOMUX procurará niveles razonables de disponibilidad, pero no garantiza continuidad absoluta en entornos demostrativos o preproductivos.</p>
        <p><strong className="text-white">8. Propiedad intelectual.</strong> La marca DOMUX, su identidad visual, estructura funcional, textos, componentes, documentación, prototipos, layouts, diagramas, modelos y conceptos asociados están protegidos por derechos de autor y demás normas aplicables.</p>
        <p><strong className="text-white">9. Limitación de responsabilidad.</strong> En esta versión base, DOMUX suministra contenidos y funcionalidades en el estado disponible del entorno. El uso productivo, contractual, regulatorio o comercial definitivo de la plataforma exige revisión jurídica, técnica, de seguridad y de protección de datos antes de su puesta en marcha final.</p>
        <p><strong className="text-white">10. Contacto.</strong> Consultas sobre estos términos: {domuxCompany.legalEmail}.</p>
      </section>
    </main>
  );
}
