import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Rute Fiktif: TB Simatupang -> Lenteng Agung -> Margonda Depok
const ROUTE_POINTS = [
  [-6.2925, 106.8227], // Titik 1 (Gudang Jakarta)
  [-6.3255, 106.8321], // Titik 2 (Jalan Raya)
  [-6.3644, 106.8286], // Titik 3 (Gerbang Kota)
  [-6.3950, 106.8250]  // Titik 4 (Tujuan - Depok)
];

const IkonKurir = L.divIcon({ html: '<div style="font-size: 28px;">🚚</div>', className: '', iconSize: [30, 30], iconAnchor: [15, 15]});
const IkonRumah = L.divIcon({ html: '<div style="font-size: 28px;">📍</div>', className: '', iconSize: [30, 30], iconAnchor: [15, 30]});

export default function TrackingScreen({ onBackHome }) {
  const [courierPos, setCourierPos] = useState(ROUTE_POINTS[0]);
  const [progress, setProgress] = useState(0);
  const [arrived, setArrived] = useState(false);
  const [reviewScore, setReviewScore] = useState(0);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    let currentStep = 0;
    const totalSteps = 100;
    
    const interval = setInterval(() => {
      currentStep += 1;
      const progressPercent = currentStep / totalSteps;
      setProgress(currentStep);

      // Logika pergerakan melengkung mengikuti titik rute
      let segmentIndex = Math.floor(progressPercent * (ROUTE_POINTS.length - 1));
      if (segmentIndex >= ROUTE_POINTS.length - 1) segmentIndex = ROUTE_POINTS.length - 2;
      
      const segmentProgress = (progressPercent * (ROUTE_POINTS.length - 1)) - segmentIndex;
      const startP = ROUTE_POINTS[segmentIndex];
      const endP = ROUTE_POINTS[segmentIndex + 1];
      
      const newLat = startP[0] + (endP[0] - startP[0]) * segmentProgress;
      const newLng = startP[1] + (endP[1] - startP[1]) * segmentProgress;
      
      setCourierPos([newLat, newLng]);

      if (currentStep >= totalSteps) {
        clearInterval(interval);
        setArrived(true);
        // Notifikasi popup ala OS sungguhan
        alert('🔔 NOTIFIKASI JUALN: Yey! Pesanan halu kamu sudah sampai di tujuan!');
      }
    }, 100); // Kecepatan kurir

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Status */}
      <div className="bg-white p-6 rounded-2xl shadow-card text-center border border-gray-100">
        <h2 className="text-2xl font-extrabold text-jualn-navy mb-2">
          {arrived ? 'Pesanan Mendarat! 🎉' : 'Pesanan Sedang Dikirim 🚚'}
        </h2>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-2 overflow-hidden">
          <div className="bg-jualn-cyan h-3 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="text-sm font-bold text-gray-500">{arrived ? 'Selesai' : `Estimasi tiba... (${progress}%)`}</p>
      </div>
      
      {/* Peta Interaktif */}
      <div className="bg-white p-4 rounded-2xl shadow-card border border-gray-100 h-96 w-full overflow-hidden relative z-0">
        <MapContainer center={[-6.3400, 106.8280]} zoom={12} style={{ height: '100%', width: '100%', borderRadius: '0.75rem' }}>
          <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
          
          {/* Garis Rute (Jalan) */}
          <Polyline positions={ROUTE_POINTS} color="#00A8CC" weight={5} dashArray="10, 10" opacity={0.6} />
          
          <Marker position={ROUTE_POINTS[ROUTE_POINTS.length - 1]} icon={IkonRumah}><Popup>Tujuan: Depok</Popup></Marker>
          <Marker position={courierPos} icon={IkonKurir}><Popup>Kurir Express</Popup></Marker>
        </MapContainer>
      </div>

      {/* Sistem Review (Muncul setelah sampai) */}
      {arrived && (
        <div className="bg-white p-8 rounded-2xl shadow-card border border-gray-100 text-center animate-pulse-once">
          {!reviewSubmitted ? (
            <>
              <h3 className="text-xl font-bold text-jualn-navy mb-4">Bagaimana ilusi belanjanya?</h3>
              <div className="flex justify-center space-x-2 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star} 
                    onClick={() => setReviewScore(star)}
                    className={`text-4xl transition-transform hover:scale-110 ${reviewScore >= star ? 'text-yellow-400' : 'text-gray-200'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setReviewSubmitted(true)}
                disabled={reviewScore === 0}
                className="bg-jualn-coral text-white font-bold px-8 py-3 rounded-xl hover:bg-opacity-90 disabled:bg-gray-300 transition-colors"
              >
                Kirim Ulasan Palsu
              </button>
            </>
          ) : (
            <div>
              <div className="text-4xl mb-4">💖</div>
              <h3 className="text-xl font-bold text-jualn-navy mb-4">Terima kasih atas {reviewScore} bintangnya!</h3>
              <button onClick={onBackHome} className="bg-jualn-navy text-white font-bold px-8 py-3 rounded-xl">Kembali Belanja</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}