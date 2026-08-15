import { useState } from 'react';
import { uploadPropertyPhotos, uploadPropertyVideo } from '../../services/storageService';

const PROPERTY_TYPES = ['Residential Plot', 'Commercial Plot', 'Agricultural Land', 'Villa', 'Apartment'];

export default function PropertyForm({ initialValues = {}, onSubmit }) {
  const [form, setForm] = useState({
    propertyName: '', propertyType: PROPERTY_TYPES[0], location: '', area: '', price: '',
    facing: '', roadWidth: '', dtcpApproved: false, reraApproved: false, description: '', status: 'available',
    photos: [], videoUrl: '', latitude: '', longitude: '',
    ...initialValues,
  });
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  // A temporary ID before the property is saved, so photos/videos land in
  // their own folder even for a brand-new listing.
  const draftId = initialValues.id || `draft-${Date.now()}`;

  const handlePhotoSelect = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 10 - form.photos.length);
    if (!files.length) return;
    setUploading(true);
    setUploadError('');
    try {
      const urls = await uploadPropertyPhotos(draftId, files);
      update('photos', [...form.photos, ...urls]);
    } catch (err) {
      setUploadError('Photo upload failed — check that Firebase Storage is enabled.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleVideoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const url = await uploadPropertyVideo(draftId, file);
      update('videoUrl', url);
    } catch (err) {
      setUploadError('Video upload failed — check that Firebase Storage is enabled.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const removePhoto = (index) => update('photos', form.photos.filter((_, i) => i !== index));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, area: Number(form.area), price: Number(form.price), pricePerSqft: form.area ? Number(form.price) / Number(form.area) : 0 });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow">
      <input className="border rounded px-3 py-2 col-span-2" placeholder="Property Name" value={form.propertyName} onChange={(e) => update('propertyName', e.target.value)} required />
      <select className="border rounded px-3 py-2" value={form.propertyType} onChange={(e) => update('propertyType', e.target.value)}>
        {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
      </select>
      <input className="border rounded px-3 py-2" placeholder="Location" value={form.location} onChange={(e) => update('location', e.target.value)} required />
      <input className="border rounded px-3 py-2" type="number" placeholder="Area (sq.ft)" value={form.area} onChange={(e) => update('area', e.target.value)} required />
      <input className="border rounded px-3 py-2" type="number" placeholder="Price" value={form.price} onChange={(e) => update('price', e.target.value)} required />
      <select className="border rounded px-3 py-2" value={form.status} onChange={(e) => update('status', e.target.value)}>
        <option value="available">Available</option>
        <option value="booked">Booked</option>
        <option value="sold">Sold</option>
      </select>
      <input className="border rounded px-3 py-2" placeholder="Facing" value={form.facing} onChange={(e) => update('facing', e.target.value)} />
      <input className="border rounded px-3 py-2" placeholder="Road Width" value={form.roadWidth} onChange={(e) => update('roadWidth', e.target.value)} />
      <input className="border rounded px-3 py-2" placeholder="Latitude (optional, for map)" value={form.latitude} onChange={(e) => update('latitude', e.target.value)} />
      <input className="border rounded px-3 py-2" placeholder="Longitude (optional, for map)" value={form.longitude} onChange={(e) => update('longitude', e.target.value)} />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.dtcpApproved} onChange={(e) => update('dtcpApproved', e.target.checked)} /> DTCP Approved</label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.reraApproved} onChange={(e) => update('reraApproved', e.target.checked)} /> RERA Approved</label>
      <textarea className="border rounded px-3 py-2 col-span-2" rows="3" placeholder="Description" value={form.description} onChange={(e) => update('description', e.target.value)} />

      <div className="col-span-2 border-t pt-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Photos (up to 10)</label>
        <input
          type="file"
          accept="image/*"
          multiple
          capture="environment"
          onChange={handlePhotoSelect}
          disabled={uploading || form.photos.length >= 10}
          className="text-sm mb-3"
        />
        {form.photos.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {form.photos.map((url, i) => (
              <div key={i} className="relative w-20 h-20">
                <img src={url} className="w-20 h-20 object-cover rounded border" alt={`Photo ${i + 1}`} />
                <button type="button" onClick={() => removePhoto(i)} className="absolute -top-2 -right-2 bg-danger text-white rounded-full w-5 h-5 text-xs leading-none">×</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="col-span-2">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Property Video (walkthrough/tour)</label>
        <input type="file" accept="video/*" onChange={handleVideoSelect} disabled={uploading} className="text-sm mb-2" />
        {form.videoUrl && (
          <video src={form.videoUrl} controls className="w-full max-w-xs rounded border" />
        )}
      </div>

      {uploading && <p className="col-span-2 text-sm text-secondary">Uploading…</p>}
      {uploadError && <p className="col-span-2 text-sm text-danger">{uploadError}</p>}

      <button type="submit" disabled={uploading} className="col-span-2 bg-primary text-white rounded py-2 font-medium disabled:opacity-50">Save Property</button>
    </form>
  );
}