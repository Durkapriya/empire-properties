const { db } = require('../config/firebaseAdmin');

/**
 * Writes an audit-trail entry to the /activityLogs collection.
 * Call this from controllers after sensitive actions (create/update/delete,
 * login, role changes, document access) for the Security > Activity Logs feature.
 */
async function logActivity({ userId, action, entity, entityId, details = {} }) {
  try {
    await db.collection('activityLogs').add({
      userId,
      action, // e.g. 'CREATE', 'UPDATE', 'DELETE', 'LOGIN'
      entity, // e.g. 'property', 'lead', 'employee'
      entityId,
      details,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    // Logging failures should never break the main request flow.
    console.error('Failed to write activity log:', err.message);
  }
}

module.exports = { logActivity };
