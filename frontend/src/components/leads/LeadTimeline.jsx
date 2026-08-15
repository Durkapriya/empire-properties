export default function LeadTimeline({ timeline = [] }) {
  return (
    <ol className="relative border-l-2 border-gray-200 ml-3">
      {timeline.map((event, i) => (
        <li key={i} className="mb-4 ml-4">
          <div className="absolute w-2 h-2 bg-secondary rounded-full -left-[5px] mt-1.5" />
          <p className="text-sm font-medium">{event.event}</p>
          {event.notes && <p className="text-xs text-gray-500">{event.notes}</p>}
          <time className="text-xs text-gray-400">{new Date(event.at).toLocaleString()}</time>
        </li>
      ))}
    </ol>
  );
}
