import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// --- KOMPONEN ICON ---
const SearchIcon = ({ className, onClick }) => <svg onClick={onClick} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const UserIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const BagIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>;
const CloseIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
const TagIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>;

// --- DATA MEGA MENU DINAMIS ---
const MEGA_MENU_DATA = {
  'Shoes': {
    title: 'Featured Shoes',
    items: ['All Shoes', 'Lifestyle Sneakers', 'Running', 'Basketball', 'Training & Gym', 'Sandals & Slides']
  },
  'Clothing': {
    title: 'Apparel',
    items: ['All Clothing', 'Tops & T-Shirts', 'Hoodies & Sweatshirts', 'Jackets & Vests', 'Pants & Tights', 'Shorts']
  },
  'Accessories': {
    title: 'Gear & Accessories',
    items: ['All Accessories', 'Bags & Backpacks', 'Hats & Headwear', 'Socks', 'Sunglasses']
  },
  'New Releases': {
    title: 'Discover',
    items: ['Latest Drops', 'Member Exclusives', 'Trending Now', 'Release Calendar', 'JuaLn Premium']
  }
};

export default function Navbar({ cartCount, user }) {
  const [localSearch, setLocalSearch] = useState("");
  const [activeMenu, setActiveMenu] = useState(null);
  
  // State untuk mengontrol visibilitas Iklan/Promo
  const [showTopAd, setShowTopAd] = useState(true); // Iklan paling atas
  const [showPromo, setShowPromo] = useState(true); // Banner bawah

  const navigate = useNavigate();

  const handleSearchSubmit = () => {
    if (localSearch.trim() !== "") {
      navigate(`/category/All?q=${localSearch}`);
      setLocalSearch(""); // Kosongkan input setelah search
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearchSubmit();
  };

  return (
    <nav className="w-full text-jualn-black relative z-50">
      
      {/* 0. TOP AD BANNER (IKLAN) */}
      {showTopAd && (
        <div className="bg-jualn-red text-white py-2.5 px-10 relative flex justify-center items-center group animate-slide-down">
          <div className="flex items-center gap-2 text-xs md:text-sm font-medium tracking-wide">
            <TagIcon className="w-4 h-4" />
            <span>
              <strong className="font-black">SUPER SALE:</strong> Get up to 50% Off on Selected Items. 
              <span 
                onClick={() => navigate('/category/All')} 
                className="underline font-bold ml-2 cursor-pointer hover:text-gray-200 transition-colors"
              >
                Shop Now
              </span>
            </span>
          </div>
          
          {/* Tombol Tutup Iklan */}
          <button 
            onClick={() => setShowTopAd(false)} 
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/10 rounded-full transition-colors opacity-70 hover:opacity-100"
            title="Tutup Iklan"
          >
            <CloseIcon className="w-4 h-4 text-white" />
          </button>
        </div>
      )}

      {/* 1. Top Bar */}
      <div className="bg-[#F5F5F5] py-2 px-6 hidden md:block border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center text-[11px] font-semibold text-gray-500 tracking-wide">
          <div className="flex gap-4 items-center">
            <span className="cursor-pointer hover:text-jualn-black transition-colors">About Us</span>
            <span className="w-px h-3 bg-gray-300"></span>
            <span className="cursor-pointer hover:text-jualn-black transition-colors">Help</span>
          </div>
          <div className="flex gap-4 items-center">
            <span className="cursor-pointer hover:text-jualn-black transition-colors">Track Order</span>
            <span className="w-px h-3 bg-gray-300"></span>
            <span onClick={() => navigate(user ? '/profile' : '/login')} className="cursor-pointer hover:text-jualn-black transition-colors">My Account</span>
          </div>
        </div>
      </div>

      {/* 2. Main Header */}
      <div className="bg-white border-b border-gray-100 relative">
        <div className="max-w-[1400px] mx-auto px-6 h-[64px] flex items-center justify-between">
          
          {/* Logo */}
          <div onClick={() => navigate('/')} className="text-2xl font-black tracking-tighter cursor-pointer w-[150px] relative z-10">
            JuaLn<span className="text-jualn-red">.</span>
          </div>

          {/* Area Navigasi Tengah & Trigger Dropdown */}
          <div 
            className="hidden lg:flex h-full items-center justify-center flex-1"
            onMouseLeave={() => setActiveMenu(null)}
          >
            <div className="flex h-full items-center gap-6 xl:gap-10 font-medium text-[15px]">
              {['Home', 'Shoes', 'Clothing', 'Accessories', 'New Releases'].map(item => (
                <div 
                  key={item} 
                  onMouseEnter={() => setActiveMenu(item)}
                  onClick={() => {
                    navigate(item === 'Home' ? '/' : `/category/${item}`);
                    setActiveMenu(null);
                  }} 
                  className="h-full flex items-center border-b-2 border-transparent hover:border-jualn-black cursor-pointer transition-all z-10"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* Mega Menu Dropdown Dinamis */}
            <div 
              className={`absolute top-[64px] left-0 w-full bg-white shadow-card-hover transition-all duration-300 border-t border-gray-100 overflow-hidden
                ${activeMenu && MEGA_MENU_DATA[activeMenu] ? 'opacity-100 visible py-10' : 'opacity-0 invisible py-0 h-0'}
              `}
            >
              {activeMenu && MEGA_MENU_DATA[activeMenu] && (
                <div className="max-w-[1000px] mx-auto px-6 grid grid-cols-4 gap-8 text-sm">
                  {/* Kolom 1 */}
                  <div>
                    <h4 className="font-bold mb-4 text-jualn-black">{MEGA_MENU_DATA[activeMenu].title}</h4>
                    <ul className="space-y-3 text-gray-500 font-medium">
                      {MEGA_MENU_DATA[activeMenu].items.map((subItem, idx) => (
                        <li 
                          key={idx} 
                          onClick={() => { navigate(`/category/${activeMenu}`); setActiveMenu(null); }} 
                          className="hover:text-jualn-black cursor-pointer transition-colors"
                        >
                          {subItem}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Kolom 2: Promo Banner (Iklan di dalam Mega Menu) */}
                  <div className="col-span-3 bg-[#F5F5F5] rounded-2xl p-8 flex items-center justify-between border border-gray-100">
                    <div>
                      <span className="text-jualn-red font-bold text-xs uppercase tracking-widest mb-2 block">Member Exclusive</span>
                      <h3 className="text-xl font-black mb-2 text-jualn-black">Get 20% Off {activeMenu}</h3>
                      <p className="text-gray-500 text-sm">Use code <span className="font-bold text-jualn-black">JUALN20</span> at checkout.</p>
                    </div>
                    <button 
                      onClick={() => { navigate(`/category/${activeMenu}`); setActiveMenu(null); }}
                      className="bg-jualn-black text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-gray-800 transition-colors"
                    >
                      Shop Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Icons & Search */}
          <div className="flex items-center justify-end gap-5 w-[150px] lg:w-[250px] relative z-10">
            <div className="relative hidden lg:block group/search">
              <div className="bg-[#F5F5F5] hover:bg-gray-200 transition-colors rounded-full flex items-center px-3 py-1.5 w-[140px] focus-within:w-[180px] xl:w-[160px] xl:focus-within:w-[220px] duration-300">
                <SearchIcon onClick={handleSearchSubmit} className="w-4 h-4 text-jualn-black shrink-0 cursor-pointer hover:scale-110 transition-transform" />
                <input 
                  value={localSearch} onChange={(e) => setLocalSearch(e.target.value)} onKeyDown={handleKeyDown}
                  className="bg-transparent border-none outline-none text-[15px] pl-3 w-full text-jualn-black placeholder-gray-400 font-medium" placeholder="Search"
                />
              </div>
            </div>
            
            <button onClick={() => navigate(user ? '/profile' : '/login')} className="text-jualn-black hover:text-gray-500 transition-colors flex items-center justify-center p-1">
              {user?.avatar ? (
                <img 
                  src={user.avatar} 
                  className="w-8 h-8 rounded-full border border-gray-200 object-cover aspect-square shrink-0 shadow-sm" 
                  alt="Profile"
                  referrerPolicy="no-referrer" 
                />
              ) : (
                <UserIcon className="w-6 h-6" />
              )}
            </button>
            
            <button onClick={() => navigate('/cart')} className="relative text-jualn-black hover:text-gray-500 transition-colors p-1">
              <BagIcon className="w-6 h-6" />
              {cartCount > 0 && <span className="absolute -top-0.5 -right-1.5 bg-jualn-red text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">{cartCount}</span>}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Static Promo Banner Bawah (Bisa ditutup) */}
      {showPromo && (
        <div className="bg-[#F5F5F5] text-jualn-black text-center py-3 px-10 border-b border-gray-200 relative group animate-slide-down">
          <span className="block font-bold text-sm tracking-tight mb-0.5">Move, Shop, Customise & Celebrate With Us.</span>
          <span className="text-xs text-gray-500 font-medium">
            No matter what you feel like doing today, It’s better as a Member. <span onClick={() => navigate('/login')} className="underline text-jualn-black cursor-pointer font-bold hover:text-gray-600 transition-colors">Join Us</span>
          </span>
          
          {/* Tombol Tutup Banner Bawah */}
          <button 
            onClick={() => setShowPromo(false)} 
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 hover:bg-gray-300 rounded-full transition-colors opacity-70 hover:opacity-100"
            title="Dismiss promo"
          >
            <CloseIcon className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      )}
      
      {/* Tambahan animasi CSS lokal untuk banner muncul mulus */}
      <style dangerouslySetInnerHTML={{ __html: `
        .animate-slide-down { animation: slideDown 0.3s ease-out; }
        @keyframes slideDown {
          from { transform: translateY(-10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}} />
    </nav>
  );
}