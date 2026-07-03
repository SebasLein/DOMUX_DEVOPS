export const domuxV4Guidelines = {
  sessionTimeoutMinutesByRole: {
    SUPERADMIN: 20,
    ADMIN_UNIDAD: 20,
    GUARDIA: 10,
    RESIDENTE: 30,
    ARRENDATARIO: 30,
    SUPERVISOR_PORTERIA: 15,
  },
  minimumPasswordLength: 12,
  lockout: {
    attempts: 5,
    withinMinutes: 10,
    lockMinutes: 15,
  },
  backupPolicy: {
    dailyRetentionDays: 30,
    weeklyRetentionMonths: 6,
    preDeployRetentionDays: 90,
  },
  continuity: {
    authRtoMinutes: 30,
    authRpoMinutes: 15,
    gateOperationsRtoMinutes: 60,
    gateOperationsRpoMinutes: 15,
  },
};
