import { QRCodeCanvas } from 'qrcode.react';

export default function DigitalCard({ employee, company }) {
  const vcard = `BEGIN:VCARD\nFN:${employee.name}\nTEL:${employee.phone}\nEMAIL:${employee.email}\nEND:VCARD`;

  return (
    <div className="w-80 bg-primary text-white rounded-xl shadow-lg p-5 flex justify-between">
      <div>
        <img src={company?.logo || '/logo.png'} className="h-10 mb-3 bg-slate-50 rounded p-0.5" alt="logo" />
        {employee.photoUrl && (
          <img src={employee.photoUrl} className="w-14 h-14 rounded-full object-cover border-2 border-secondary mb-2" alt={employee.name} />
        )}
        <h3 className="font-bold text-lg">{employee.name}</h3>
        <p className="text-secondary text-sm">{employee.designation}</p>
        <p className="text-xs mt-3">{employee.phone}</p>
        <p className="text-xs">{employee.email}</p>
        <div className="flex gap-2 mt-3">
          <a href={`tel:${employee.phone}`} className="bg-secondary text-primary text-xs px-3 py-1 rounded font-medium">Call</a>
          <a href={`https://wa.me/${employee.phone}`} className="bg-success text-white text-xs px-3 py-1 rounded font-medium">WhatsApp</a>
        </div>
      </div>
      <div className="bg-slate-50 p-2 rounded self-start">
        <QRCodeCanvas value={vcard} size={70} />
      </div>
    </div>
  );
}
