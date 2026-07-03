import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import './types';
import { config } from './config';
import authPlugin from './plugins/auth';
import multiTenantPlugin from './plugins/multiTenant';
import { healthRoutes } from './routes/health';
import { authRoutes } from './routes/auth';
import { dashboardRoutes } from './routes/dashboard';
import { visitorRoutes } from './routes/visitors';
import { packageRoutes } from './routes/packages';

const app = Fastify({ logger: true });

async function build() {
  await app.register(cors, { origin: config.webUrl, credentials: true });
  await app.register(helmet, { contentSecurityPolicy: false });
  await app.register(rateLimit, { max: 150, timeWindow: '1 minute' });
  await app.register(swagger, {
    openapi: {
      info: { title: 'DOMUX API', version: '0.1.0' }
    }
  });
  await app.register(swaggerUi, { routePrefix: '/docs' });
  await app.register(authPlugin);
  await app.register(multiTenantPlugin);

  await healthRoutes(app);
  await authRoutes(app);
  await dashboardRoutes(app);
  await visitorRoutes(app);
  await packageRoutes(app);

  app.get('/', async () => ({ service: 'DOMUX API', status: 'up' }));
  return app;
}

build().then(() => {
  app.listen({ port: config.port, host: '0.0.0.0' }).then(() => {
    console.log(`API on http://localhost:${config.port}`);
  });
});
