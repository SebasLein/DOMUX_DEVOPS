import 'fastify';

declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (request: any, reply: any) => Promise<any>;
    requireTenant: (request: any, reply: any) => Promise<any>;
  }
}
