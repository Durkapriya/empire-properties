export default function Notifications() {
  // Placeholder feed — wire up to Firestore /notifications collection
  // (or FCM foreground message listener) once push is configured.
  return (
    <div>
      <h2 className="text-xl font-bold text-secondary mb-4">Notifications</h2>
      <div className="bg-white rounded-lg shadow divide-y">
        <p className="p-4 text-sm text-gray-500">No notifications yet.</p>
      </div>
    </div>
  );
}
