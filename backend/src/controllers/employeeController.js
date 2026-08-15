const { db, auth } = require('../config/firebaseAdmin');

const COLLECTION = 'employees';

async function listEmployees(req, res, next) {
  try {
    let query = db.collection(COLLECTION);
    if (req.scope.type === 'team') query = query.where('reportingManagerId', '==', req.scope.teamLeaderId);
    const snapshot = await query.get();
    const employees = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    res.json({ success: true, count: employees.length, data: employees });
  } catch (err) {
    next(err);
  }
}

async function getEmployee(req, res, next) {
  try {
    const doc = await db.collection(COLLECTION).doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ success: false, message: 'Employee not found' });
    res.json({ success: true, data: { id: doc.id, ...doc.data() } });
  } catch (err) {
    next(err);
  }
}

async function updateEmployee(req, res, next) {
  try {
    const ref = db.collection(COLLECTION).doc(req.params.id);
    await ref.update(req.body);
    res.json({ success: true, message: 'Employee updated' });
  } catch (err) {
    next(err);
  }
}

async function deactivateEmployee(req, res, next) {
  try {
    await db.collection(COLLECTION).doc(req.params.id).update({ status: 'inactive' });
    await auth.updateUser(req.params.id, { disabled: true });
    res.json({ success: true, message: 'Employee deactivated' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listEmployees, getEmployee, updateEmployee, deactivateEmployee };
