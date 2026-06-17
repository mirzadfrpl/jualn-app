import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// --- KOMPONEN SVG ICONS ---
const StarIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>;
const CheckIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>;
const EyeIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const ChevronRightIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>;
const CartIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>;
const CloseIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;

// Icons Kategori
const TechIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/></svg>;
const ShirtIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.38 3.46L16 2a8 8 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>;
const WatchIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="7"/><polyline points="12 9 12 12 13.5 13.5"/><path d="M16.51 17.35l-.35 3.83a2 2 0 0 1-2 1.82H9.83a2 2 0 0 1-2-1.82l-.35-3.83m.01-10.7l.35-3.83A2 2 0 0 1 9.83 1h4.35a2 2 0 0 1 2 1.82l.35 3.83"/></svg>;
const ShoeIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5M4 15v-3a4 4 0 0 1 4-4h6l4 2 2 2v2"/></svg>;
const BeautyIcon = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;

// --- MOCK DATA ---
const KATALOG_PRODUK = [
  { id: 1, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format", title: "Wireless Headphones X1", rating: 4.9, price: 2100000, oldPrice: 2800000, category: "Electronics", sold: 2400, badge: "-25%", stock: 15, desc: "Noise cancellation tingkat lanjut." },
  { id: 2, image: "https://images.unsplash.com/photo-1592890288564-76628a30a657?w=500&auto=format", title: "Flagship Phone S24", rating: 4.8, price: 15500000, oldPrice: null, category: "Phone", sold: 1100, badge: null, stock: 5, desc: "Layar LTPO terbaik dengan kamera AI." },
  { id: 3, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format", title: "Laptop Pro M3 Max", rating: 5.0, price: 58000000, oldPrice: 65000000, category: "Computers", sold: 850, badge: "-10%", stock: 2, desc: "Performa brutal untuk profesional." },
  { id: 4, image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500&auto=format", title: "Luxury Skincare Set", rating: 4.7, price: 1200000, oldPrice: 1500000, category: "Cosmetics", sold: 3200, badge: "-20%", stock: 50, desc: "Hasil glowing dalam 7 hari." },
  { id: 5, image: "https://images.unsplash.com/photo-1594932224030-9455543ad3f2?w=500&auto=format", title: "Regular Fit Linen Shirt", rating: 4.5, price: 350000, oldPrice: null, category: "Clothing", sold: 5500, badge: null, stock: 120, desc: "Bahan adem dan menyerap keringat." },
  { id: 6, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format", title: "Smart Watch Series 9", rating: 4.6, price: 5900000, oldPrice: 7000000, category: "Electronics", sold: 990, badge: "-15%", stock: 25, desc: "Sensor kesehatan terlengkap." },
  { id: 7, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format", title: "Air Max Cloud Sneakers", rating: 4.8, price: 2500000, oldPrice: null, category: "Shoes", sold: 1800, badge: null, stock: 8, desc: "Bantalan udara paling empuk." },
  { id: 8, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format", title: "Classic Aviator Glasses", rating: 4.4, price: 800000, oldPrice: 1000000, category: "Accessories", sold: 3200, badge: "-20%", stock: 40, desc: "Gaya klasik pelindung UV." },
  { id: 9, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format", title: "Mirrorless Camera Z", rating: 4.9, price: 9500000, oldPrice: 12000000, category: "Electronics", sold: 450, badge: "-30%", stock: 3, desc: "Detail foto yang tajam." },
  { id: 10, image: "https://images.unsplash.com/photo-1553062407-98eeb94c6a62?w=500&auto=format", title: "Minimalist Backpack", rating: 4.3, price: 550000, oldPrice: null, category: "Accessories", sold: 6100, badge: null, stock: 200, desc: "Desain simpel namun muat banyak." }
];

const SIDEBAR_CATEGORIES = [
  { name: "Electronics & Tech", icon: <TechIcon className="w-5 h-5" />, path: "Electronics" },
  { name: "Clothing & Wear", icon: <ShirtIcon className="w-5 h-5" />, path: "Clothing" },
  { name: "Shoes & Sneakers", icon: <ShoeIcon className="w-5 h-5" />, path: "Shoes" },
  { name: "Watches & Accessories", icon: <WatchIcon className="w-5 h-5" />, path: "Accessories" },
  { name: "Beauty & Cosmetics", icon: <BeautyIcon className="w-5 h-5" />, path: "Cosmetics" },
];

export default function HomeScreen({ onAddToCart }) {
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);
  const [quickView, setQuickView] = useState(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Mengambil 5 produk pertama yang diskon untuk section Deals
  const dealsProducts = useMemo(() => KATALOG_PRODUK.filter(p => p.badge).slice(0, 5), []);
  const recommendedProducts = useMemo(() => KATALOG_PRODUK, []);

  return (
    <div className="bg-[#F5F5F5] min-h-screen font-sans text-jualn-black pb-20">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-24 right-6 z-[100] bg-jualn-black text-white px-6 py-4 rounded-xl shadow-card flex items-center gap-3 animate-slide-up">
          <div className="bg-jualn-red rounded-full p-1"><CheckIcon className="w-3 h-3 text-white" /></div>
          <span className="text-sm font-bold">{toast}</span>
        </div>
      )}

      {/* 1. HERO SECTION (Sidebar + Banners) - Mirip Gambar Referensi */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-6 pt-6">
        <div className="bg-white border border-gray-200 rounded-2xl flex flex-col lg:flex-row overflow-hidden shadow-sm">
          
          {/* Sidebar Menu */}
          <div className="w-full lg:w-[250px] p-4 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col">
            <ul className="space-y-1">
              {SIDEBAR_CATEGORIES.map((cat, idx) => (
                <li 
                  key={idx} 
                  onClick={() => navigate(`/category/${cat.path}`)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F5F5F5] cursor-pointer transition-colors group text-gray-600 hover:text-jualn-black"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400 group-hover:text-jualn-black transition-colors">{cat.icon}</span>
                    <span className="font-medium text-sm">{cat.name}</span>
                  </div>
                  <ChevronRightIcon className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </li>
              ))}
              <li 
                onClick={() => navigate(`/category/All`)}
                className="flex items-center p-3 rounded-xl hover:bg-[#F5F5F5] cursor-pointer transition-colors text-jualn-red font-medium text-sm mt-2"
              >
                More categories
              </li>
            </ul>
          </div>

          {/* Main Banner */}
          <div className="flex-1 relative bg-blue-50 p-8 md:p-12 flex flex-col justify-center overflow-hidden">
            <div className="relative z-10 max-w-sm">
              <span className="text-blue-600 font-bold text-sm tracking-wide">New trending</span>
              <h1 className="text-4xl font-black text-jualn-black mt-2 leading-tight">Electronic items</h1>
              <button 
                onClick={() => navigate('/category/Electronics')}
                className="mt-6 bg-white text-jualn-black font-bold px-6 py-2.5 rounded-full shadow-sm hover:shadow-md transition-shadow text-sm flex items-center gap-2"
              >
                Learn more <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>
            {/* Dekorasi Gambar Banner Utama */}
            <img 
              src="https://images.unsplash.com/photo-1592890288564-76628a30a657?w=600&auto=format&fit=crop&q=60" 
              className="absolute right-0 top-1/2 -translate-y-1/2 h-[120%] object-cover object-left opacity-90 mix-blend-multiply pointer-events-none hidden md:block"
              alt="Electronics"
            />
          </div>

          {/* Side Promo Banner */}
          <div className="w-full lg:w-[280px] bg-jualn-red p-8 flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="relative z-10 text-white">
              <p className="text-xl font-medium leading-snug">Get Extra 20% off with new supplier</p>
              <button className="mt-6 bg-white/20 backdrop-blur-sm border border-white/50 text-white font-bold px-8 py-2.5 rounded-full text-sm hover:bg-white hover:text-jualn-red transition-colors">
                Get offer
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. DEALS AND OFFERS SECTION */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-6 pt-6">
        <div className="bg-white border border-gray-200 rounded-2xl flex flex-col lg:flex-row overflow-hidden shadow-sm">
          
          {/* Timer Block */}
          <div className="w-full lg:w-[250px] p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-center">
            <h2 className="text-xl font-bold text-jualn-black leading-tight">Deals and offers</h2>
            <p className="text-gray-500 text-sm mt-1 mb-4">Hygiene equipments</p>
            <div className="flex gap-2 text-center">
              {['04', '13', '34', '56'].map((time, i) => (
                <div key={i} className="bg-gray-800 text-white rounded-lg p-2 w-12 flex flex-col items-center">
                  <span className="font-bold text-lg leading-none">{time}</span>
                  <span className="text-[9px] mt-1 text-gray-300">{['Days', 'Hour', 'Min', 'Sec'][i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deals Products List */}
          <div className="flex-1 flex overflow-x-auto no-scrollbar p-6 gap-6">
            {dealsProducts.map(p => (
              <div key={p.id} onClick={() => navigate(`/category/${p.category}`)} className="shrink-0 w-[140px] flex flex-col items-center text-center cursor-pointer group">
                <div className="w-full aspect-square bg-[#F5F5F5] rounded-xl flex items-center justify-center p-4 mb-3 group-hover:scale-105 transition-transform">
                  <img src={p.image} className="max-h-full object-contain mix-blend-multiply" alt={p.title} />
                </div>
                <h3 className="text-sm text-jualn-black line-clamp-1">{p.title}</h3>
                <span className="bg-red-100 text-jualn-red text-xs font-bold px-2.5 py-0.5 rounded-full mt-2">
                  {p.badge}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. FEATURED CATEGORY BLOCK (Home & Outdoor style) */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-6 pt-6">
        <div className="bg-white border border-gray-200 rounded-2xl flex flex-col lg:flex-row overflow-hidden shadow-sm">
          
          {/* Featured Image Left */}
          <div className="w-full lg:w-[250px] relative min-h-[200px] lg:min-h-full bg-orange-50 p-8 flex flex-col">
            <div className="relative z-10">
              <h2 className="text-xl font-bold text-jualn-black leading-tight">Lifestyle & Accessories</h2>
              <button 
                onClick={() => navigate('/category/Accessories')}
                className="mt-4 bg-white text-jualn-black font-bold px-4 py-2 rounded-full text-xs shadow-sm flex items-center w-fit"
              >
                Explore all <ChevronRightIcon className="w-3 h-3 ml-1" />
              </button>
            </div>
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format" className="absolute bottom-0 right-0 w-32 h-32 object-cover rounded-tl-3xl opacity-80 mix-blend-multiply" alt="Accessories" />
          </div>

          {/* Grid Products Right */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 divide-x divide-y divide-gray-100 border-l border-gray-100">
            {KATALOG_PRODUK.slice(5, 13).map(p => (
              <div key={p.id} className="p-4 flex flex-col group cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setQuickView(p)}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm text-jualn-black line-clamp-1 pr-2">{p.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">From<br/><span className="font-bold text-jualn-black text-sm">Rp {(p.price/1000).toLocaleString()}k</span></p>
                  </div>
                  <div className="w-16 h-16 shrink-0 bg-[#F5F5F5] rounded-lg p-1">
                    <img src={p.image} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform" alt={p.title} />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. RECOMMENDED ITEMS GRID */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-6 pt-10">
        <h2 className="text-2xl font-bold text-jualn-black mb-6">Recommended items</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {recommendedProducts.map(p => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col group hover:shadow-card transition-shadow relative">
              <div className="aspect-square bg-white mb-4 relative overflow-hidden flex items-center justify-center">
                <img src={p.image} className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500" alt={p.title} />
                
                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button onClick={(e) => { e.stopPropagation(); setQuickView(p); }} className="bg-white text-jualn-black p-2.5 rounded-full hover:bg-jualn-black hover:text-white transition-colors shadow-sm"><EyeIcon className="w-4 h-4" /></button>
                  <button onClick={(e) => { e.stopPropagation(); onAddToCart(p); setToast("Added to cart!"); }} className="bg-white text-jualn-black p-2.5 rounded-full hover:bg-jualn-red hover:text-white transition-colors shadow-sm"><CartIcon className="w-4 h-4" /></button>
                </div>
              </div>

              <div className="mt-auto">
                <div className="font-bold text-jualn-black text-lg mb-1">
                  Rp {p.price.toLocaleString('id-ID')}
                  {p.oldPrice && <span className="text-xs text-gray-400 line-through ml-2 font-normal">Rp {p.oldPrice.toLocaleString('id-ID')}</span>}
                </div>
                <div className="flex items-center gap-1 mb-2">
                  <StarIcon className="w-3.5 h-3.5 text-orange-400" />
                  <StarIcon className="w-3.5 h-3.5 text-orange-400" />
                  <StarIcon className="w-3.5 h-3.5 text-orange-400" />
                  <StarIcon className="w-3.5 h-3.5 text-orange-400" />
                  <StarIcon className="w-3.5 h-3.5 text-gray-300" />
                  <span className="text-xs text-gray-400 ml-1">{p.rating}</span>
                </div>
                <h3 className="text-sm text-gray-600 line-clamp-2 leading-snug">{p.desc} - {p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. MODAL QUICK VIEW (Cleaned up SVG) */}
      {quickView && (
        <div className="fixed inset-0 bg-jualn-black/70 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row shadow-card-hover relative animate-zoom-in">
            <button onClick={() => setQuickView(null)} className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200 transition-colors z-10"><CloseIcon className="w-5 h-5" /></button>
            
            <div className="w-full md:w-1/2 h-[300px] md:h-auto bg-[#F5F5F5] flex items-center justify-center p-8">
              <img src={quickView.image} className="max-w-full max-h-full object-contain mix-blend-multiply" alt="Detail" />
            </div>
            
            <div className="p-8 md:p-12 flex flex-col justify-center w-full md:w-1/2">
              <span className="text-jualn-red font-bold text-xs uppercase tracking-widest">{quickView.category}</span>
              <h2 className="text-2xl md:text-3xl font-black mt-2 leading-tight text-jualn-black">{quickView.title}</h2>
              <p className="text-gray-500 mt-4 leading-relaxed text-sm md:text-base">{quickView.desc}</p>
              
              <div className="flex items-center gap-6 mt-8 pb-8 border-b border-gray-100">
                <div>
                  <p className="text-xs text-gray-400 font-medium">Price</p>
                  <p className="text-2xl font-black text-jualn-black mt-1">Rp {quickView.price.toLocaleString()}</p>
                </div>
                <div className="h-10 w-px bg-gray-200"></div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Availability</p>
                  <p className="text-lg font-bold text-green-600 mt-1">In Stock ({quickView.stock})</p>
                </div>
              </div>

              <button 
                onClick={() => {
                  onAddToCart(quickView);
                  setToast("Item added to cart");
                  setQuickView(null);
                }}
                className="mt-8 bg-jualn-black text-white w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors shadow-sm"
              >
                <CartIcon className="w-5 h-5" /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER MULTI-COLUMN SEPERTI REFERENSI */}
      <footer className="bg-white border-t border-gray-200 py-16 px-6 mt-20">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <div className="text-2xl font-black text-jualn-black mb-4">JuaLn<span className="text-jualn-red">.</span></div>
            <p className="text-sm text-gray-500 leading-relaxed">Best information about the company goes here but now lorem ipsum is.</p>
          </div>
          <div>
            <h4 className="font-bold text-jualn-black mb-4">About</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="hover:text-jualn-black cursor-pointer">About Us</li>
              <li className="hover:text-jualn-black cursor-pointer">Find store</li>
              <li className="hover:text-jualn-black cursor-pointer">Categories</li>
              <li className="hover:text-jualn-black cursor-pointer">Blogs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-jualn-black mb-4">Partnership</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="hover:text-jualn-black cursor-pointer">About Us</li>
              <li className="hover:text-jualn-black cursor-pointer">Find store</li>
              <li className="hover:text-jualn-black cursor-pointer">Categories</li>
              <li className="hover:text-jualn-black cursor-pointer">Blogs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-jualn-black mb-4">Information</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="hover:text-jualn-black cursor-pointer">Help Center</li>
              <li className="hover:text-jualn-black cursor-pointer">Money Refund</li>
              <li className="hover:text-jualn-black cursor-pointer">Shipping</li>
              <li className="hover:text-jualn-black cursor-pointer">Contact us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-jualn-black mb-4">For users</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="hover:text-jualn-black cursor-pointer">Login</li>
              <li className="hover:text-jualn-black cursor-pointer">Register</li>
              <li className="hover:text-jualn-black cursor-pointer">Settings</li>
              <li className="hover:text-jualn-black cursor-pointer">My Orders</li>
            </ul>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .animate-slide-up { animation: slideUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        @keyframes slideUp { from { transform: translate(0, 20px); opacity: 0; } to { transform: translate(0, 0); opacity: 1; } }
        .animate-zoom-in { animation: zoomIn 0.2s ease-out; }
        @keyframes zoomIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}} />
    </div>
  );
}