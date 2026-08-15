import { useAuth } from '../../contexts/AuthContext';

export default function Profile() {
  const { profile } = useAuth();
  if (!profile) return <p>Loading...</p>;

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-md">
      <h2 className="text-xl font-bold text-secondary mb-4">My Profile</h2>
      <ul className="text-sm space-y-2">
        <li><strong>Name:</strong> {profile.name}</li>
        <li><strong>Email:</strong> {profile.email}</li>
        <li><strong>Phone:</strong> {profile.phone}</li>
        <li><strong>Designation:</strong> {profile.designation}</li>
        <li><strong>Role:</strong> {profile.role}</li>
        <li><strong>Status:</strong> {profile.status}</li>
      </ul>
    </div>
  );
}
