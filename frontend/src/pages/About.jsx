import { Building, Users, Award, Clock, Phone, Mail, MapPin } from 'lucide-react';

function About() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div
        className="relative text-white py-16 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/homeBackground3.jpeg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Your trusted partner in finding the perfect home
          </p>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto mb-6"></div>
            <p className="text-gray-600 leading-relaxed">
              Founded in 2020, Apartment Finder has grown to become one of the
              most trusted real estate platforms in the country. We started with
              a simple mission: to make finding and renting apartments easier,
              faster, and more transparent for everyone.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-orange-50 rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Our Mission
              </h3>
              <p className="text-gray-600">
                To connect people with their dream homes by providing a
                seamless, trustworthy, and user-friendly real estate experience.
              </p>
            </div>
            <div className="bg-orange-50 rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Our Vision
              </h3>
              <p className="text-gray-600">
                To become the leading real estate platform that transforms how
                people discover and secure their ideal living spaces.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
              Why Choose Us
            </h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto mb-10"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6">
                <Users className="w-12 h-12 text-orange-600 mx-auto mb-3" />
                <h4 className="font-bold text-lg mb-2">Expert Agents</h4>
                <p className="text-gray-500 text-sm">
                  Professional real estate agents ready to help you
                </p>
              </div>
              <div className="text-center p-6">
                <Building className="w-12 h-12 text-orange-600 mx-auto mb-3" />
                <h4 className="font-bold text-lg mb-2">Wide Selection</h4>
                <p className="text-gray-500 text-sm">
                  Thousands of properties across prime locations
                </p>
              </div>
              <div className="text-center p-6">
                <Clock className="w-12 h-12 text-orange-600 mx-auto mb-3" />
                <h4 className="font-bold text-lg mb-2">Fast & Reliable</h4>
                <p className="text-gray-500 text-sm">
                  Quick response and hassle-free process
                </p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-gray-100 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
              Get In Touch
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center justify-center gap-3">
                <Phone className="w-5 h-5 text-orange-600" />
                <span className="text-gray-600">(551) 213-2900</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Mail className="w-5 h-5 text-orange-600" />
                <span className="text-gray-600">info@apartmentfinder.com</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <MapPin className="w-5 h-5 text-orange-600" />
                <span className="text-gray-600">New York, NY 10001</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
