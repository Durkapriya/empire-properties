const { db } = require('../config/firebaseAdmin');

const COLLECTION = 'leads';

// Builds a Firestore query scoped to the caller's role (owner/teamLeader/salesEmployee)
function scopedQuery(scope) {
  let query = db.collection(COLLECTION);
  if (scope.type === 'team') query = query.where('assignedTeamLeaderId', '==', scope.teamLeaderId);
  if (scope.type === 'self') query = query.where('assignedEmployeeId', '==', scope.employeeId);
  return query;
}

async function listLeads(req, res, next) {
  try {
    const { status } = req.query;
    let query = scopedQuery(req.scope);
    if (status) query = query.where('status', '==', status);
    const snapshot = await query.get();
    const leads = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    res.json({ success: true, count: leads.length, data: leads });
  } catch (err) {
    next(err);
  }
}

async function getLead(req, res, next) {
  try {
    const doc = await db.collection(COLLECTION).doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ success: false, message: 'Lead not found' });
    res.json({ success: true, data: { id: doc.id, ...doc.data() } });
  } catch (err) {
    next(err);
  }
}

async function createLead(req, res, next) {
  try {
    const payload = {
      ...req.body,
      status: req.body.status || 'new',
      createdBy: req.user.uid,
      createdDate: new Date().toISOString(),
      timeline: [
        { event: 'Lead created', by: req.user.uid, at: new Date().toISOString() },
      ],
    };
    const ref = await db.collection(COLLECTION).add(payload);
    res.status(201).json({ success: true, data: { id: ref.id, ...payload } });
  } catch (err) {
    next(err);
  }
}

async function updateLeadStatus(req, res, next) {
  try {
    const { status, note } = req.body;
    const ref = db.collection(COLLECTION).doc(req.params.id);
    const doc = await ref.get();
    if (!doc.exists) return res.status(404).json({ success: false, message: 'Lead not found' });

    const timeline = doc.data().timeline || [];
    timeline.push({ event: `Status changed to ${status}`, note, by: req.user.uid, at: new Date().toISOString() });

    await ref.update({ status, timeline, updatedDate: new Date().toISOString() });
    res.json({ success: true, message: 'Lead updated' });
  } catch (err) {
    next(err);
  }
}

async function addFollowUp(req, res, next) {
  try {
    const { nextFollowUpDate, notes, channel } = req.body; // channel: call | whatsapp | sms | email | meeting
    const ref = db.collection(COLLECTION).doc(req.params.id);
    const doc = await ref.get();
    if (!doc.exists) return res.status(404).json({ success: false, message: 'Lead not found' });

    const timeline = doc.data().timeline || [];
    timeline.push({ event: 'Follow-up logged', channel, notes, by: req.user.uid, at: new Date().toISOString() });

    await ref.update({ nextFollowUpDate, timeline });
    res.json({ success: true, message: 'Follow-up recorded' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listLeads, getLead, createLead, updateLeadStatus, addFollowUp };
