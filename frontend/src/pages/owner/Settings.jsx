import { useEffect, useState } from 'react';
import apiClient from '../../services/apiClient';

export default function Settings() {
  const [company, setCompany] = useState({
    companyName: 'Empire Properties',
    address: 'Nambikkai Munai Vazhagam, 2nd Floor, Suramangalam Main Road, Thiruvagoundanoor, Salem - 636 005',
    phone: '',
    email: 'empirepropertiesindia@gmail.com',
    website: 'www.empireproperties.co.in',
    gstNumber: '',
    reraNumber: '',
  });

  useEffect(() => {
    apiClient.get('/company').then((res) => setCompany((c) => ({ ...c, ...res.data.data })));
  }, []);

  const update = (f, v) => setCompany((c) => ({ ...c, [f]: v }));
  const save = async (e) => {
    e.preventDefault();
    await apiClient.put('/company', company);
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-secondary mb-4">Company Settings</h2>
      <form onSubmit={save} className="grid grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow max-w-2xl">
        <input className="border rounded px-3 py-2 col-span-2" placeholder="Company Name" value={company.companyName} onChange={(e) => update('companyName', e.target.value)} />
        <input className="border rounded px-3 py-2 col-span-2" placeholder="Address" value={company.address} onChange={(e) => update('address', e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="Phone" value={company.phone} onChange={(e) => update('phone', e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="Email" value={company.email} onChange={(e) => update('email', e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="Website" value={company.website} onChange={(e) => update('website', e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="GST Number" value={company.gstNumber} onChange={(e) => update('gstNumber', e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="RERA Number" value={company.reraNumber} onChange={(e) => update('reraNumber', e.target.value)} />
        <button type="submit" className="col-span-2 bg-primary text-white rounded py-2 font-medium">Save Settings</button>
      </form>
    </div>
  );
}
