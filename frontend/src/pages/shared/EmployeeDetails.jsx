import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { employeeService } from '../../services/employeeService';
import { useAuth } from '../../contexts/AuthContext';
import { canManageEmployees } from '../../utils/roleAccess';
import { uploadFile } from '../../services/storageService';
export default function EmployeeDetails() {
  const { id } = useParams();
  const { role } = useAuth();
  const [employee, setEmployee] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  const load = () => employeeService.get(id).then((res) => setEmployee(res.data));
  useEffect(() => { load(); }, [id]);

 const startEdit = () => {
    setForm({
      name: employee.name || '',
      email: employee.email || '',
      phone: employee.phone || '',
      designation: employee.designation || '',
      status: employee.status || 'active',
      photoUrl: employee.photoUrl || '',
    });
    setEditing(true);
  };

  const [uploading, setUploading] = useState(false);

  const handlePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadFile(file, `employees/${id}/${Date.now()}-${file.name}`);
      update('photoUrl', url);
    } catch (err) {
      alert('Photo upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await employeeService.update(id, form);
      setEditing(false);
      load();
    } finally {
      setSaving(false);
    }
  };

  if (!employee) return <p>Loading...</p>;

  if (editing) {
    return (
      <form onSubmit={save} className="bg-white rounded-xl shadow-sm p-6 max-w-md border-t-4 border-secondary space-y-3">
        <h2 className="text-lg font-bold text-secondary mb-2">Edit Employee</h2>
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Name</label>
          <input className="border rounded w-full px-3 py-2" value={form.name} onChange={(e) => update('name', e.target.value)} required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Email</label>
          <input className="border rounded w-full px-3 py-2" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Phone</label>
          <input className="border rounded w-full px-3 py-2" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Designation</label>
          <input className="border rounded w-full px-3 py-2" value={form.designation} onChange={(e) => update('designation', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Status</label>
          <select className="border rounded w-full px-3 py-2" value={form.status} onChange={(e) => update('status', e.target.value)}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Photo</label>
          <div className="flex items-center gap-3">
            {form.photoUrl ? (
              <img src={form.photoUrl} className="w-12 h-12 rounded-full object-cover" alt="Preview" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-400">Photo</div>
            )}
            <input type="file" accept="image/*" onChange={handlePhotoSelect} disabled={uploading} className="text-sm" />
          </div>
          {uploading && <p className="text-xs text-secondary mt-1">Uploading…</p>}
        </div>
        <div className="flex gap-2 pt-2">
          <button type="submit" disabled={saving} className="flex-1 bg-primary text-white rounded py-2 text-sm font-medium disabled:opacity-50">
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button type="button" onClick={() => setEditing(false)} className="flex-1 border border-cardborder rounded py-2 text-sm font-medium">
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 max-w-md border-t-4 border-secondary">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-4">
          {employee.photoUrl ? (
            <img src={employee.photoUrl} className="w-16 h-16 rounded-full object-cover" alt={employee.name} />
          ) : (
            <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-xl font-semibold">
              {employee.name?.[0]?.toUpperCase() || '?'}
            </div>
          )}
          <div>
            <h2 className="text-xl font-bold text-secondary">{employee.name || 'Unnamed'}</h2>
            <p className="text-sm text-gray-500">{employee.designation || '—'}</p>
          </div>
        </div>
        {canManageEmployees(role) && (
          <button onClick={startEdit} className="text-xs bg-secondary text-primary px-3 py-1.5 rounded font-semibold">
            Edit
          </button>
        )}
      </div>
      <ul className="text-sm space-y-2">
        <li><strong>Email:</strong> {employee.email || '—'}</li>
        <li><strong>Phone:</strong> {employee.phone || '—'}</li>
        <li><strong>Role:</strong> {employee.role || '—'}</li>
        <li><strong>Status:</strong> {employee.status || '—'}</li>
        <li><strong>Joining Date:</strong> {employee.joiningDate ? new Date(employee.joiningDate).toLocaleDateString() : '—'}</li>
      </ul>
      {employee.phone && (
        <div className="flex gap-2 mt-5">
          <a href={`tel:${employee.phone}`} className="flex-1 bg-primary text-white rounded py-2 text-sm text-center font-medium">Call</a>
          <a href={`https://wa.me/${employee.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="flex-1 bg-success text-white rounded py-2 text-sm text-center font-medium">WhatsApp</a>
        </div>
      )}
    </div>
  );
}
