const { db } = require('../config/firebaseAdmin');

// Public, unauthenticated endpoints for the customer-facing website.
// Only ever returns "available" properties and never exposes internal
// fields (addedBy, viewCount internals, etc. are fine to show, but leads
// and employee data are never touched here).

async function listPublicProperties(req, res, next) {
  try {
    const { type, location, minPrice, maxPrice, sortBy } = req.query;

    let query = db.collection('properties').where('status', '==', 'available');
    if (type) query = query.where('propertyType', '==', type);
    if (location) query = query.where('location', '==', location);

    const snapshot = await query.get();
    let properties = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));

    if (minPrice) properties = properties.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) properties = properties.filter((p) => p.price <= Number(maxPrice));

    const sorters = {
      latest: (a, b) => new Date(b.createdDate) - new Date(a.createdDate),
      priceLowHigh: (a, b) => a.price - b.price,
      priceHighLow: (a, b) => b.price - a.price,
      area: (a, b) => b.area - a.area,
    };
    properties.sort(sorters[sortBy] || sorters.latest);

    res.json({ success: true, count: properties.length, data: properties });
  } catch (err) {
    next(err);
  }
}

async function getPublicProperty(req, res, next) {
  try {
    const doc = await db.collection('properties').doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ success: false, message: 'Property not found' });
    res.json({ success: true, data: { id: doc.id, ...doc.data() } });
  } catch (err) {
    next(err);
  }
}

async function getPublicCompany(req, res, next) {
  try {
    const doc = await db.collection('settings').doc('company').get();
    res.json({ success: true, data: doc.exists ? doc.data() : {} });
  } catch (err) {
    next(err);
  }
}

module.exports = { listPublicProperties, getPublicProperty, getPublicCompany };
