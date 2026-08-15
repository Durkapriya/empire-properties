import { useEffect, useState } from 'react';

// Brief branded splash shown once when the app first loads, so opening it
// feels like launching a native app rather than a website.
export default function SplashScreen({ children }) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  if (!showSplash) return children;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-primary via-[#2A1550] to-charcoal">
      <img src="/logo.png" alt="Empire Properties" className="h-28 w-28 object-contain rounded-full bg-white p-2 shadow-2xl animate-pulse" />
      <h1 className="text-white text-2xl font-bold mt-5 tracking-tight">Empire Properties</h1>
      <p className="text-secondary text-sm italic mt-1">Elegance in every square foot</p>
    </div>
  );
}
