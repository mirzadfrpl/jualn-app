import React from 'react';

// --- KOMPONEN ICON PROFESIONAL ---
const PackageIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
);
const HeartIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);
const MapPinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
);
const SettingsIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
);
const LogOutIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
);
const ChevronRightIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

export default function ProfileScreen({ user, balance, onLogout }) {
  // Daftar menu navigasi di dalam profile
  const menuItems = [
    { icon: <PackageIcon className="w-5 h-5" />, title: "Pesanan Saya", subtitle: "Lacak, kembalikan, atau beli lagi" },
    { icon: <HeartIcon className="w-5 h-5" />, title: "Wishlist", subtitle: "Barang yang Anda simpan" },
    { icon: <MapPinIcon className="w-5 h-5" />, title: "Alamat Pengiriman", subtitle: "Atur alamat pengiriman Anda" },
    { icon: <SettingsIcon className="w-5 h-5" />, title: "Pengaturan Akun", subtitle: "Kata sandi, notifikasi, dan privasi" },
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-jualn-black pb-20">
      <div className="max-w-3xl mx-auto px-6 py-12">
        
        <h1 className="text-3xl font-black tracking-tight mb-8">My Account</h1>

        {/* 1. Profile Info Card */}
        <div className="flex items-center gap-6 mb-10">
          <div className="w-24 h-24 rounded-full bg-[#F5F5F5] overflow-hidden border border-gray-200 shrink-0">
            {user?.avatar ? (
              <img src={user.avatar} alt="Profile Avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-3xl font-bold">
                {user?.name ? user.name.charAt(0).toUpperCase() : '?'}
              </div>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold leading-tight">{user?.name || "Guest User"}</h2>
            <p className="text-gray-500 text-sm mt-1 mb-3">{user?.email || "No email provided"}</p>
            <button className="text-xs font-bold border border-gray-300 px-4 py-1.5 rounded-full hover:border-jualn-black transition-colors">
              Edit Profile
            </button>
          </div>
        </div>

        {/* 2. JuaLn Pay / Balance Card */}
        <div className="bg-jualn-black text-white rounded-3xl p-8 mb-10 shadow-card relative overflow-hidden">
          {/* Aksen efek cahaya di background kartu */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-jualn-red/20 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
          
          <p className="text-gray-400 text-sm font-medium mb-2">JuaLn Pay Balance</p>
          <div className="text-4xl font-black tracking-tight mb-6">
            Rp {balance ? balance.toLocaleString('id-ID') : '0'}
          </div>
          <div className="flex gap-4">
            <button className="bg-white text-jualn-black text-sm font-bold px-6 py-2.5 rounded-full hover:bg-gray-200 transition-colors">
              Top Up
            </button>
            <button className="bg-transparent border border-gray-600 text-white text-sm font-bold px-6 py-2.5 rounded-full hover:border-white transition-colors">
              History
            </button>
          </div>
        </div>

        {/* 3. Menu List */}
        <div className="flex flex-col gap-2 mb-12">
          {menuItems.map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-center justify-between p-4 hover:bg-[#F5F5F5] rounded-2xl cursor-pointer transition-colors group"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-[#F5F5F5] group-hover:bg-white flex items-center justify-center text-jualn-black transition-colors shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[15px]">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.subtitle}</p>
                </div>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-gray-400 group-hover:text-jualn-black transition-colors" />
            </div>
          ))}
        </div>

        {/* 4. Logout Button */}
        <div className="border-t border-gray-100 pt-8">
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 text-jualn-red font-bold hover:text-red-800 transition-colors py-2 px-4 -ml-4 rounded-lg hover:bg-red-50"
          >
            <LogOutIcon className="w-5 h-5" />
            Sign Out
          </button>
        </div>

      </div>
    </div>
  );
}