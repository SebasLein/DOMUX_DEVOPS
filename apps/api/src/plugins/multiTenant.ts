import fp from 'fastify-plugin';

export default fp(async (app) => {
  app.decorate('requireTenant', async (request: any, reply: any) => {
    if (!request.authUser?.tenantId && request.authUser?.role !== 'SUPERADMIN') {
      return reply.code(403).send({ message: 'Tenant requerido' });
    }
  });
});
