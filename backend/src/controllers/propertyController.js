const { db } = require('../config/firebaseAdmin');

const COLLECTION = 'properties';

async function listProperties(req, res, next) {
  try {
    const { type, status, minPrice, maxPrice, location, facing, dtcp, rera, sortBy } = req.query;

    let query = db.collection(COLLECTION);

    if (type) query = query.where('propertyType', '==', type);
    if (status) query = query.where('status', '==', status);
    if (location) query = query.where('location', '==', location);
    if (facing) query = query.where('facing', '==', facing);
    if (dtcp !== undefined) query = query.where('dtcpApproved', '==', dtcp === 'true');
    if (rera !== undefined) query = query.where('reraApproved', '==', rera === 'true');

    // Price range and full-text style filtering (area, popularity) are
    // applied in-memory after fetch since Firestore range queries only
    // support one inequality field at a time.
    const snapshot = await query.get();
    let properties = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));

    if (minPrice) properties = properties.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) properties = properties.filter((p) => p.price <= Number(maxPrice));

    const sorters = {
      latest: (a, b) => new Date(b.createdDate) - new Date(a.createdDate),
      priceLowHigh: (a, b) => a.price - b.price,
      priceHighLow: (a, b) => b.price - a.price,
      area: (a, b) => b.area - a.area,
      popular: (a, b) => (b.viewCount || 0) - (a.viewCount || 0),
    };
    if (sortBy && sorters[sortBy]) properties.sort(sorters[sortBy]);

    res.json({ success: true, count: properties.length, data: properties });
  } catch (err) {
    next(err);
  }
}

async function getProperty(req, res, next) {
  try {
    const doc = await db.collection(COLLECTION).doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ success: false, message: 'Property not found' });
    res.json({ success: true, data: { id: doc.id, ...doc.data() } });
  } catch (err) {
    next(err);
  }
}

async function createProperty(req, res, next) {
  try {
    const now = new Date().toISOString();
    const payload = {
      ...req.body,
      status: req.body.status || 'available',
      addedBy: req.user.uid,
      createdDate: now,
      updatedDate: now,
      photos: req.body.photos || [],
    };
    const ref = await db.collection(COLLECTION).add(payload);
    res.status(201).json({ success: true, data: { id: ref.id, ...payload } });
  } catch (err) {
    next(err);
  }
}

async function updateProperty(req, res, next) {
  try {
    const ref = db.collection(COLLECTION).doc(req.params.id);
    await ref.update({ ...req.body, updatedDate: new Date().toISOString() });
    const updated = await ref.get();
    res.json({ success: true, data: { id: updated.id, ...updated.data() } });
  } catch (err) {
    next(err);
  }
}

async function deleteProperty(req, res, next) {
  try {
    await db.collection(COLLECTION).doc(req.params.id).delete();
    res.json({ success: true, message: 'Property deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listProperties, getProperty, createProperty, updateProperty, deleteProperty };
