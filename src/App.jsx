import { useState, useEffect } from 'react';
// 1. Import React Router
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';

// 2. Import Firebase Auth
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase'; 

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeScreen from './screens/HomeScreen';
import CategoryScreen from './screens/CategoryScreen';
import LoginScreen from './screens/LoginScreen';
import ProfileScreen from './screens/ProfileScreen';
import CartScreen from './screens/CartScreen';
import TrackingScreen from './screens/TrackingScreen';

// Komponen Pembungkus Utama (Agar bisa membaca rute URL)
function MainApp() {
  const [user, setUser] = useState(null);
  const [isSplash, setIsSplash] = useState(true);
  const [balance, setBalance] = useState(10000000000);
  const [cart, setCart] = useState([]);

  const location = useLocation(); 
  const navigate = useNavigate();

  // Efek Firebase (Pemantau Sesi)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({
          name: currentUser.displayName,
          email: currentUser.email,
          avatar: currentUser.photoURL
        });
        // Jika sedang di halaman login tapi ternyata sudah login, lempar ke home
        if (location.pathname === '/login') navigate('/');
      } else {
        setUser(null);
        navigate('/login'); // Lempar ke login jika tidak ada sesi
      }
      setTimeout(() => setIsSplash(false), 1500); 
    });

    return () => unsubscribe();
  }, [navigate, location.pathname]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Gagal Logout:", error);
    }
  };

  // Tampilan Loading Splash
  if (isSplash) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <h1 className="text-5xl font-black animate-pulse">JuaLn<span className="text-jualn-red">.</span></h1>
      </div>
    );
  }

  // Sembunyikan Navbar/Footer di halaman Login
  const hideLayout = location.pathname === '/login';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {!hideLayout && (
        <Navbar cartCount={cart.length} user={user} />
      )}
      
      <main className="grow">
        <Routes>
          {/* Daftar URL Aplikasi JuaLn */}
          <Route path="/" element={<HomeScreen onAddToCart={(p) => setCart([...cart, p])} />} />
          <Route path="/login" element={<LoginScreen />} />
          
          {/* URL Kategori Dinamis */}
          <Route path="/category/:categoryName" element={<CategoryScreen onAddToCart={(p) => setCart([...cart, p])} />} />
          <Route path="/category" element={<CategoryScreen onAddToCart={(p) => setCart([...cart, p])} />} />
          
          <Route path="/profile" element={<ProfileScreen user={user} balance={balance} onLogout={handleLogout} />} />
          
          <Route path="/cart" element={
            <CartScreen 
              cart={cart} 
              onRemove={(i) => setCart(cart.filter((_, idx) => idx !== i))} 
              onCheckout={(total) => { setBalance(balance - total); setCart([]); navigate('/tracking'); }} 
            />
          } />
          
          <Route path="/tracking" element={<TrackingScreen onBackHome={() => navigate('/')} />} />
        </Routes>
      </main>

      {!hideLayout && <Footer />}
    </div>
  );
}

// Export Utama (Membungkus MainApp dengan BrowserRouter)
export default function App() {
  return (
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  );
}