import { useNavigate, useParams } from 'react-router-dom';
import { propertyService } from '../../services/propertyService';
import PropertyForm from '../../components/properties/PropertyForm';

export default function AddEditProperty() {
  const navigate = useNavigate();
  const { id } = useParams();

  const handleSubmit = async (data) => {
    if (id) await propertyService.update(id, data);
    else await propertyService.create(data);
    navigate('/properties');
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-secondary mb-4">{id ? 'Edit Property' : 'Add Property'}</h2>
      <PropertyForm onSubmit={handleSubmit} />
    </div>
  );
}
