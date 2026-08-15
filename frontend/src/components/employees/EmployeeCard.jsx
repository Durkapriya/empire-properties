export default function EmployeeCard({ employee, onClick }) {
  return (
    <div onClick={onClick} className="bg-white p-4 rounded-lg shadow hover:shadow-md cursor-pointer flex items-center gap-3">
      {employee.photoUrl ? (
        <img src={employee.photoUrl} className="w-10 h-10 rounded-full object-cover" alt={employee.name} />
      ) : (
        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
          {employee.name?.[0]?.toUpperCase()}
        </div>
      )}
      <div>
        <h4 className="font-semibold text-sm">{employee.name}</h4>
        <p className="text-xs text-gray-500">{employee.designation} · {employee.status}</p>
      </div>
    </div>
  );
}
