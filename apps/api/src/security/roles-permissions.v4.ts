export type DomuxRole =
  | 'SUPERADMIN'
  | 'ADMIN_UNIDAD'
  | 'GUARDIA'
  | 'RESIDENTE'
  | 'ARRENDATARIO'
  | 'SUPERVISOR_PORTERIA';

export type DomuxPermission =
  | 'tenant.create'
  | 'tenant.read'
  | 'tenant.update'
  | 'tenant.activate'
  | 'user.manage'
  | 'structure.manage'
  | 'visits.operate'
  | 'visits.approve.own-home'
  | 'vehicle.operate'
  | 'packages.operate'
  | 'pqrs.create.own'
  | 'pqrs.manage'
  | 'announcements.publish'
  | 'announcements.read'
  | 'notifications.read.own'
  | 'audit.read.platform'
  | 'audit.read.tenant'
  | 'operations.read.monitor';

export const rolePermissions: Record<DomuxRole, DomuxPermission[]> = {
  SUPERADMIN: [
    'tenant.create',
    'tenant.read',
    'tenant.update',
    'tenant.activate',
    'audit.read.platform',
  ],
  ADMIN_UNIDAD: [
    'tenant.read',
    'user.manage',
    'structure.manage',
    'pqrs.manage',
    'announcements.publish',
    'announcements.read',
    'notifications.read.own',
    'audit.read.tenant',
  ],
  GUARDIA: [
    'visits.operate',
    'vehicle.operate',
    'packages.operate',
    'announcements.read',
    'notifications.read.own',
  ],
  RESIDENTE: [
    'visits.approve.own-home',
    'pqrs.create.own',
    'announcements.read',
    'notifications.read.own',
  ],
  ARRENDATARIO: [
    'visits.approve.own-home',
    'pqrs.create.own',
    'announcements.read',
    'notifications.read.own',
  ],
  SUPERVISOR_PORTERIA: [
    'announcements.read',
    'operations.read.monitor',
    'audit.read.tenant',
  ],
};

export function hasPermission(role: DomuxRole, permission: DomuxPermission) {
  return rolePermissions[role]?.includes(permission) ?? false;
}
