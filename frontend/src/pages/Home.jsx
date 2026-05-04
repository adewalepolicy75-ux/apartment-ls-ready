import { useState } from 'react';
import { Search, MapPin, Home as HomeIcon, Building, DollarSign, CheckCircle } from 'lucide-react';

function Home() {
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('Apartment');
  const [priceRange, setPriceRange] = useState('$500 – $2,500');

  return (
    <div className="pt-20">
      {/* Hero Section with Image Background */}
      <div className="relative text-white py-20 bg-cover bg-center" style={{ 
        backgroundImage: `url('/images/homeBackground3.jpeg')`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">Find Your Perfect Home</h1>
            <p className="text-xl mb-10">Buy or rent apartments that fit your lifestyle and budget.</p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <button className="bg-white text-orange-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition">
                RENT APARTMENTS
              </button>
              <button className="border-2 border-white text-white px-6 py-2 rounded-full font-semibold hover:bg-white hover:text-orange-600 transition">
                BUY APARTMENTS
              </button>
            </div>
            
            {/* Search Section */}
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-gray-700"
                  >
                    <option value="">Select Location</option>
                    <option value="new-york">New York</option>
                    <option value="los-angeles">Los Angeles</option>
                    <option value="miami">Miami</option>
                    <option value="chicago">Chicago</option>
                  </select>
                </div>
                
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select 
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-gray-700"
                  >
                    <option>Property Type</option>
                    <option>Apartment</option>
                    <option>House</option>
                    <option>Condo</option>
                    <option>Studio</option>
                  </select>
                </div>
                
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select 
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-gray-700"
                  >
                    <option>$500 – $2,500</option>
                    <option>$2,500 – $5,000</option>
                    <option>$5,000 – $10,000</option>
                    <option>$10,000+</option>
                  </select>
                </div>
                
                <button className="bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition flex items-center justify-center gap-2">
                  <Search className="w-5 h-5" /> SEARCH
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">WIDE RANGE OF PROPERTIES</h3>
            <p className="text-gray-500">Choose from a variety of apartments in prime locations.</p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <HomeIcon className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">BUY OR RENT WITH EASE</h3>
            <p className="text-gray-500">Flexible options to suit your needs and budget.</p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">TRUSTED & RELIABLE</h3>
            <p className="text-gray-500">We're here to help you every step of the way.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
