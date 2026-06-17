export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-400 py-12 px-6">
      {/* Newsletter Section */}
      <div className="max-w-4xl mx-auto text-center mb-12 border-b border-gray-800 pb-12">
        <h2 className="text-3xl text-white font-bold mb-4">Subscribe to our newsletter</h2>
        <div className="flex justify-center mt-6">
          <input type="email" placeholder="Enter your email address" className="px-4 py-3 w-80 rounded-l-md" />
          <button className="bg-red-600 text-white px-6 py-3 rounded-r-md font-bold">Subscribe</button>
        </div>
      </div>

      {/* Links Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-4 gap-8 text-sm">
        <div>
          <h4 className="text-white font-bold mb-4 uppercase">Contact us</h4>
          <p>E : Info@jualn.com.au</p>
          <p>P : 02 9756 0388</p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 uppercase">Warehouse address</h4>
          <p>Unit 11/6-8 Allen Place, Wetherill Park NSW 2164</p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 uppercase">Opening Times</h4>
          <p>Monday - Friday</p>
          <p>10am - 4pm</p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 uppercase">Product Categories</h4>
          <ul className="space-y-2">
            <li>High Pressure Burners</li>
            <li>Low pressure burners</li>
            <li>Accessories</li>
          </ul>
        </div>
      </div>
      
      <div className="text-center mt-12 text-xs border-t border-gray-800 pt-6">
        © 2026 JuaLn. All Rights Reserved.
      </div>
    </footer>
  );
}