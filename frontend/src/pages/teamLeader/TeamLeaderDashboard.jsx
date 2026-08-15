import { useEffect, useState } from 'react';
import { employeeService } from '../../services/employeeService';
import { leadService } from '../../services/leadService';
import { propertyService } from '../../services/propertyService';
import { reportService } from '../../services/reportService';
import StatCard from '../../components/dashboard/StatCard';
import PropertyStatusChart from '../../components/dashboard/PropertyStatusChart';
import LeadStatusChart from '../../components/dashboard/LeadStatusChart';

export default function TeamLeaderDashboard() {
  const [stats, setStats] = useState(null);
  const [propStatus, setPropStatus] = useState({ available: 0, booked: 0, sold: 0 });
  const [byStatus, setByStatus] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([employeeService.list(), leadService.list(), propertyService.list(), reportService.leadConversion()])
      .then(([emps, leads, props, conversion]) => {
        const properties = props.data;
        setStats({
          teamSize: emps.data.length,
          totalLeads: leads.data.length,
          pendingFollowUps: leads.data.filter((l) => ['new', 'interested', 'follow-up'].includes(l.status)).length,
        });
        setPropStatus({
          available: properties.filter((p) => p.status === 'available').length,
          booked: properties.filter((p) => p.status === 'booked').length,
          sold: properties.filter((p) => p.status === 'sold').length,
        });
        setByStatus(conversion.data.byStatus || {});
      })
      .catch(() => setError('Could not load dashboard data. Check your connection and try again.'));
  }, []);

  if (error) return <p className="text-danger">{error}</p>;
  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold text-secondary mb-4">Team Leader Dashboard</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="My Team" value={stats.teamSize} />
        <StatCard label="Assigned Leads" value={stats.totalLeads} />
        <StatCard label="Pending Follow-ups" value={stats.pendingFollowUps} accent="secondary" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LeadStatusChart byStatus={byStatus} />
        <PropertyStatusChart available={propStatus.available} booked={propStatus.booked} sold={propStatus.sold} />
      </div>
    </div>
  );
}
