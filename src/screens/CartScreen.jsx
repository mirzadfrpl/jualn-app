export default function CartScreen({ cart, onRemove, onCheckout }) {
  // Hitung total harga otomatis
  const totalCartPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="max-w-3xl mx-auto pb-8">
      <h2 className="text-3xl font-bold text-jualn-navy mb-6">Your Cart 🛒</h2>
      
      {cart.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl shadow-card text-center border border-gray-100">
          <div className="text-5xl mb-4">💨</div>
          <h3 className="text-xl font-bold text-gray-400 mb-4">Keranjang Anda masih kosong.</h3>
          <p className="text-sm text-gray-500">Mulai pilih barang mewah impian Anda sekarang!</p>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow-card border border-gray-100">
          {cart.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors rounded-lg px-2">
              <div className="flex items-center space-x-4">
                <div className="text-4xl bg-jualn-bg p-3 rounded-xl">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-jualn-navy">{item.title}</h4>
                  <p className="text-jualn-coral font-semibold">Rp {item.price.toLocaleString('id-ID')}</p>
                </div>
              </div>
              <button 
                onClick={() => onRemove(idx)} 
                className="text-red-400 hover:text-red-600 font-bold p-2 transition-colors rounded-full hover:bg-red-50"
                title="Hapus dari keranjang"
              >
                ✕
              </button>
            </div>
          ))}
          
          <div className="mt-8 border-t-2 border-dashed border-gray-200 pt-6">
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-semibold text-gray-500">Total Pembayaran</span>
              <span className="text-2xl font-extrabold text-jualn-navy">
                Rp {totalCartPrice.toLocaleString('id-ID')}
              </span>
            </div>
            <button 
              onClick={() => onCheckout(totalCartPrice)}
              className="w-full bg-jualn-navy text-white font-bold text-lg py-4 rounded-xl hover:bg-opacity-90 transition-all shadow-lg shadow-jualn-navy/30"
            >
              Checkout Sekarang
            </button>
          </div>
        </div>
      )}
    </div>
  );
}