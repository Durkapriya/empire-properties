import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { propertyService } from '../../services/propertyService';
import PropertyGallery from '../../components/properties/PropertyGallery';
import PropertyMap from '../../components/properties/PropertyMap';

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    propertyService.get(id).then((res) => setProperty(res.data));
  }, [id]);

  if (!property) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <PropertyGallery photos={property.photos} />
        {property.videoUrl && (
          <video src={property.videoUrl} controls className="w-full rounded-lg mt-3 shadow" />
        )}
        <h2 className="text-2xl font-bold text-secondary mt-4">{property.propertyName}</h2>
        <p className="text-gray-500">{property.location} · {property.propertyType}</p>
        <p className="mt-4">{property.description}</p>
      </div>
      <div className="bg-white rounded-lg shadow p-4 h-fit">
        <p className="text-2xl font-bold text-secondary">₹{Number(property.price).toLocaleString('en-IN')}</p>
        <p className="text-sm text-gray-500 mb-3">₹{Number(property.pricePerSqft || 0).toFixed(0)}/sq.ft</p>
        <ul className="text-sm space-y-1">
          <li><strong>Area:</strong> {property.area} sq.ft</li>
          <li><strong>Facing:</strong> {property.facing || '—'}</li>
          <li><strong>Road Width:</strong> {property.roadWidth || '—'}</li>
          <li><strong>DTCP:</strong> {property.dtcpApproved ? 'Approved' : 'Not Approved'}</li>
          <li><strong>RERA:</strong> {property.reraApproved ? 'Approved' : 'Not Approved'}</li>
          <li><strong>Status:</strong> {property.status}</li>
        </ul>
        <div className="flex gap-2 mt-4">
          <button className="flex-1 bg-primary text-white rounded py-2 text-sm">Call</button>
          <button className="flex-1 bg-success text-white rounded py-2 text-sm">WhatsApp</button>
        </div>
        <div className="mt-4">
          <PropertyMap latitude={property.latitude} longitude={property.longitude} location={property.location} />
        </div>
      </div>
    </div>
  );
}
