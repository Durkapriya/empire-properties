// Cloudinary config — replace these two with your own Cloud Name and
// unsigned upload preset name from the Cloudinary dashboard.
const CLOUD_NAME = 'kkajhyjw';
const UPLOAD_PRESET = 'wimoikk3';

/**
 * Uploads any file (image, video, PDF, etc.) to Cloudinary and returns
 * its public, permanent URL.
 */
export async function uploadFile(file, path) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  // Cloudinary uses "folder" instead of a full file path — keeps
  // uploads organized the same way the old Firebase paths did.
  formData.append('folder', path.substring(0, path.lastIndexOf('/')) || 'uploads');

  // 'auto' lets Cloudinary detect image vs video vs raw automatically.
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Cloudinary upload failed');
  }

  const data = await res.json();
  return data.secure_url;
}

// Backwards-compatible alias used by earlier callers.
export const uploadImage = uploadFile;

/**
 * Uploads several photos for a property (front/back/side/aerial/map — up
 * to 5-10 per the spec) to properties/{propertyId}/photos/ and returns
 * an array of download URLs in the order given.
 */
export async function uploadPropertyPhotos(propertyId, files) {
  const urls = [];
  for (const file of files) {
    const path = `properties/${propertyId}/photos/${Date.now()}-${file.name}`;
    // eslint-disable-next-line no-await-in-loop
    urls.push(await uploadFile(file, path));
  }
  return urls;
}

/**
 * Uploads a single property walkthrough/tour video to
 * properties/{propertyId}/videos/ and returns its download URL.
 */
export async function uploadPropertyVideo(propertyId, file) {
  const path = `properties/${propertyId}/videos/${Date.now()}-${file.name}`;
  return uploadFile(file, path);
}
