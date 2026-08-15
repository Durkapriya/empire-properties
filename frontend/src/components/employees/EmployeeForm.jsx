import { useState } from 'react';
import { uploadFile } from '../../services/storageService';

export default function EmployeeForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', designation: '', role: 'salesEmployee', reportingManagerId: '', photoUrl: '' });
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const update = (f, v) => setForm((s) => ({ ...s, [f]: v }));

  const handlePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const path = `employees/pending/${Date.now()}-${file.name}`;
      const url = await uploadFile(file, path);
      update('photoUrl', url);
    } catch (err) {
      setUploadError('Photo upload failed — check that Firebase Storage is enabled.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }} className="grid grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow">
      <div className="col-span-2 flex items-center gap-4">
        {form.photoUrl ? (
          <img src={form.photoUrl} className="w-16 h-16 rounded-full object-cover border" alt="Preview" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-bg border flex items-center justify-center text-gray-400 text-xs">Photo</div>
        )}
        <div>
          <input type="file" accept="image/*" onChange={handlePhotoSelect} disabled={uploading} className="text-sm" />
          {uploading && <p className="text-xs text-secondary mt-1">Uploading…</p>}
          {uploadError && <p className="text-xs text-danger mt-1">{uploadError}</p>}
        </div>
      </div>
      <input className="border rounded px-3 py-2" placeholder="Full Name" value={form.name} onChange={(e) => update('name', e.target.value)} required />
      <input className="border rounded px-3 py-2" type="email" placeholder="Email" value={form.email} onChange={(e) => update('email', e.target.value)} required />
      <input className="border rounded px-3 py-2" type="password" placeholder="Temporary Password" value={form.password} onChange={(e) => update('password', e.target.value)} required />
      <input className="border rounded px-3 py-2" placeholder="Phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
      <input className="border rounded px-3 py-2" placeholder="Designation" value={form.designation} onChange={(e) => update('designation', e.target.value)} />
      <select className="border rounded px-3 py-2" value={form.role} onChange={(e) => update('role', e.target.value)}>
        <option value="salesEmployee">Sales Employee</option>
        <option value="teamLeader">Team Leader</option>
        <option value="owner">Owner</option>
      </select>
      <button type="submit" disabled={uploading} className="col-span-2 bg-primary text-white rounded py-2 font-medium disabled:opacity-50">Create Employee</button>
    </form>
  );
}
