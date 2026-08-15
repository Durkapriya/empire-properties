import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { publicService } from '../../services/publicService';

const STATUS_BADGE = 'bg-success';

export default function PublicHome() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ sortBy: 'latest' });

  useEffect(() => {
    setLoading(true);
    publicService.listProperties(filters).then((res) => setProperties(res.data)).finally(() => setLoading(false));
  }, [filters]);

  const update = (field, value) => setFilters((f) => ({ ...f, [field]: value }));

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-secondary mb-2">Find Your Perfect Property</h1>
        <p className="text-gray-500">Plots · Lands · Villas · Apartments — browse our current listings</p>
      </div>

      <div className="flex flex-wrap gap-3 bg-white p-4 rounded-lg shadow-sm mb-6">
        <select className="border rounded px-3 py-2 text-sm" value={filters.type || ''} onChange={(e) => update('type', e.target.value)}>
          <option value="">All Types</option>
          <option>Residential Plot</option><option>Commercial Plot</option>
          <option>Agricultural Land</option><option>Villa</option><option>Apartment</option>
        </select>
        <input className="border rounded px-3 py-2 text-sm" placeholder="Location" value={filters.location || ''} onChange={(e) => update('location', e.target.value)} />
        <input className="border rounded px-3 py-2 text-sm w-32" type="number" placeholder="Min Price" value={filters.minPrice || ''} onChange={(e) => update('minPrice', e.target.value)} />
        <input className="border rounded px-3 py-2 text-sm w-32" type="number" placeholder="Max Price" value={filters.maxPrice || ''} onChange={(e) => update('maxPrice', e.target.value)} />
        <select className="border rounded px-3 py-2 text-sm" value={filters.sortBy} onChange={(e) => update('sortBy', e.target.value)}>
          <option value="latest">Latest</option>
          <option value="priceLowHigh">Price: Low to High</option>
          <option value="priceHighLow">Price: High to Low</option>
          <option value="area">Area</option>
        </select>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-12">Loading properties…</p>
      ) : properties.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No properties available right now — check back soon.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {properties.map((p) => (
            <div key={p.id} onClick={() => navigate(`/listings/${p.id}`)} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden border border-gray-100 hover:-translate-y-0.5">
              <div className="relative h-44 bg-gradient-to-br from-primary/10 to-secondary/10">
                {p.photos?.[0] && <img src={p.photos[0]} alt={p.propertyName} className="w-full h-full object-cover" />}
                <span className={`absolute top-2 right-2 text-white text-xs px-2.5 py-1 rounded-full font-medium shadow ${STATUS_BADGE}`}>Available</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-secondary">{p.propertyName}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{p.location} · {p.propertyType}</p>
                <div className="flex justify-between items-end mt-3 pt-3 border-t border-gray-100">
                  <span className="font-bold text-secondary">₹{Number(p.price || 0).toLocaleString('en-IN')}</span>
                  <span className="text-gray-400 text-xs">{p.area} sq.ft</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
