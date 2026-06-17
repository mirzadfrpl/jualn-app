import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';

// --- KOMPONEN ICON ---
const ChevronLeftIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>;
const ChevronRightIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>;
const ChevronDownIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;
const FilterIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>;
const BagIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>;
const CloseIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;

// --- MOCK DATABASE (1000 Produk) ---
const CATEGORY_LIST = ["All", "Shoes", "Clothing", "Accessories", "Electronics", "Cosmetics", "Sports Equipment"];

const IMAGE_BANK = {
  "Shoes": ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format", "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format", "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format", "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&auto=format"],
  "Clothing": ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format", "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format", "https://images.unsplash.com/photo-1594932224030-9455543ad3f2?w=600&auto=format"],
  "Accessories": ["https://images.unsplash.com/photo-1553062407-98eeb94c6a62?w=600&auto=format", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format", "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format"],
  "Electronics": ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format", "https://images.unsplash.com/photo-1592890288564-76628a30a657?w=600&auto=format", "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format"],
  "Cosmetics": ["https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&auto=format"],
  "Sports Equipment": ["https://images.unsplash.com/photo-1515523110800-9415d13b84a8?w=600&auto=format", "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format"]
};

// Fungsi pembuat data tetap di luar agar tidak ter-render ulang setiap kali state berubah
const generateProducts = (count) => {
  const products = [];
  const brands = ["Nike", "Adidas", "JuaLn", "TechPro", "Vogue", "Sony", "Apple", "Puma"];
  const promos = ["Just In", "Bestseller", "Sale", "Limited", ""];
  const colorSwatches = ["bg-jualn-black", "bg-white border", "bg-jualn-red", "bg-gray-400", "bg-blue-600", "bg-yellow-400", "bg-green-800"];

  for (let i = 1; i <= count; i++) {
    const cat = CATEGORY_LIST[Math.floor(Math.random() * (CATEGORY_LIST.length - 1)) + 1];
    const brand = brands[Math.floor(Math.random() * brands.length)];
    const images = IMAGE_BANK[cat] || IMAGE_BANK["Shoes"];
    const promo = promos[Math.floor(Math.random() * promos.length)];
    
    const colorCount = Math.floor(Math.random() * 5);
    const itemColors = [];
    for(let c=0; c<colorCount; c++) itemColors.push(colorSwatches[Math.floor(Math.random() * colorSwatches.length)]);

    products.push({
      id: i,
      title: `${brand} Collection Series ${Math.floor(Math.random() * 900) + 100}`,
      subtitle: `Premium ${cat}`,
      price: Math.floor(Math.random() * 500) + 49,
      category: cat, // Penting: Ini yang akan dicocokkan dengan URL
      promo: promo,
      promoColor: promo === "Sale" || promo === "Just In" ? "text-jualn-red" : "text-jualn-black",
      image: images[Math.floor(Math.random() * images.length)],
      colors: itemColors,
      extraColors: Math.random() > 0.7 && colorCount > 0 ? `+${Math.floor(Math.random() * 3) + 1}` : null
    });
  }
  return products;
};

const ALL_PRODUCTS_DATABASE = generateProducts(1000);

// --- KOMPONEN UTAMA ---
export default function CategoryScreen({ onAddToCart }) {
  // 1. Tangkap parameter URL
  const { categoryName } = useParams(); 
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // 2. Tentukan kebenaran mutlak dari URL (TIDAK BOLEH PAKAI useState UNTUK INI LAGI)
  const activeCategory = categoryName || "All";
  const searchQuery = searchParams.get('q') || "";

  // 3. State UI lokal (Sidebar, Load More, Toast)
  const [showFilters, setShowFilters] = useState(true);
  const [pickupToday, setPickupToday] = useState(false);
  const [visibleCount, setVisibleCount] = useState(24);
  const [toast, setToast] = useState(null);

  // Auto-close Toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Reset pagination tiap kali ganti kategori/search
  useEffect(() => {
    setVisibleCount(24);
  }, [activeCategory, searchQuery]);

  // 4. Logika Filter Ketat (Murni berdasarkan URL)
  const filteredProducts = useMemo(() => {
    let results = ALL_PRODUCTS_DATABASE;

    // Filter Kategori (Abaikan jika "All")
    if (activeCategory !== "All") {
      results = results.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());
    }

    // Filter Teks Pencarian (?q=...)
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      results = results.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query)
      );
    }
    
    return results;
  }, [searchQuery, activeCategory]);

  return (
    <div className="bg-white min-h-screen font-sans text-jualn-black relative">
      
      {/* Toast Notifikasi Add to Cart */}
      {toast && (
        <div className="fixed top-24 right-6 z-[200] bg-jualn-black text-white px-6 py-4 rounded-xl shadow-card flex items-center gap-3 animate-slide-up">
          <div className="bg-jualn-red rounded-full p-1"><CheckIcon className="w-3 h-3 text-white" /></div>
          <span className="text-sm font-bold">{toast}</span>
        </div>
      )}

      {/* 1. Top Promo Slider */}
      <div className="bg-[#F5F5F5] py-2 flex justify-between items-center px-4 md:px-10 border-b border-gray-200">
        <button className="p-1 hover:bg-gray-200 rounded-full transition-colors"><ChevronLeftIcon className="w-5 h-5 text-jualn-black" /></button>
        <span className="text-[11px] sm:text-xs font-bold underline cursor-pointer hover:text-gray-600 transition-colors tracking-wide text-center">
          Extra 20% Off Select Styles: Use code SUMMER
        </span>
        <button className="p-1 hover:bg-gray-200 rounded-full transition-colors"><ChevronRightIcon className="w-5 h-5 text-jualn-black" /></button>
      </div>

      {/* 2. Page Header & Actions */}
      <div className="sticky top-[64px] md:top-0 bg-white/95 backdrop-blur-md z-40 py-6 px-6 lg:px-12 flex flex-col md:flex-row justify-between md:items-center gap-4">
        
        {/* Dynamic Title */}
        <div>
          <h1 className="text-xl md:text-2xl font-medium tracking-tight flex items-center gap-2">
            {activeCategory} Collection <span className="text-gray-500 text-lg">({filteredProducts.length})</span>
          </h1>
          {searchQuery && (
            <div className="flex items-center gap-2 mt-2">
              <span className="text-sm text-gray-500">Results for "{searchQuery}"</span>
              {/* Tombol Clear Search */}
              <button 
                onClick={() => navigate(`/category/${activeCategory}`)} 
                className="flex items-center text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-full transition-colors"
              >
                Clear <CloseIcon className="w-3 h-3 ml-1" />
              </button>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-6 text-[15px] font-medium border-t md:border-none pt-4 md:pt-0 border-gray-100">
          <button 
            onClick={() => setShowFilters(!showFilters)} 
            className="hidden md:flex items-center gap-2 hover:text-gray-500 transition-colors"
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'} 
            <FilterIcon className="w-5 h-5" />
          </button>
          
          <button className="flex items-center gap-2 hover:text-gray-500 transition-colors">
            Sort By <ChevronDownIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. Main Content Layout */}
      <div className="px-6 lg:px-12 flex gap-10 mt-2">
        
        {/* SIDEBAR FILTER */}
        <aside className={`shrink-0 w-[240px] transition-all duration-300 overflow-hidden hidden md:block sticky top-[120px] h-[calc(100vh-120px)] overflow-y-auto no-scrollbar ${showFilters ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10 w-0"}`}>
          
          <div className="flex justify-between items-center py-5 border-b border-gray-200 cursor-pointer" onClick={() => setPickupToday(!pickupToday)}>
            <span className="font-medium text-[15px]">Pick Up Today</span>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${pickupToday ? 'bg-jualn-black' : 'bg-gray-300'}`}>
              <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 ease-in-out shadow-sm ${pickupToday ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
          </div>

          <ul className="py-6 space-y-4 border-b border-gray-200 pb-6">
            <h3 className="font-bold text-jualn-black mb-2">Categories</h3>
            {CATEGORY_LIST.map((cat, idx) => (
              <li 
                key={idx} 
                /* INI KUNCI UTAMANYA: Mengarahkan klik langsung mengubah URL */
                onClick={() => navigate(`/category/${cat}${searchQuery ? `?q=${searchQuery}` : ''}`)}
                className={`font-medium text-[15px] cursor-pointer transition-colors ${activeCategory.toLowerCase() === cat.toLowerCase() ? 'text-jualn-black font-black' : 'text-gray-600 hover:text-jualn-black'}`}
              >
                {cat}
              </li>
            ))}
          </ul>
        </aside>

        {/* PRODUCT GRID */}
        <div className={`flex-1 flex flex-col pb-24 transition-all duration-300`}>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-32 bg-[#F5F5F5] rounded-3xl mt-4">
              <div className="text-6xl mb-4 opacity-50">🕵️‍♂️</div>
              <h2 className="text-2xl font-bold text-gray-500">We couldn't find anything.</h2>
              <p className="text-gray-400 mt-2">Try searching for something else or clearing your filters.</p>
              <button 
                onClick={() => navigate('/category/All')} 
                className="mt-6 bg-jualn-black text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-gray-800 transition-colors"
              >
                View All Products
              </button>
            </div>
          ) : (
            <>
              <div className={`grid grid-cols-2 gap-x-4 gap-y-12 ${showFilters ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-4 xl:grid-cols-5'}`}>
                {filteredProducts.slice(0, visibleCount).map((p) => (
                  <div key={p.id} className="group cursor-pointer">
                    {/* Gambar Area */}
                    <div className="relative aspect-[4/5] bg-[#F5F5F5] rounded-xl overflow-hidden mb-3">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out" />
                      
                      {/* Hover Actions */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                        <button 
                          onClick={(e) => { 
                            e.stopPropagation(); 
                            onAddToCart(p); 
                            setToast("Added to Bag"); 
                          }} 
                          className="bg-white p-3 rounded-full text-jualn-black hover:bg-jualn-black hover:text-white shadow-card transition-colors flex items-center justify-center"
                        >
                          <BagIcon className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Info Area */}
                    {p.colors && p.colors.length > 0 ? (
                      <div className="flex items-center gap-1.5 mb-2.5 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {p.colors.map((c, i) => <div key={i} className={`w-3.5 h-3.5 rounded-full ${c}`}></div>)}
                        {p.extraColors && <span className="text-[11px] text-gray-500 font-medium ml-1">{p.extraColors}</span>}
                      </div>
                    ) : (
                      <div className="h-4 mb-2.5"></div> 
                    )}

                    <div className="flex flex-col gap-0.5">
                      {p.promo && <span className={`${p.promoColor} text-[15px] font-medium mb-1`}>{p.promo}</span>}
                      <h3 className="font-medium text-[15px] text-jualn-black leading-tight line-clamp-1">{p.title}</h3>
                      <p className="text-[15px] text-gray-500">{p.subtitle}</p>
                      <p className="font-medium text-[15px] text-jualn-black mt-2">Rp {p.price.toLocaleString('id-ID')}.000</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More */}
              {visibleCount < filteredProducts.length && (
                <div className="flex justify-center mt-16 border-t border-gray-200 pt-10">
                  <button 
                    onClick={() => setVisibleCount(prev => prev + 24)}
                    className="bg-white border border-gray-300 text-jualn-black px-10 py-3 rounded-full font-bold hover:border-jualn-black transition-colors shadow-sm"
                  >
                    View More Products
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { width: 6px; }
        .no-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .no-scrollbar::-webkit-scrollbar-thumb { background-color: #E5E7EB; border-radius: 10px; }
        .no-scrollbar:hover::-webkit-scrollbar-thumb { background-color: #9CA3AF; }
        
        .animate-slide-up { animation: slideUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        @keyframes slideUp {
          from { transform: translate(50%, -20px); opacity: 0; }
          to { transform: translate(50%, 0); opacity: 1; }
        }
      `}} />
    </div>
  );
}

// Komponen Pembantu untuk Notifikasi Toast
const CheckIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
);