import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { leadService } from '../../services/leadService';
import LeadTimeline from '../../components/leads/LeadTimeline';

const STATUSES = ['new', 'interested', 'follow-up', 'site-visit', 'negotiation', 'booked', 'sold', 'rejected'];

export default function LeadDetails() {
  const { id } = useParams();
  const [lead, setLead] = useState(null);
  const [note, setNote] = useState('');

  const load = () => leadService.get(id).then((res) => setLead(res.data));
  useEffect(() => { load(); }, [id]);

  const changeStatus = async (status) => {
    await leadService.updateStatus(id, status, note);
    setNote('');
    load();
  };

  if (!lead) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2 bg-white rounded-lg shadow p-4">
        <h2 className="text-xl font-bold text-secondary">{lead.customerName}</h2>
        <p className="text-sm text-gray-500">{lead.phone} · {lead.email}</p>
        <p className="text-sm mt-2">Budget: ₹{Number(lead.budget || 0).toLocaleString('en-IN')}</p>
        <p className="text-sm">Notes: {lead.notes || '—'}</p>
        <h3 className="font-semibold mt-6 mb-2">Timeline</h3>
        <LeadTimeline timeline={lead.timeline} />
      </div>
      <div className="bg-white rounded-lg shadow p-4 h-fit">
        <h3 className="font-semibold mb-2">Update Status</h3>
        <textarea className="border rounded w-full px-2 py-1 text-sm mb-2" placeholder="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
        <div className="flex flex-wrap gap-1">
          {STATUSES.map((s) => (
            <button key={s} onClick={() => changeStatus(s)} className="text-xs border rounded px-2 py-1 hover:bg-bg">{s}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
