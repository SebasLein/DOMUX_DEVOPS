# Arquitectura DOMUX

## Decisiones clave
- **Monorepo** para compartir componentes, tipos y configuración.
- **Next.js** para marketing, SEO, App Router, rendering híbrido y navegación premium.
- **Fastify** para una API rápida y extensible con plugins de seguridad.
- **Prisma + PostgreSQL** por consistencia transaccional, modelado claro y soporte sólido para SaaS B2B.
- **Multi-tenant por columna `tenantId` + guardas centralizadas** para la demo; evoluciona a esquema/DB por tenant cuando el volumen lo requiera.

## Capas
1. Presentación: landing, auth y dashboards.
2. Dominio: módulos de residentes, accesos, paquetes, PQRS, comunicados.
3. Aplicación: servicios, políticas RBAC, auditoría, validación.
4. Persistencia: Prisma + PostgreSQL.
5. Observabilidad y seguridad: logs, rate limiting, helmet, JWT, trazabilidad.

## Multi-tenancy
- `tenantId` obligatorio en entidades de negocio.
- Middleware que resuelve tenant desde JWT.
- Repositorios siempre filtran por tenant.
- El rol SUPERADMIN puede consultar múltiples tenants; roles normales no.
