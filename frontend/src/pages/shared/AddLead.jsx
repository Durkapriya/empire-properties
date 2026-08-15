import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { leadService } from '../../services/leadService';
import { propertyService } from '../../services/propertyService';
import LeadForm from '../../components/leads/LeadForm';

export default function AddLead() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    propertyService.list({ status: 'available' }).then((res) => setProperties(res.data));
  }, []);

  const handleSubmit = async (data) => {
    await leadService.create(data);
    navigate('/leads');
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-secondary mb-4">Add Lead</h2>
      <LeadForm properties={properties} onSubmit={handleSubmit} />
    </div>
  );
}
