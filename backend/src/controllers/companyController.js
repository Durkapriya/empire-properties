const { db } = require('../config/firebaseAdmin');

const DOC_PATH = ['settings', 'company'];

async function getCompanyDetails(req, res, next) {
  try {
    const doc = await db.collection(DOC_PATH[0]).doc(DOC_PATH[1]).get();
    res.json({ success: true, data: doc.exists ? doc.data() : {} });
  } catch (err) {
    next(err);
  }
}

async function updateCompanyDetails(req, res, next) {
  try {
    await db.collection(DOC_PATH[0]).doc(DOC_PATH[1]).set(req.body, { merge: true });
    res.json({ success: true, message: 'Company details updated' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getCompanyDetails, updateCompanyDetails };
