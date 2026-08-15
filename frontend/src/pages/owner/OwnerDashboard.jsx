import { useEffect, useState } from 'react';
import { propertyService } from '../../services/propertyService';
import { employeeService } from '../../services/employeeService';
import { leadService } from '../../services/leadService';
import { reportService } from '../../services/reportService';
import StatCard from '../../components/dashboard/StatCard';
import RevenueChart from '../../components/dashboard/RevenueChart';
import PropertyStatusChart from '../../components/dashboard/PropertyStatusChart';

export default function OwnerDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      propertyService.list(),
      employeeService.list(),
      leadService.list(),
      reportService.revenue(),
    ])
      .then(([props, emps, leads, revenue]) => {
        const properties = props.data;
        setStats({
          total: properties.length,
          available: properties.filter((p) => p.status === 'available').length,
          booked: properties.filter((p) => p.status === 'booked').length,
          sold: properties.filter((p) => p.status === 'sold').length,
          employees: emps.data.length,
          leads: leads.data.length,
          revenue: revenue.data.totalRevenue,
        });
      })
      .catch(() => setError('Could not load dashboard data. Check your connection and try again.'));
  }, []);

  if (error) return <p className="text-danger">{error}</p>;
  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold text-secondary mb-4">Owner Dashboard</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Revenue" value={`₹${stats.revenue.toLocaleString('en-IN')}`} accent="secondary" />
        <StatCard label="Total Properties" value={stats.total} />
        <StatCard label="Total Employees" value={stats.employees} />
        <StatCard label="Total Leads" value={stats.leads} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RevenueChart labels={['Jan', 'Feb', 'Mar', 'Apr', 'May']} data={[0, 0, 0, 0, stats.revenue]} />
        <PropertyStatusChart available={stats.available} booked={stats.booked} sold={stats.sold} />
      </div>
    </div>
  );
}