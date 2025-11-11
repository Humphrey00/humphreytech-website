import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

function HumphreyTechSite() {
  const defaultLogoPath = "/assets/humphreyTechLogo.png";
  const [logoUrl] = useState(defaultLogoPath);
  const [logoLoaded, setLogoLoaded] = useState(true);
  function handleLogoError() { setLogoLoaded(false); }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {logoLoaded ? (
              <img src={logoUrl} alt="HumphreyTech Logo" className="h-12 w-auto" onError={handleLogoError} />
            ) : (
              <div className="h-12 flex items-center px-3 rounded-md bg-indigo-600 text-white font-bold">H T</div>
            )}
            <div>
              <h1 className="text-lg font-semibold">HUMPHREYTECH (PTY)</h1>
              <p className="text-xs text-gray-500">Onsite IT support for homes & small businesses</p>
            </div>
          </div>
        </div>
      </header>
      <main className="p-10 text-center">
        <h2 className="text-3xl font-bold text-indigo-600">Welcome to HumphreyTech</h2>
        <p className="mt-4 text-gray-700">Reliable onsite IT & security solutions — Randburg & surrounding areas.</p>
      </main>
      <footer className="bg-gray-900 text-gray-200 text-sm text-center py-6">
        <p>© {new Date().getFullYear()} HUMPHREYTECH (PTY)</p>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HumphreyTechSite />);
