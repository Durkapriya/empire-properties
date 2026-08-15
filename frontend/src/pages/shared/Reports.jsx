import { useEffect, useState } from 'react';
import { reportService } from '../../services/reportService';
import { useAuth } from '../../contexts/AuthContext';
import StatCard from '../../components/dashboard/StatCard';

export default function Reports() {
  const { role } = useAuth();
  const [revenue, setRevenue] = useState(null);
  const [conversion, setConversion] = useState(null);

  useEffect(() => {
    reportService.revenue().then((res) => setRevenue(res.data));
    reportService.leadConversion().then((res) => setConversion(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold text-secondary mb-4">
        {role === 'owner' ? 'Company Reports' : role === 'teamLeader' ? 'Team Reports' : 'My Performance'}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Revenue" value={`₹${(revenue?.totalRevenue || 0).toLocaleString('en-IN')}`} />
        <StatCard label="Properties Sold" value={revenue?.totalPropertiesSold ?? '—'} />
        <StatCard label="Total Leads" value={conversion?.totalLeads ?? '—'} />
        <StatCard label="Conversion Rate" value={`${(conversion?.conversionRate ?? 0).toFixed(1)}%`} accent="secondary" />
      </div>
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-semibold mb-2">Leads by Status</h3>
        <ul className="text-sm space-y-1">
          {conversion && Object.entries(conversion.byStatus).map(([status, count]) => (
            <li key={status} className="flex justify-between border-b py-1">
              <span className="capitalize">{status}</span><span className="font-medium">{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
