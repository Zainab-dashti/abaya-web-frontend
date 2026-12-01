// Draws an abaya in any colour, so the store looks complete even without photos
export default function Silhouette({ color = '#0E2F2C', light = false }) {
  return (
    <svg viewBox="0 0 120 200" className="sil" aria-hidden="true">
      <defs>
        <linearGradient id={`g${color}`} x1="0" x2="1">
          <stop offset="0" stopColor={color} /><stop offset=".5" stopColor={color} stopOpacity=".86" /><stop offset="1" stopColor={color} />
        </linearGradient>
      </defs>
      <path d="M60 12c-10 0-16 8-16 18 0 8-4 12-10 18L8 188c-1 5 3 8 8 8h88c5 0 9-3 8-8L86 48c-6-6-10-10-10-18 0-10-6-18-16-18Z"
        fill={`url(#g${color})`} stroke={light ? '#B89B5E' : 'none'} strokeWidth="1" />
      <path d="M60 46v150M34 48 22 190M86 48l12 142" stroke={light ? '#B89B5E' : '#fff'} strokeOpacity=".28" fill="none" />
    </svg>
  );
}
