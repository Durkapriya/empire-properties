// Embeds a Google Map for the property's location and gives a one-tap
// "Get Directions" button. Works without a Google Maps API key by using
// the public maps.google.com embed/search endpoints.
export default function PropertyMap({ latitude, longitude, location }) {
  const hasCoords = latitude && longitude;
  const query = hasCoords ? `${latitude},${longitude}` : encodeURIComponent(location || '');

  if (!hasCoords && !location) return null;

  const embedSrc = `https://maps.google.com/maps?q=${query}&z=15&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
      <iframe
        title="Property location"
        src={embedSrc}
        className="w-full h-56 border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={directionsUrl}
        target="_blank"
        rel="noreferrer"
        className="block text-center bg-primary text-white py-2.5 text-sm font-semibold hover:bg-[#2A1550] transition"
      >
        Get Directions
      </a>
    </div>
  );
}
