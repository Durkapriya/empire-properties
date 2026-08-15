import { useState } from 'react';

export default function LeadForm({ properties = [], onSubmit }) {
  const [form, setForm] = useState({ customerName: '', phone: '', email: '', budget: '', interestedPropertyId: '', leadSource: '', notes: '' });
  const update = (f, v) => setForm((s) => ({ ...s, [f]: v }));

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit({ ...form, budget: Number(form.budget) }); }}
      className="grid grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow">
      <input className="border rounded px-3 py-2" placeholder="Customer Name" value={form.customerName} onChange={(e) => update('customerName', e.target.value)} required />
      <input className="border rounded px-3 py-2" placeholder="Phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} required />
      <input className="border rounded px-3 py-2" placeholder="Email" value={form.email} onChange={(e) => update('email', e.target.value)} />
      <input className="border rounded px-3 py-2" type="number" placeholder="Budget" value={form.budget} onChange={(e) => update('budget', e.target.value)} />
      <select className="border rounded px-3 py-2" value={form.interestedPropertyId} onChange={(e) => update('interestedPropertyId', e.target.value)}>
        <option value="">Interested Property</option>
        {properties.map((p) => <option key={p.id} value={p.id}>{p.propertyName}</option>)}
      </select>
      <input className="border rounded px-3 py-2" placeholder="Lead Source" value={form.leadSource} onChange={(e) => update('leadSource', e.target.value)} />
      <textarea className="border rounded px-3 py-2 col-span-2" placeholder="Notes" value={form.notes} onChange={(e) => update('notes', e.target.value)} />
      <button type="submit" className="col-span-2 bg-primary text-white rounded py-2 font-medium">Add Lead</button>
    </form>
  );
}
