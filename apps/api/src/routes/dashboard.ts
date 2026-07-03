import { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma';

export async function dashboardRoutes(app: FastifyInstance) {
  app.get('/dashboard/summary', { preHandler: [(app as any).authenticate] }, async (request, reply) => {
    const authUser = (request as any).authUser;
    const tenantId = authUser.tenantId;

    if (authUser.role === 'SUPERADMIN') {
      const [tenants, users, audits] = await Promise.all([
        prisma.tenant.count(),
        prisma.user.count(),
        prisma.auditLog.count()
      ]);
      return { scope: 'global', tenants, users, audits };
    }

    if (!tenantId) return reply.code(403).send({ message: 'Tenant requerido' });

    const [visitors, packagesCount, notices, audits] = await Promise.all([
      prisma.visitor.count({ where: { tenantId } }),
      prisma.package.count({ where: { tenantId } }),
      prisma.notice.count({ where: { tenantId } }),
      prisma.auditLog.count({ where: { tenantId } })
    ]);

    return { scope: 'tenant', visitors, packages: packagesCount, notices, audits };
  });
}
