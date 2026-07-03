import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../lib/prisma';

const visitorSchema = z.object({
  fullName: z.string().min(3),
  documentId: z.string().min(5),
  destination: z.string().min(3),
  type: z.enum(['VISITOR', 'DELIVERY', 'TECHNICIAN'])
});

export async function visitorRoutes(app: FastifyInstance) {
  app.get('/visitors', { preHandler: [(app as any).authenticate, (app as any).requireTenant] }, async (request) => {
    const tenantId = (request as any).authUser.tenantId;
    return prisma.visitor.findMany({ where: { tenantId }, orderBy: { createdAt: 'desc' } });
  });

  app.post('/visitors', { preHandler: [(app as any).authenticate, (app as any).requireTenant] }, async (request, reply) => {
    const result = visitorSchema.safeParse(request.body);
    if (!result.success) return reply.code(400).send({ message: 'Payload inválido', issues: result.error.issues });

    const tenantId = (request as any).authUser.tenantId;
    const visitor = await prisma.visitor.create({ data: { ...result.data, tenantId, status: 'AUTHORIZED' } });
    await prisma.auditLog.create({ data: { tenantId, userId: (request as any).authUser.sub, action: 'VISITOR_CREATED', entity: 'VISITOR', metadata: visitor as any } });
    return reply.code(201).send(visitor);
  });
}
