import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

export default function RevenueChart({ labels = [], data = [] }) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="font-semibold text-secondary mb-2">Revenue Trend</h3>
      <Line
        data={{
          labels,
          datasets: [{ label: 'Revenue (₹)', data, borderColor: '#D4A017', backgroundColor: '#D4A017', tension: 0.3 }],
        }}
        options={{
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: '#CBD5E1' }, grid: { color: '#262B52' } },
            y: { ticks: { color: '#CBD5E1' }, grid: { color: '#262B52' } },
          },
        }}
      />
    </div>
  );
}
