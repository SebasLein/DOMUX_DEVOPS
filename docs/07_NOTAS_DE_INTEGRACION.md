# Notas de integración

## Frontend
1. Integrar `legal-content.ts` como fuente única de textos legales y de contacto.
2. Sustituir footer actual por `CorporateFooter`.
3. Agregar `TrustBar` en landing.
4. Revisar `app/page.tsx` y `app/login/page.tsx` contra rutas reales del proyecto.
5. Confirmar si el proyecto usa Tailwind o CSS Modules.

## Backend
1. Revisar estructura real de `src/` antes de copiar `roles-permissions.v4.ts`.
2. Mapear contratos de superadmin a endpoints reales de Fastify.
3. Integrar seed/constantes de cumplimiento si existen catálogos o tabla de settings.

## Producto
1. Conservar demo data.
2. Diferenciar contenido demo vs productivo.
3. Revisar coherencia entre rutas públicas y permisos autenticados.
4. Confirmar naming final de roles: GUARDIA / PORTERIA / RESIDENTE / ARRENDATARIO / SUPERVISOR.
