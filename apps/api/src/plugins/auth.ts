import fp from 'fastify-plugin';
import jwt from '@fastify/jwt';
import { config } from '../config';

export default fp(async (app) => {
  await app.register(jwt, { secret: config.accessSecret });

  app.decorate('authenticate', async (request: any, reply: any) => {
    try {
      await request.jwtVerify();
      request.authUser = request.user as any;
    } catch {
      return reply.code(401).send({ message: 'No autorizado' });
    }
  });
});
