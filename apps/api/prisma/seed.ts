import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Domux123*', 10);

  const tenant = await prisma.tenant.upsert({
    where: { slug: 'altos-domux' },
    update: {},
    create: { name: 'Altos de DOMUX', slug: 'altos-domux' }
  });

  const users = [
    { name: 'DOMUX Superadmin', email: 'superadmin@domux.app', role: Role.SUPERADMIN, tenantId: null },
    { name: 'Laura Admin', email: 'admin@altosdomux.com', role: Role.ADMIN, tenantId: tenant.id },
    { name: 'Carlos Portería', email: 'porteria@altosdomux.com', role: Role.GATEKEEPER, tenantId: tenant.id },
    { name: 'Sara Residente', email: 'residente@altosdomux.com', role: Role.RESIDENT, tenantId: tenant.id, unit: 'T1-1204' }
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: { passwordHash, role: user.role, tenantId: user.tenantId ?? undefined },
      create: { ...user, passwordHash }
    });
  }

  await prisma.visitor.createMany({
    data: [
      { tenantId: tenant.id, fullName: 'Andrés Mateus', documentId: '10293847', destination: 'T1-1204', type: 'VISITOR', status: 'AUTHORIZED' },
      { tenantId: tenant.id, fullName: 'Paula Gómez', documentId: '11335577', destination: 'T2-804', type: 'DELIVERY', status: 'PENDING' }
    ],
    skipDuplicates: true
  });

  await prisma.package.createMany({
    data: [
      { tenantId: tenant.id, unit: 'T1-1204', recipient: 'Sara Residente', status: 'PENDING' },
      { tenantId: tenant.id, unit: 'T2-804', recipient: 'Familia Ramírez', status: 'DELIVERED' }
    ],
    skipDuplicates: true
  });

  await prisma.notice.create({
    data: {
      tenantId: tenant.id,
      title: 'Mantenimiento preventivo',
      body: 'El jueves a las 8:00 a. m. se realizará mantenimiento del sistema hidráulico.'
    }
  }).catch(() => null);

  console.log('Seed completado');
}

main().finally(async () => prisma.$disconnect());
