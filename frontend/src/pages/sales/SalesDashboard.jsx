import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { leadService } from '../../services/leadService';
import { reportService } from '../../services/reportService';
import StatCard from '../../components/dashboard/StatCard';
import LeadStatusChart from '../../components/dashboard/LeadStatusChart';
import LeadCard from '../../components/leads/LeadCard';
import { useAuth } from '../../contexts/AuthContext';

export default function SalesDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [byStatus, setByStatus] = useState({});
  const [recentLeads, setRecentLeads] = useState([]);

  useEffect(() => {
    Promise.all([leadService.list(), reportService.performance(user?.uid), reportService.leadConversion()]).then(
      ([leads, perf, conversion]) => {
        const today = new Date().toDateString();
        setStats({
          myLeads: leads.data.length,
          todayFollowUps: leads.data.filter((l) => l.nextFollowUpDate && new Date(l.nextFollowUpDate).toDateString() === today).length,
          mySales: perf.data.totalSold,
          revenue: perf.data.revenue,
        });
        setByStatus(conversion.data.byStatus || {});
        setRecentLeads(
          [...leads.data]
            .sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate))
            .slice(0, 5)
        );
      }
    );
  }, [user]);

  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold text-secondary mb-4">My Dashboard</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatCard label="My Leads" value={stats.myLeads} />
        <StatCard label="Today's Follow-ups" value={stats.todayFollowUps} accent="secondary" />
        <StatCard label="My Sales" value={stats.mySales} />
        <StatCard label="My Revenue" value={`₹${stats.revenue.toLocaleString('en-IN')}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LeadStatusChart byStatus={byStatus} />
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-secondary mb-3">Recent Leads</h3>
          {recentLeads.length === 0 ? (
            <p className="text-sm text-gray-400 py-6 text-center">No leads yet — add one to get started.</p>
          ) : (
            <div className="space-y-2">
              {recentLeads.map((l) => (
                <LeadCard key={l.id} lead={l} onClick={() => navigate(`/leads/${l.id}`)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
