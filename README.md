# DOMUX v4

Plataforma SaaS multi-tenant para gestión operativa, seguridad y trazabilidad de conjuntos residenciales.

## Qué hay en esta versión

### Diseño
- Sistema de diseño dark premium (glassmorphism, gradientes, sombras glow)
- Tipografía y espaciado enterprise
- Totalmente responsive, optimizado para operación móvil (portería)

### Nuevas páginas y funcionalidades (v4)
- `/legal/terms` — Términos y Condiciones
- `/legal/privacy` — Política de Privacidad
- `/legal/habeas-data` — Aviso Habeas Data (Colombia)
- `/legal/cookies` — Política de Cookies
- `/support` — Centro de Soporte con FAQ y prioridades
- `/contact` — Contacto corporativo
- `/status` — Estado del servicio
- `TrustBar` — Sección de pilares de confianza en la landing
- `CorporateFooter` — Footer con links legales, contacto y aviso demo
- Panel Superadmin mejorado con tabla de tenants, salud, planes y onboarding
- Login con aviso institucional, soporte visible y credenciales demo

### Backend / API (v4)
- `apps/api/src/config/domux-v4.ts` — Configuración de sesiones, lockout, backups y continuidad por rol
- `apps/api/src/security/roles-permissions.v4.ts` — RBAC con 6 roles y 18 permisos tipados
- `apps/api/src/contracts/superadmin-tenant-dashboard.contract.ts` — Contrato de datos del dashboard
- `apps/api/src/contracts/compliance-notices.seed.ts` — Seed de avisos de cumplimiento

### Roles soportados
| Rol | Descripción |
|-----|-------------|
| SUPERADMIN | Vista global multi-tenant, gestión de tenants y auditoría de plataforma |
| ADMIN_UNIDAD | KPIs, PQRS, comunicados, usuarios y estructura del conjunto |
| GUARDIA | Accesos rápidos, visitas, vehículos, paquetes |
| RESIDENTE | Panel personal, autorizaciones, paquetes, PQRS |
| ARRENDATARIO | Igual que residente con restricciones por vigencia |
| SUPERVISOR_PORTERIA | Solo lectura, supervisión y filtros |

## Stack
- **Frontend:** Next.js 14+ (App Router), Tailwind CSS, Framer Motion
- **Backend:** Fastify, Prisma, PostgreSQL
- **Auth:** JWT + refresh tokens, bcrypt, RBAC
- **Seguridad:** rate limiting, helmet, CORS, aislamiento multi-tenant

## Setup rápido

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# Base de datos
npm run db:push
npm run db:seed

# Desarrollo
npm run dev
```

## Credenciales demo

| Rol | Email | Contraseña |
|-----|-------|-----------|
| Superadmin | superadmin@domux.app | DemoDomux2026* |
| Admin | admin@altosdomux.com | DemoDomux2026* |
| Portería | porteria@altosdomux.com | DemoDomux2026* |
| Residente | residente@altosdomux.com | DemoDomux2026* |

> ⚠️ Ambiente demostrativo. Los textos legales deben ser revisados por asesoría jurídica antes de uso productivo.
