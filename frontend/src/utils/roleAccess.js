// Central place for role-based route/UI permission checks.
export const ROLES = {
  OWNER: 'owner',
  TEAM_LEADER: 'teamLeader',
  SALES_EMPLOYEE: 'salesEmployee',
};

export function canAccess(role, allowedRoles) {
  return allowedRoles.includes(role);
}

export function canAddProperty(role) {
  return role === ROLES.OWNER || role === ROLES.TEAM_LEADER || role === ROLES.SALES_EMPLOYEE;
}

export function canEditProperty(role) {
  return role === ROLES.OWNER || role === ROLES.TEAM_LEADER;
}

export function canDeleteProperty(role) {
  return role === ROLES.OWNER;
}

export function canManageEmployees(role) {
  return role === ROLES.OWNER || role === ROLES.TEAM_LEADER;
}
