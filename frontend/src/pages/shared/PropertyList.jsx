import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyService } from '../../services/propertyService';
import PropertyCard from '../../components/properties/PropertyCard';
import PropertyFilter from '../../components/properties/PropertyFilter';
import { useAuth } from '../../contexts/AuthContext';
import { canAddProperty } from '../../utils/roleAccess';

export default function PropertyList() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({ sortBy: 'latest' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    propertyService.list(filters).then((res) => setProperties(res.data)).finally(() => setLoading(false));
  }, [filters]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-secondary">Properties</h2>
        {canAddProperty(role) && (
          <button onClick={() => navigate('/properties/new')} className="bg-secondary text-primary px-4 py-2 rounded font-medium">
            + Add Property
          </button>
        )}
      </div>
      <PropertyFilter filters={filters} onChange={setFilters} />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} onClick={() => navigate(`/properties/${p.id}`)} />
          ))}
          {properties.length === 0 && <p className="text-gray-500">No properties found.</p>}
        </div>
      )}
    </div>
  );
}
