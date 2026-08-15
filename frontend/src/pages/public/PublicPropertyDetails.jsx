import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { publicService } from '../../services/publicService';
import PropertyGallery from '../../components/properties/PropertyGallery';
import PropertyMap from '../../components/properties/PropertyMap';

export default function PublicPropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [company, setCompany] = useState(null);

  useEffect(() => {
    publicService.getProperty(id).then((res) => setProperty(res.data));
    publicService.getCompany().then((res) => setCompany(res.data));
  }, [id]);

  if (!property) return <p className="text-center text-gray-500 py-12">Loading…</p>;

  const phone = company?.phone || '';
  const email = company?.email || '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <PropertyGallery photos={property.photos} />
        {property.videoUrl && (
          <video src={property.videoUrl} controls className="w-full rounded-lg mt-3 shadow" />
        )}
        <h1 className="text-2xl font-bold text-secondary mt-5">{property.propertyName}</h1>
        <p className="text-gray-500">{property.location} · {property.propertyType}</p>
        <p className="mt-4 text-gray-700 leading-relaxed">{property.description}</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 text-sm">
          <div className="bg-white rounded-lg shadow-sm p-3"><p className="text-gray-400 text-xs">Area</p><p className="font-semibold">{property.area} sq.ft</p></div>
          <div className="bg-white rounded-lg shadow-sm p-3"><p className="text-gray-400 text-xs">Facing</p><p className="font-semibold">{property.facing || '—'}</p></div>
          <div className="bg-white rounded-lg shadow-sm p-3"><p className="text-gray-400 text-xs">Road Width</p><p className="font-semibold">{property.roadWidth || '—'}</p></div>
          <div className="bg-white rounded-lg shadow-sm p-3"><p className="text-gray-400 text-xs">DTCP</p><p className="font-semibold">{property.dtcpApproved ? 'Approved' : 'Not Approved'}</p></div>
          <div className="bg-white rounded-lg shadow-sm p-3"><p className="text-gray-400 text-xs">RERA</p><p className="font-semibold">{property.reraApproved ? 'Approved' : 'Not Approved'}</p></div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5 h-fit border-t-4 border-secondary">
        <p className="text-3xl font-bold text-secondary">₹{Number(property.price || 0).toLocaleString('en-IN')}</p>
        <p className="text-sm text-gray-500 mb-4">₹{Number(property.pricePerSqft || 0).toFixed(0)}/sq.ft</p>

        <p className="text-sm font-semibold text-gray-700 mb-2">Interested in this property?</p>
        <div className="flex flex-col gap-2">
          {phone && (
            <a href={`tel:${phone}`} className="bg-primary text-white rounded-lg py-2.5 text-sm font-semibold text-center shadow hover:bg-[#2A1550] transition">
              Call {phone}
            </a>
          )}
          {phone && (
            <a href={`https://wa.me/${phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="bg-success text-white rounded-lg py-2.5 text-sm font-semibold text-center shadow hover:opacity-90 transition">
              WhatsApp Us
            </a>
          )}
          {email && (
            <a href={`mailto:${email}?subject=Enquiry: ${property.propertyName}`} className="border border-primary text-secondary rounded-lg py-2.5 text-sm font-semibold text-center hover:bg-primary/5 transition">
              Email Enquiry
            </a>
          )}
        </div>
        <div className="mt-4">
          <PropertyMap latitude={property.latitude} longitude={property.longitude} location={property.location} />
        </div>
      </div>
    </div>
  );
}
