import { useAuth } from '../../contexts/AuthContext';
import DigitalCard from '../../components/visitingCard/DigitalCard';

export default function DigitalVisitingCardPage() {
  const { profile } = useAuth();
  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold text-secondary mb-4">My Digital Visiting Card</h2>
      <DigitalCard employee={profile} />
      <div className="flex gap-2 mt-4">
        <button className="bg-primary text-white px-4 py-2 rounded text-sm">Download PDF</button>
        <button className="bg-success text-white px-4 py-2 rounded text-sm">Share on WhatsApp</button>
      </div>
    </div>
  );
}
