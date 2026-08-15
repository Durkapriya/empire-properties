export default function PropertyFilter({ filters, onChange }) {
  const update = (field, value) => onChange({ ...filters, [field]: value });

  return (
    <div className="flex flex-wrap gap-3 bg-white p-4 rounded-lg shadow mb-4">
      <select className="border rounded px-2 py-1 text-sm" value={filters.type || ''} onChange={(e) => update('type', e.target.value)}>
        <option value="">All Types</option>
        <option>Residential Plot</option><option>Commercial Plot</option>
        <option>Agricultural Land</option><option>Villa</option><option>Apartment</option>
      </select>
      <select className="border rounded px-2 py-1 text-sm" value={filters.status || ''} onChange={(e) => update('status', e.target.value)}>
        <option value="">All Status</option>
        <option value="available">Available</option><option value="booked">Booked</option><option value="sold">Sold</option>
      </select>
      <input className="border rounded px-2 py-1 text-sm" placeholder="Location" value={filters.location || ''} onChange={(e) => update('location', e.target.value)} />
      <input className="border rounded px-2 py-1 text-sm w-28" type="number" placeholder="Min Price" value={filters.minPrice || ''} onChange={(e) => update('minPrice', e.target.value)} />
      <input className="border rounded px-2 py-1 text-sm w-28" type="number" placeholder="Max Price" value={filters.maxPrice || ''} onChange={(e) => update('maxPrice', e.target.value)} />
      <select className="border rounded px-2 py-1 text-sm" value={filters.sortBy || ''} onChange={(e) => update('sortBy', e.target.value)}>
        <option value="latest">Latest</option>
        <option value="priceLowHigh">Price: Low to High</option>
        <option value="priceHighLow">Price: High to Low</option>
        <option value="area">Area</option>
        <option value="popular">Popular</option>
      </select>
    </div>
  );
}
