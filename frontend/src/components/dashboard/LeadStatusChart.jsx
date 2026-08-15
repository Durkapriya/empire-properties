import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

const STATUS_ORDER = ['new', 'interested', 'follow-up', 'site-visit', 'negotiation', 'booked', 'sold', 'rejected'];

export default function LeadStatusChart({ byStatus = {} }) {
  const labels = STATUS_ORDER.filter((s) => byStatus[s]);
  const data = labels.map((s) => byStatus[s]);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="font-semibold text-secondary mb-2">My Leads by Status</h3>
      {labels.length === 0 ? (
        <p className="text-sm text-gray-400 py-6 text-center">No leads yet.</p>
      ) : (
        <Bar
          data={{
            labels,
            datasets: [{ data, backgroundColor: '#D4A017', borderRadius: 4 }],
          }}
          options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { color: '#CBD5E1' }, grid: { color: '#262B52' } },
              y: { ticks: { color: '#CBD5E1', stepSize: 1 }, grid: { color: '#262B52' }, beginAtZero: true },
            },
          }}
        />
      )}
    </div>
  );
}
