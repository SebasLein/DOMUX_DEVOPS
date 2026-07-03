import { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma';

export async function packageRoutes(app: FastifyInstance) {
  app.get('/packages', { preHandler: [(app as any).authenticate, (app as any).requireTenant] }, async (request) => {
    const tenantId = (request as any).authUser.tenantId;
    return prisma.package.findMany({ where: { tenantId }, orderBy: { createdAt: 'desc' } });
  });
}
