import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PropertyStatusChart({ available = 0, booked = 0, sold = 0 }) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="font-semibold text-secondary mb-2">Property Status</h3>
      <Pie
        data={{
          labels: ['Available', 'Booked', 'Sold'],
          datasets: [{ data: [available, booked, sold], backgroundColor: ['#2E7D32', '#F59E0B', '#C62828'] }],
        }}
        options={{ plugins: { legend: { labels: { color: '#CBD5E1' } } } }}
      />
    </div>
  );
}
