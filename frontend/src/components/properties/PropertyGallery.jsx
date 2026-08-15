import { useState } from 'react';

export default function PropertyGallery({ photos = [] }) {
  const [active, setActive] = useState(0);
  if (!photos.length) return <div className="h-64 bg-gray-100 rounded flex items-center justify-center text-gray-400">No photos</div>;

  return (
    <div>
      <div className="h-72 bg-black rounded overflow-hidden">
        <img src={photos[active]} className="w-full h-full object-contain" alt={`Photo ${active + 1}`} />
      </div>
      <div className="flex gap-2 mt-2 overflow-x-auto">
        {photos.map((p, i) => (
          <img key={i} src={p} onClick={() => setActive(i)}
            className={`w-16 h-16 object-cover rounded cursor-pointer border-2 ${i === active ? 'border-secondary' : 'border-transparent'}`} />
        ))}
      </div>
    </div>
  );
}
