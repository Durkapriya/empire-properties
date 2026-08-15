import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { leadService } from '../../services/leadService';
import LeadCard from '../../components/leads/LeadCard';

export default function LeadList() {
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    leadService.list(statusFilter ? { status: statusFilter } : {}).then((res) => setLeads(res.data));
  }, [statusFilter]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-secondary">Leads</h2>
        <button onClick={() => navigate('/leads/new')} className="bg-secondary text-primary px-4 py-2 rounded font-medium">+ Add Lead</button>
      </div>
      <select className="border rounded px-3 py-2 mb-4 text-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="">All Status</option>
        {['new', 'interested', 'follow-up', 'site-visit', 'negotiation', 'booked', 'sold', 'rejected'].map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <div className="space-y-3">
        {leads.map((l) => <LeadCard key={l.id} lead={l} onClick={() => navigate(`/leads/${l.id}`)} />)}
        {leads.length === 0 && <p className="text-gray-500">No leads found.</p>}
      </div>
    </div>
  );
}
