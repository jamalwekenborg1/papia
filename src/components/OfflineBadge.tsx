import { useEffect, useState } from 'react';

export default function OfflineBadge() {
  const [online, setOnline] = useState(typeof navigator === 'undefined' ? true : navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  if (online) return null;
  return (
    <div className="sticky top-0 z-40 bg-sea-700 px-4 py-1.5 text-center text-xs font-semibold text-white safe-top">
      Offline – je voortgang wordt lokaal bewaard
    </div>
  );
}
