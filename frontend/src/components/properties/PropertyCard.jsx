export default function PropertyCard({ property, onClick }) {
  const statusColors = { available: 'bg-success', booked: 'bg-warning', sold: 'bg-danger' };

  return (
    <div onClick={onClick} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer overflow-hidden border border-gray-100 hover:-translate-y-0.5">
      <div className="relative h-40 bg-gradient-to-br from-primary/10 to-secondary/10">
        {property.photos?.[0] && <img src={property.photos[0]} alt={property.propertyName} className="w-full h-full object-cover" />}
        <span className={`absolute top-2 right-2 text-white text-xs px-2.5 py-1 rounded-full font-medium shadow ${statusColors[property.status] || 'bg-gray-500'}`}>
          {property.status}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-secondary truncate">{property.propertyName}</h3>
        <p className="text-xs text-gray-500 mt-0.5">{property.location} · {property.propertyType}</p>
        <div className="flex justify-between items-end mt-3 pt-3 border-t border-gray-100">
          <span className="font-bold text-secondary">₹{Number(property.price || 0).toLocaleString('en-IN')}</span>
          <span className="text-gray-400 text-xs">{property.area} sq.ft</span>
        </div>
      </div>
    </div>
  );
}
