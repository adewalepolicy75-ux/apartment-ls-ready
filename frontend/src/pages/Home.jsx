import { Link } from 'react-router-dom';
import { Home as HomeIcon, Building, CheckCircle, MapPin, Phone, Mail, Award, Clock, Users, TrendingUp, Shield, CreditCard, Star } from 'lucide-react';

function Home() {
  const properties = [
    { id: 1, title: "Luxury Villa", location: "Ikoyi, Lagos", price: "₦250M", image: "/images/a.jpeg" },
    { id: 2, title: "Modern Apartment", location: "Victoria Island, Lagos", price: "₦120M", image: "/images/b.jpeg" },
    { id: 3, title: "Commercial Plaza", location: "Ikeja, Lagos", price: "₦500M", image: "/images/c.jpeg" },
    { id: 4, title: "Beachfront Estate", location: "Lekki, Lagos", price: "₦350M", image: "/images/d.jpeg" },
    { id: 5, title: "Executive Duplex", location: "Banana Island, Lagos", price: "₦800M", image: "/images/e.jpeg" },
    { id: 6, title: "Smart Home", location: "Magodo, Lagos", price: "₦180M", image: "/images/f.jpeg" }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Mr. Adeola Ogunlesi",
      location: "Lagos",
      text: "Excellent service and professional team. Found my dream home through ADRON HOMES.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      role: "Business Executive"
    },
    {
      id: 2,
      name: "Mrs. Funke Adeyemi",
      location: "Abuja",
      text: "Best real estate company in Nigeria. Very transparent and reliable.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      role: "Entrepreneur"
    },
    {
      id: 3,
      name: "Dr. Ibrahim Bello",
      location: "Kano",
      text: "Great experience from start to finish. Highly recommended!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      role: "Medical Doctor"
    }
  ];

  const locations = ['ABUJA', 'LAGOS', 'IBADAN', 'PORT HARCOURT', 'ABEOKUTA', 'ENUGU', 'KANO', 'JOS', 'OWERRI', 'BENIN'];

  return (
    <div className="pt-16 bg-gray-50">
      {/* Hero Section with Background Image */}
      <div className="relative text-white min-h-[600px] flex items-center bg-cover bg-center" style={{ 
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url('/images/a.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}>
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold mb-2 text-orange-300">Sallah Promo</h2>
              <h1 className="text-5xl font-bold mb-6">ENJOY UP TO 50% DISCOUNT</h1>
              <p className="text-xl mb-8">Limited time offer on selected properties</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition">
                  <h3 className="text-2xl font-bold mb-3">Platinum PLOTS</h3>
                  <p className="mb-2">✓ Available</p>
                  <p>Lot of Mouth watering gift items.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition">
                  <h3 className="text-2xl font-bold mb-3">Compact PLOTS</h3>
                  <p className="mb-2">✓ Available</p>
                  <p>Lot of Mouth watering gift items.</p>
                </div>
              </div>
              
              <div className="mt-8">
                <Link to="/properties">
                  <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition shadow-lg hover:shadow-xl hover:scale-105 transform duration-300">
                    Explore Properties
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-orange-500 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div><div className="text-4xl font-bold mb-2">500+</div><p>Properties Sold</p></div>
            <div><div className="text-4xl font-bold mb-2">200+</div><p>Happy Clients</p></div>
            <div><div className="text-4xl font-bold mb-2">15+</div><p>Years Experience</p></div>
            <div><div className="text-4xl font-bold mb-2">20+</div><p>Prime Locations</p></div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Why Choose ADRON HOMES</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-12 rounded-full"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"><Award className="w-8 h-8 text-orange-600" /></div>
              <h3 className="text-xl font-semibold mb-2">Award Winning</h3>
              <p className="text-gray-600">Recognized as best real estate company in Nigeria</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"><Clock className="w-8 h-8 text-orange-600" /></div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round the clock customer service assistance</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"><Shield className="w-8 h-8 text-orange-600" /></div>
              <h3 className="text-xl font-semibold mb-2">Secure Transactions</h3>
              <p className="text-gray-600">100% secure and transparent property deals</p>
            </div>
          </div>
        </div>
      </div>

      {/* Estate Locations Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">ESTATE LOCATIONS</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-12 rounded-full"></div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
            {locations.map((location) => (
              <div key={location} className="bg-gray-100 rounded-xl p-3 font-semibold text-gray-700 cursor-pointer hover:bg-orange-100 hover:text-orange-600 hover:shadow-md transition-all duration-300">
                {location}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Properties Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Featured Properties</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-12 rounded-full"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="h-56 overflow-hidden">
                  <img src={property.image} alt={property.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{property.title}</h3>
                  <p className="text-gray-500 mb-2 flex items-center gap-1"><MapPin className="w-4 h-4" /> {property.location}</p>
                  <p className="text-2xl font-bold text-orange-600 mb-4">{property.price}</p>
                  <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 transform">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section with Real Human Images */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">What Our Clients Say</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-12 rounded-full"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="relative">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-orange-200">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-orange-500 rounded-full p-1">
                    <Star className="w-4 h-4 text-white fill-white" />
                  </div>
                </div>
                <div className="flex justify-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
                <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                <p className="text-sm text-orange-500">{testimonial.role}</p>
                <p className="text-xs text-gray-400">{testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* International Headquarters */}
      <div className="py-16 bg-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">INTERNATIONAL HEADQUARTERS</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mb-6 rounded-full"></div>
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <p className="text-lg font-semibold text-gray-800">TRINITY TOWERS,</p>
              <p className="text-gray-600">47A, B&C Adeyemo Akapo Street</p>
              <p className="text-gray-600">Omole Phase 1, Ojodu, Lagos, Nigeria</p>
              <div className="flex justify-center gap-4 mt-4">
                <Phone className="w-5 h-5 text-orange-500" />
                <span>+234 123 456 7890</span>
                <Mail className="w-5 h-5 text-orange-500 ml-4" />
                <span>info@adronhomes.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
