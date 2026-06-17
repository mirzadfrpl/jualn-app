import { useState } from 'react';

export default function TermsScreen({ onAccept }) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="min-h-screen bg-jualn-bg flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white p-8 rounded-3xl shadow-card">
        <h2 className="text-2xl font-bold text-jualn-navy mb-4">⚠️ Important Disclaimer</h2>
        <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 text-sm leading-relaxed border border-red-100">
          <p className="font-bold mb-2">Welcome to the Dopamine Zone.</p>
          <p>JuaLn is a <b>simulated</b> e-commerce experience. By entering, you acknowledge that:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>All products, prices, and deliveries are entirely fictional.</li>
            <li>No real money will be charged. The Rp 10 Billion balance is fake.</li>
            <li>This site is built strictly for psychological satisfaction (Dopamine hit) and UI/UX demo purposes.</li>
          </ul>
        </div>
        
        <label className="flex items-center space-x-3 mb-6 cursor-pointer">
          <input type="checkbox" className="w-5 h-5 text-jualn-cyan rounded focus:ring-jualn-cyan" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          <span className="text-sm font-semibold text-gray-700">I understand that this is a fake shopping app.</span>
        </label>
        
        <button onClick={onAccept} disabled={!agreed} className={`w-full font-bold py-4 rounded-xl transition-all ${agreed ? 'bg-jualn-navy text-white hover:bg-opacity-90 shadow-lg' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
          Enter JuaLn
        </button>
      </div>
    </div>
  );
}