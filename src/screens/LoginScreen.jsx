import { useState } from 'react';
// IMPORT FIREBASE
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export default function LoginScreen() {
  const [isLoading, setIsLoading] = useState(false);

  // FUNGSI GOOGLE LOGIN ASLI
  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      // Membuka popup login Google
      await signInWithPopup(auth, googleProvider);
      // Jika berhasil, onAuthStateChanged di App.jsx akan otomatis menangkap data 
      // dan memindahkan layar ke 'home'
    } catch (error) {
      console.error("Error Google Login:", error);
      alert("Gagal login dengan Google. Pastikan popup tidak diblokir browser.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans text-jualn-black px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black tracking-tighter">JuaLn<span className="text-jualn-red">.</span></h1>
          <p className="text-gray-500 mt-2 font-medium">Your premium shopping destination.</p>
        </div>

        <button 
          onClick={handleGoogleLogin} 
          disabled={isLoading} 
          className="w-full bg-white border-2 border-gray-200 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all mb-6 disabled:opacity-50 shadow-sm"
        >
          {isLoading ? <span className="animate-pulse">Connecting to Google...</span> : <><GoogleIcon /> Continue with Google</>}
        </button>

        <div className="flex items-center gap-4 mb-6">
          <hr className="flex-1 border-gray-200" /><span className="text-xs text-gray-400 font-bold uppercase tracking-widest">OR</span><hr className="flex-1 border-gray-200" />
        </div>

        {/* Anda bisa membiarkan form ini untuk pajangan UI, atau menyambungkannya ke Firebase Email/Password Authentication nanti */}
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Silakan gunakan Google Login."); }}>
          <div>
            <label className="block text-sm font-bold mb-2">Display Name</label>
            <input type="text" disabled className="w-full bg-[#F5F5F5] border border-transparent outline-none rounded-xl px-4 py-3.5 font-medium cursor-not-allowed opacity-50" placeholder="Use Google Login" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">Email Address</label>
            <input type="email" disabled className="w-full bg-[#F5F5F5] border border-transparent outline-none rounded-xl px-4 py-3.5 font-medium cursor-not-allowed opacity-50" placeholder="Use Google Login" />
          </div>
          <button type="submit" disabled className="w-full bg-jualn-black text-white font-bold py-4 rounded-xl shadow-lg mt-2 opacity-50 cursor-not-allowed">Sign In</button>
        </form>
      </div>
    </div>
  );
}