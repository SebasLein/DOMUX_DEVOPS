# Análisis maestro DOMUX v4

## 1. Síntesis ejecutiva
DOMUX ya tiene una base funcional y conceptual muy fuerte: SaaS multi-tenant, portería, paquetes, PQRS, comunicados, notificaciones, auditoría, PWA, RBAC, estructura del conjunto y reglas de seguridad/transversalidad.

La v4 debe enfocarse en cerrar cinco brechas principales:

1. **Brecha corporativa/comercial**
   - faltan footer institucional, contacto, soporte, copyright, páginas legales y señales de confianza.
2. **Brecha de experiencia por rol**
   - los perfiles no siempre muestran exactamente lo que requieren en operación real.
3. **Brecha de superadmin SaaS**
   - falta una experiencia de crear, activar/desactivar, monitorear y entender tenants con claridad.
4. **Brecha de cumplimiento visible**
   - existe base documental de seguridad, habeas data, continuidad y aceptación segura, pero falta reflejarlo en el producto.
5. **Brecha de percepción premium**
   - el producto debe sentirse como startup SaaS seria, no solo como demo técnica.

## 2. Qué debe cambiar sí o sí

### 2.1 Landing page
- Hero más ejecutivo y orientado a valor.
- Sección de problemas reales del sector.
- Sección de módulos clave.
- Barra de confianza: multi-tenant, auditoría, seguridad por roles, PWA móvil, cumplimiento de datos.
- Bloque de CTA para demo.
- Footer corporativo completo con enlaces legales y soporte.
- Aviso de demo institucional/académica pero con tono premium.

### 2.2 Login
- Aviso visible: demo de validación institucional / entorno demostrativo.
- Bloque de soporte y canales de contacto.
- Credenciales demo si aplica.
- Mensaje de seguridad y privacidad.

### 2.3 Superadmin
Debe dejar de sentirse vacío y pasar a ser una consola real de plataforma SaaS:
- listado de tenants
- alta rápida de tenant
- estado activo/inactivo
- plan del tenant
- módulos habilitados
- salud básica
- incidentes recientes
- onboarding checklist
- branding y configuración base

### 2.4 Experiencia por rol

#### Superadmin
- tenants, salud, planes, módulos, activación/desactivación, auditoría de plataforma.

#### Admin de unidad
- usuarios/roles del tenant
- estructura de la unidad
- PQRS
- comunicados
- reglas por unidad
- auditoría local
- cumplimiento visible (retención, aviso datos, políticas)

#### Guardia
- accesos rápidos: visita, vehículo, paquete
- lista de pendientes
- aprobaciones pendientes
- hoy en portería
- indicadores mínimos operativos
- tiempos cortos + UI móvil fuerte

#### Residente/propietario
- hogar
- autorizaciones pendientes
- paquetes
- comunicados
- PQRS
- reservas / pagos según módulo habilitado
- soporte

#### Arrendatario
- igual que residente, pero con restricciones por vigencia
- banner de vigencia / gracia / vencimiento cuando aplique
- acceso solo a su hogar y a módulos permitidos

#### Supervisor de portería (si se incluye)
- solo lectura
- flujo de supervisión y filtros
- actividad por guardia
- visitas, vehicular, paquetes y PQRS en consulta

## 3. Enfoque legal/compliance visible dentro del producto
Se recomienda que DOMUX v4 muestre una capa de confianza y cumplimiento en interfaz:
- política de tratamiento de datos
- aviso de privacidad
- habeas data
- términos de uso
- cookies
- soporte
- contacto
- trazabilidad y auditoría
- medidas de seguridad declarativas
- clasificación demo / productivo

## 4. Orden recomendado de integración v4
1. Footer + legal pages + support/contact.
2. Landing page corporativa.
3. Login con aviso institucional + soporte.
4. Superadmin de tenants.
5. Ajuste fino dashboards por rol.
6. Visibilidad de cumplimiento/seguridad.
7. Hardening y checklists operativos.

## 5. Criterio de excelencia v4
La v4 se considera lograda si:
- parece una plataforma SaaS real y presentable ante cliente, jurado o stakeholder;
- cada rol siente que el sistema fue diseñado para su contexto;
- el superadmin puede entender y operar el modelo SaaS;
- la landing transmite confianza, operación y cumplimiento;
- la capa legal y de soporte deja de sentirse improvisada.
