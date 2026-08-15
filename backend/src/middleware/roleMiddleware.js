/**
 * Restricts a route to a set of allowed roles.
 * Usage: router.get('/x', authenticate, requireRole('owner', 'teamLeader'), handler)
 */
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: 'Insufficient permissions for this action' });
    }
    next();
  };
}

/**
 * Scopes a request to data the caller is allowed to see, based on role hierarchy:
 * - owner: sees everything
 * - teamLeader: sees own team's data (teamLeaderId === req.user.uid)
 * - salesEmployee: sees only their own data (assignedEmployeeId === req.user.uid)
 * Attaches a `scope` object to req that controllers use when building Firestore queries.
 */
function applyDataScope(req, res, next) {
  const { role, uid } = req.user;

  if (role === 'owner') {
    req.scope = { type: 'all' };
  } else if (role === 'teamLeader') {
    req.scope = { type: 'team', teamLeaderId: uid };
  } else {
    req.scope = { type: 'self', employeeId: uid };
  }

  next();
}

module.exports = { requireRole, applyDataScope };
