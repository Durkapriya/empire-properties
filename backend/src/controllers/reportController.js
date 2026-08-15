const { db } = require('../config/firebaseAdmin');

// Aggregates revenue + sales counts from sold properties, scoped by role.
async function revenueReport(req, res, next) {
  try {
    let query = db.collection('properties').where('status', '==', 'sold');
    if (req.scope.type === 'team') query = query.where('addedBy', 'in', req.scope.teamMemberIds || [req.scope.teamLeaderId]);
    if (req.scope.type === 'self') query = query.where('addedBy', '==', req.scope.employeeId);

    const snapshot = await query.get();
    const sold = snapshot.docs.map((d) => d.data());
    const totalRevenue = sold.reduce((sum, p) => sum + (p.price || 0), 0);

    res.json({
      success: true,
      data: {
        totalRevenue,
        totalPropertiesSold: sold.length,
        averageSalePrice: sold.length ? totalRevenue / sold.length : 0,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function leadConversionReport(req, res, next) {
  try {
    let query = db.collection('leads');
    if (req.scope.type === 'team') query = query.where('assignedTeamLeaderId', '==', req.scope.teamLeaderId);
    if (req.scope.type === 'self') query = query.where('assignedEmployeeId', '==', req.scope.employeeId);

    const snapshot = await query.get();
    const leads = snapshot.docs.map((d) => d.data());
    const byStatus = leads.reduce((acc, l) => {
      acc[l.status] = (acc[l.status] || 0) + 1;
      return acc;
    }, {});

    const converted = byStatus.sold || 0;
    const conversionRate = leads.length ? (converted / leads.length) * 100 : 0;

    res.json({ success: true, data: { totalLeads: leads.length, byStatus, conversionRate } });
  } catch (err) {
    next(err);
  }
}

async function employeePerformanceReport(req, res, next) {
  try {
    const employeeId = req.params.employeeId || req.user.uid;
    const [leadsSnap, propsSnap] = await Promise.all([
      db.collection('leads').where('assignedEmployeeId', '==', employeeId).get(),
      db.collection('properties').where('addedBy', '==', employeeId).where('status', '==', 'sold').get(),
    ]);

    const leads = leadsSnap.docs.map((d) => d.data());
    const sold = propsSnap.docs.map((d) => d.data());
    const revenue = sold.reduce((sum, p) => sum + (p.price || 0), 0);

    res.json({
      success: true,
      data: {
        employeeId,
        totalLeads: leads.length,
        totalSold: sold.length,
        revenue,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { revenueReport, leadConversionReport, employeePerformanceReport };
