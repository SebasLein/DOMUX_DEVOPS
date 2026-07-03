# Seguridad DOMUX

## Implementado
- JWT access tokens de corta duración.
- Refresh tokens rotables.
- RBAC por rol.
- Helmet.
- CORS restringido por `WEB_URL`.
- Rate limiting global.
- Validación Zod.
- Password hashing con bcrypt.
- Auditoría básica de login y acciones críticas.
- Variables de entorno fuera del repositorio.

## Recomendado para producción
- Rotación de secretos.
- Revocación persistente de refresh tokens.
- 2FA para perfiles administrativos.
- WAF/CDN.
- CSP estricta y nonce dinámico.
- SIEM centralizado y alertamiento.
