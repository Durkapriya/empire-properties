const { auth, db } = require('../config/firebaseAdmin');

/**
 * Creates a new employee account (Owner-only action).
 * Creates a Firebase Auth user + a corresponding /employees Firestore doc.
 */
async function createEmployee(req, res, next) {
  try {
    const { name, email, password, phone, designation, role, reportingManagerId, photoUrl } = req.body;

    const userRecord = await auth.createUser({ email, password, displayName: name });

    const employeeDoc = {
      employeeId: userRecord.uid,
      name,
      email,
      phone,
      designation,
      role, // 'owner' | 'teamLeader' | 'salesEmployee'
      reportingManagerId: reportingManagerId || null,
      status: 'active',
      joiningDate: new Date().toISOString(),
      photoUrl: photoUrl || null,
    };

    await db.collection('employees').doc(userRecord.uid).set(employeeDoc);

    res.status(201).json({ success: true, data: employeeDoc });
  } catch (err) {
    next(err);
  }
}

/**
 * Returns the currently authenticated user's profile.
 * (Actual login/token issuance happens client-side via Firebase Auth SDK;
 * this endpoint just confirms identity + returns role/profile info.)
 */
async function getProfile(req, res, next) {
  try {
    res.json({ success: true, data: req.user });
  } catch (err) {
    next(err);
  }
}

async function updatePassword(req, res, next) {
  try {
    const { newPassword } = req.body;
    await auth.updateUser(req.user.uid, { password: newPassword });
    res.json({ success: true, message: 'Password updated' });
  } catch (err) {
    next(err);
  }
}

module.exports = { createEmployee, getProfile, updatePassword };
