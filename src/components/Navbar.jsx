import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// --- KOMPONEN ICON ---
const SearchIcon = ({ className, onClick }) => <svg onClick={onClick} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const UserIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const BagIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>;
const CloseIcon = ({ className, onClick }) => <svg onClick={onClick} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
const TagIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>;
const MenuIcon = ({ className, onClick }) => <svg onClick={onClick} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;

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
  
  // State untuk visibilitas
  const [showTopAd, setShowTopAd] = useState(true); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // State untuk menu HP

  const navigate = useNavigate();

  const handleSearchSubmit = () => {
    if (localSearch.trim() !== "") {
      navigate(`/category/All?q=${localSearch}`);
      setLocalSearch(""); 
      setIsMobileMenuOpen(false); // Tutup menu HP saat cari barang
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearchSubmit();
  };

  const handleNavigate = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false); // Tutup menu HP saat pindah halaman
  };

  return (
    <>
      <nav className="w-full text-jualn-black relative z-50">
        
        {/* 0. TOP AD BANNER (IKLAN) */}
        {showTopAd && (
          <div className="bg-jualn-red text-white py-2.5 px-6 md:px-10 relative flex justify-center items-center group animate-slide-down">
            <div className="flex items-center gap-2 text-[10px] md:text-sm font-medium tracking-wide text-center">
              <TagIcon className="w-4 h-4 hidden sm:block" />
              <span>
                <strong className="font-black">SUPER SALE:</strong> Get up to 50% Off on Selected Items. 
                <span 
                  onClick={() => navigate('/category/All')} 
                  className="underline font-bold ml-1 md:ml-2 cursor-pointer hover:text-gray-200 transition-colors"
                >
                  Shop Now
                </span>
              </span>
            </div>
            
            <button 
              onClick={() => setShowTopAd(false)} 
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/10 rounded-full transition-colors opacity-70 hover:opacity-100"
            >
              <CloseIcon className="w-4 h-4 text-white" />
            </button>
          </div>
        )}

        {/* 1. Top Bar (Hanya PC) */}
        <div className="bg-[#F5F5F5] py-2 px-6 hidden lg:block border-b border-gray-200">
          <div className="max-w-[1400px] mx-auto flex justify-between items-center text-[11px] font-semibold text-gray-500 tracking-wide">
            <div className="flex gap-4 items-center">
              <span className="cursor-pointer hover:text-jualn-black transition-colors">About Us</span>
              <span className="w-px h-3 bg-gray-300"></span>
              <span className="cursor-pointer hover:text-jualn-black transition-colors">Help</span>
            </div>
            <div className="flex gap-4 items-center">
              <span className="cursor-pointer hover:text-jualn-black transition-colors">Track Order</span>
              <span className="w-px h-3 bg-gray-300"></span>
              <span onClick={() => handleNavigate(user ? '/profile' : '/login')} className="cursor-pointer hover:text-jualn-black transition-colors">My Account</span>
            </div>
          </div>
        </div>

        {/* 2. Main Header */}
        <div className="bg-white border-b border-gray-100 relative">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-[60px] md:h-[64px] flex items-center justify-between">
            
            {/* Logo */}
            <div onClick={() => navigate('/')} className="text-xl md:text-2xl font-black tracking-tighter cursor-pointer w-auto lg:w-[150px] relative z-10">
              JuaLn<span className="text-jualn-red">.</span>
            </div>

            {/* Area Navigasi Tengah & Trigger Dropdown (Hanya PC) */}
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
                      handleNavigate(item === 'Home' ? '/' : `/category/${item}`);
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
                    <div>
                      <h4 className="font-bold mb-4 text-jualn-black">{MEGA_MENU_DATA[activeMenu].title}</h4>
                      <ul className="space-y-3 text-gray-500 font-medium">
                        {MEGA_MENU_DATA[activeMenu].items.map((subItem, idx) => (
                          <li 
                            key={idx} 
                            onClick={() => { handleNavigate(`/category/${activeMenu}`); setActiveMenu(null); }} 
                            className="hover:text-jualn-black cursor-pointer transition-colors"
                          >
                            {subItem}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-3 bg-[#F5F5F5] rounded-2xl p-8 flex items-center justify-between border border-gray-100">
                      <div>
                        <span className="text-jualn-red font-bold text-xs uppercase tracking-widest mb-2 block">Member Exclusive</span>
                        <h3 className="text-xl font-black mb-2 text-jualn-black">Get 20% Off {activeMenu}</h3>
                        <p className="text-gray-500 text-sm">Use code <span className="font-bold text-jualn-black">JUALN20</span> at checkout.</p>
                      </div>
                      <button 
                        onClick={() => { handleNavigate(`/category/${activeMenu}`); setActiveMenu(null); }}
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
            <div className="flex items-center justify-end gap-3 md:gap-5 w-auto lg:w-[250px] relative z-10">
              
              {/* Search Box PC */}
              <div className="relative hidden lg:block group/search">
                <div className="bg-[#F5F5F5] hover:bg-gray-200 transition-colors rounded-full flex items-center px-3 py-1.5 w-[140px] focus-within:w-[180px] xl:w-[160px] xl:focus-within:w-[220px] duration-300">
                  <SearchIcon onClick={handleSearchSubmit} className="w-4 h-4 text-jualn-black shrink-0 cursor-pointer hover:scale-110 transition-transform" />
                  <input 
                    value={localSearch} onChange={(e) => setLocalSearch(e.target.value)} onKeyDown={handleKeyDown}
                    className="bg-transparent border-none outline-none text-[15px] pl-3 w-full text-jualn-black placeholder-gray-400 font-medium" placeholder="Search"
                  />
                </div>
              </div>
              
              <button onClick={() => handleNavigate(user ? '/profile' : '/login')} className="text-jualn-black hover:text-gray-500 transition-colors flex items-center justify-center p-1">
                {user?.avatar ? (
                  <img src={user.avatar} className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-gray-200 object-cover aspect-square shrink-0 shadow-sm" alt="Profile" referrerPolicy="no-referrer" />
                ) : (
                  <UserIcon className="w-6 h-6" />
                )}
              </button>
              
              <button onClick={() => handleNavigate('/cart')} className="relative text-jualn-black hover:text-gray-500 transition-colors p-1 mr-1 lg:mr-0">
                <BagIcon className="w-6 h-6" />
                {cartCount > 0 && <span className="absolute -top-0.5 -right-1.5 bg-jualn-red text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">{cartCount}</span>}
              </button>

              {/* Hamburger Menu (Hanya HP) */}
              <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-jualn-black p-1">
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 3. MOBILE MENU DRAWER (Laci Menu HP) */}
      <div className={`fixed inset-0 bg-white z-[100] transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden flex flex-col`}>
        {/* Header Mobile Menu */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-100">
          <div className="text-xl font-black tracking-tighter">JuaLn<span className="text-jualn-red">.</span></div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-gray-100 rounded-full text-gray-600">
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Konten Mobile Menu */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Search Box HP */}
          <div className="flex items-center bg-[#F5F5F5] rounded-full px-4 py-3 mb-8">
            <SearchIcon onClick={handleSearchSubmit} className="w-5 h-5 text-gray-500 shrink-0" />
            <input 
              value={localSearch} 
              onChange={(e) => setLocalSearch(e.target.value)} 
              onKeyDown={handleKeyDown}
              className="bg-transparent border-none outline-none text-base pl-3 w-full text-jualn-black placeholder-gray-400 font-medium" 
              placeholder="Search products..."
            />
          </div>

          {/* Navigasi Utama HP */}
          <div className="flex flex-col gap-6 text-xl font-bold text-jualn-black">
            {['Home', 'Shoes', 'Clothing', 'Accessories', 'New Releases'].map(item => (
              <div 
                key={item} 
                onClick={() => handleNavigate(item === 'Home' ? '/' : `/category/${item}`)}
                className="cursor-pointer hover:text-jualn-red transition-colors"
              >
                {item}
              </div>
            ))}
          </div>

          {/* Navigasi Sekunder HP */}
          <div className="mt-10 pt-10 border-t border-gray-100 flex flex-col gap-5 text-base font-medium text-gray-500">
            <span className="cursor-pointer hover:text-jualn-black">About Us</span>
            <span className="cursor-pointer hover:text-jualn-black">Help</span>
            <span className="cursor-pointer hover:text-jualn-black">Track Order</span>
            <span onClick={() => handleNavigate(user ? '/profile' : '/login')} className="cursor-pointer hover:text-jualn-black">My Account</span>
          </div>
        </div>
      </div>

      {/* Style Animasi */}
      <style dangerouslySetInnerHTML={{ __html: `
        .animate-slide-down { animation: slideDown 0.3s ease-out; }
        @keyframes slideDown {
          from { transform: translateY(-10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}} />
    </>
  );
}