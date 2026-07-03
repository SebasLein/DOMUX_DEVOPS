import 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    authUser?: {
      sub: string;
      role: 'SUPERADMIN' | 'ADMIN' | 'GATEKEEPER' | 'RESIDENT';
      tenantId?: string | null;
      email: string;
    };
  }
}
