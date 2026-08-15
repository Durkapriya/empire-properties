export default function StatCard({ label, value, accent = 'primary' }) {
  const accentBorder = { primary: 'border-primary', secondary: 'border-secondary' }[accent] || 'border-primary';
  const textColor = { primary: 'text-secondary', secondary: 'text-secondary' }[accent] || 'text-secondary';

  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 border-l-4 ${accentBorder}`}>
      <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{label}</p>
      <p className={`text-3xl font-bold ${textColor} mt-2`}>{value}</p>
    </div>
  );
}
