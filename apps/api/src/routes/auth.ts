import { FastifyInstance } from 'fastify';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../lib/prisma';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export async function authRoutes(app: FastifyInstance) {
  app.post('/auth/login', async (request, reply) => {
    const result = loginSchema.safeParse(request.body);
    if (!result.success) {
      return reply.code(400).send({ message: 'Payload inválido', issues: result.error.issues });
    }

    const user = await prisma.user.findUnique({ where: { email: result.data.email } });
    if (!user) return reply.code(401).send({ message: 'Credenciales inválidas' });

    const valid = await bcrypt.compare(result.data.password, user.passwordHash);
    if (!valid) return reply.code(401).send({ message: 'Credenciales inválidas' });

    const payload = { sub: user.id, email: user.email, role: user.role, tenantId: user.tenantId };
    const accessToken = await reply.jwtSign(payload, { expiresIn: '15m' });
    const refreshToken = await app.jwt.sign(payload, { expiresIn: '7d' });

    await prisma.user.update({ where: { id: user.id }, data: { refreshToken } });
    await prisma.auditLog.create({ data: { userId: user.id, tenantId: user.tenantId ?? undefined, action: 'LOGIN_SUCCESS', entity: 'AUTH' } });

    return { accessToken, refreshToken, user: payload };
  });

  app.post('/auth/refresh', async (request, reply) => {
    const bodySchema = z.object({ refreshToken: z.string().min(10) });
    const result = bodySchema.safeParse(request.body);
    if (!result.success) return reply.code(400).send({ message: 'Token inválido' });

    try {
      const decoded = await app.jwt.verify(result.data.refreshToken);
      const user = await prisma.user.findFirst({ where: { id: (decoded as any).sub, refreshToken: result.data.refreshToken } });
      if (!user) return reply.code(401).send({ message: 'Refresh token inválido' });

      const payload = { sub: user.id, email: user.email, role: user.role, tenantId: user.tenantId };
      const accessToken = await reply.jwtSign(payload, { expiresIn: '15m' });
      return { accessToken };
    } catch {
      return reply.code(401).send({ message: 'Refresh token expirado o corrupto' });
    }
  });
}
