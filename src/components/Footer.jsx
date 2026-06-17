export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-400 py-10 md:py-16 px-6">
      {/* Newsletter Section */}
      <div className="max-w-4xl mx-auto text-center mb-10 md:mb-12 border-b border-gray-800 pb-10 md:pb-12">
        <h2 className="text-2xl md:text-3xl text-white font-bold mb-4">Subscribe to our newsletter</h2>
        
        {/* Input area dibuat responsif (Tumpuk di HP, Memanjang di PC) */}
        <div className="flex flex-col sm:flex-row justify-center mt-6 gap-3 sm:gap-0 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="px-4 py-3 w-full sm:w-80 rounded-xl sm:rounded-l-xl sm:rounded-r-none outline-none focus:ring-2 focus:ring-jualn-red text-black" 
          />
          <button className="bg-jualn-red text-white px-8 py-3 rounded-xl sm:rounded-r-xl sm:rounded-l-none font-bold hover:bg-red-700 transition-colors">
            Subscribe
          </button>
        </div>
      </div>

      {/* Links Section (1 kolom di HP, 2 kolom di Tablet, 4 kolom di Laptop) */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 text-sm">
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Contact us</h4>
          <div className="space-y-2">
            <p>E : Info@jualn.com.au</p>
            <p>P : 02 9756 0388</p>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Warehouse address</h4>
          <p className="leading-relaxed pr-4">Unit 11/6-8 Allen Place, Wetherill Park NSW 2164</p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Opening Times</h4>
          <div className="space-y-2">
            <p>Monday - Friday</p>
            <p>10am - 4pm</p>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Product Categories</h4>
          <ul className="space-y-2">
            <li className="hover:text-jualn-red cursor-pointer transition-colors">High Pressure Burners</li>
            <li className="hover:text-jualn-red cursor-pointer transition-colors">Low pressure burners</li>
            <li className="hover:text-jualn-red cursor-pointer transition-colors">Accessories</li>
          </ul>
        </div>
      </div>
      
      <div className="text-center mt-12 md:mt-16 text-xs border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto gap-4">
        <p>© 2026 JuaLn. All Rights Reserved.</p>
        <div className="flex gap-4">
          <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}