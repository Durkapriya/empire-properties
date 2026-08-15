const STATUS_COLORS = {
  new: 'bg-blue-100 text-blue-700', interested: 'bg-purple-100 text-purple-700',
  'follow-up': 'bg-yellow-100 text-yellow-700', 'site-visit': 'bg-orange-100 text-orange-700',
  negotiation: 'bg-indigo-100 text-indigo-700', booked: 'bg-green-100 text-green-700',
  sold: 'bg-emerald-100 text-emerald-700', rejected: 'bg-red-100 text-red-700',
};

export default function LeadCard({ lead, onClick }) {
  return (
    <div onClick={onClick} className="bg-white p-4 rounded-lg shadow hover:shadow-md cursor-pointer flex justify-between items-center">
      <div>
        <h4 className="font-semibold">{lead.customerName}</h4>
        <p className="text-xs text-gray-500">{lead.phone} · Budget ₹{Number(lead.budget || 0).toLocaleString('en-IN')}</p>
      </div>
      <span className={`text-xs px-2 py-1 rounded ${STATUS_COLORS[lead.status] || 'bg-gray-100'}`}>{lead.status}</span>
    </div>
  );
}
