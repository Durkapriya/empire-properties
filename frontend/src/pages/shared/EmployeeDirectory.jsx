import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeService } from '../../services/employeeService';
import EmployeeCard from '../../components/employees/EmployeeCard';
import EmployeeForm from '../../components/employees/EmployeeForm';
import { useAuth } from '../../contexts/AuthContext';
import { canManageEmployees } from '../../utils/roleAccess';
import apiClient from '../../services/apiClient';

const ROLE_SECTIONS = [
  { role: 'owner', label: 'Owner' },
  { role: 'teamLeader', label: 'Team Leaders' },
  { role: 'salesEmployee', label: 'Sales Employees' },
];

export default function EmployeeDirectory() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const load = () => employeeService.list().then((res) => setEmployees(res.data));
  useEffect(() => { load(); }, []);

  const handleCreate = async (data) => {
    await apiClient.post('/auth/create-employee', data);
    setShowForm(false);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-secondary">Employee Directory</h2>
        {canManageEmployees(role) && (
          <button onClick={() => setShowForm((s) => !s)} className="bg-secondary text-primary px-4 py-2 rounded font-medium">
            {showForm ? 'Cancel' : '+ Add Employee'}
          </button>
        )}
      </div>
      {showForm && <div className="mb-4"><EmployeeForm onSubmit={handleCreate} /></div>}

      {ROLE_SECTIONS.map(({ role: sectionRole, label }) => {
        const group = employees.filter((e) => e.role === sectionRole);
        if (group.length === 0) return null;
        return (
          <div key={sectionRole} className="mb-8">
            <h3 className="text-sm font-bold text-secondary uppercase tracking-wider mb-3 border-b border-gray-200 pb-2">
              {label} ({group.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {group.map((e) => (
                <EmployeeCard key={e.id} employee={e} onClick={() => navigate(`/employees/${e.id}`)} />
              ))}
            </div>
          </div>
        );
      })}

      {employees.length === 0 && <p className="text-gray-500">No employees found.</p>}
    </div>
  );
}
