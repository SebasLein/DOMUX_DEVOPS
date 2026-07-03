import Link from 'next/link';

export default function CookiesPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14 text-white">
      <Link href="/" className="text-sm text-cyan hover:underline">← Volver</Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Política de Cookies y Tecnologías Similares</h1>
      <section className="mt-10 space-y-6 text-sm leading-8 text-slate-300">
        <p><strong className="text-white">1. Objeto.</strong> DOMUX puede utilizar cookies y tecnologías similares para autenticación, continuidad de sesión, preferencias, métricas técnicas, seguridad, soporte y mejora del servicio.</p>
        <p><strong className="text-white">2. Cookies estrictamente necesarias.</strong> Son las indispensables para el funcionamiento básico del producto, autenticación, navegación segura, mantenimiento de sesión y controles operativos esenciales.</p>
        <p><strong className="text-white">3. Cookies de rendimiento o analítica.</strong> En caso de habilitarse, su propósito será mejorar estabilidad, detectar errores, medir disponibilidad y optimizar experiencia de usuario de forma proporcional al contexto del servicio.</p>
        <p><strong className="text-white">4. Gestión.</strong> El usuario podrá administrar preferencias desde su navegador o desde las configuraciones que DOMUX habilite en el futuro. Desactivar ciertas cookies necesarias puede afectar la experiencia o disponibilidad de algunas funciones.</p>
        <p><strong className="text-white">5. Nota.</strong> Esta política es una base demostrativa y debe ser revisada de acuerdo con el stack tecnológico final y con las herramientas efectivamente implementadas en producción.</p>
      </section>
    </main>
  );
}
