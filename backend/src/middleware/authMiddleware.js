const { auth, db } = require('../config/firebaseAdmin');

/**
 * Verifies the Firebase ID token sent in the Authorization header
 * (format: "Bearer <idToken>") and attaches the decoded user + Firestore
 * employee profile to req.user.
 */
async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.split(' ')[1] : null;

    if (!token) {
      return res.status(401).json({ success: false, message: 'No auth token provided' });
    }

    const decoded = await auth.verifyIdToken(token);

    const employeeSnap = await db.collection('employees').doc(decoded.uid).get();
    if (!employeeSnap.exists) {
      return res.status(403).json({ success: false, message: 'No employee profile found for this account' });
    }

    req.user = {
      uid: decoded.uid,
      email: decoded.email,
      ...employeeSnap.data(),
    };

    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token', error: err.message });
  }
}

module.exports = { authenticate };
