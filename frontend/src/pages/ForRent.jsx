import ImageCarousel from '../components/ImageCarousel';

function ForRent() {
  const properties = [
    {
      id: 1,
      title: "Luxury Downtown Apartment",
      location: "New York, NY",
      price: { studio: 2500, oneBed: 3200, twoBed: 4200 },
      images: ["/images/forSale1.png", "/images/forSale2.png", "/images/forSale3.png"],
      phone: "(551) 213-2901",
      amenities: ["City view", "Gym access", "Rooftop lounge", "Concierge service"]
    },
    {
      id: 2,
      title: "Modern Beachfront Condo",
      location: "Miami, FL",
      price: { studio: 1800, oneBed: 2400, twoBed: 3200 },
      images: ["/images/forSale1.png", "/images/forSale2.png", "/images/forSale3.png"],
      phone: "(551) 213-2902",
      amenities: ["Beach access", "Pool", "Smart home", "Parking included"]
    },
    {
      id: 3,
      title: "Cozy Suburban Home",
      location: "Austin, TX",
      price: { studio: 1200, oneBed: 1600, twoBed: 2200 },
      images: ["/images/forSale1.png", "/images/forSale2.png", "/images/forSale3.png"],
      phone: "(551) 213-2903",
      amenities: ["Backyard", "Garage", "Fireplace", "Pet friendly"]
    },
    {
      id: 4,
      title: "City Center Luxury Apt",
      location: "Chicago, IL",
      price: { studio: 2200, oneBed: 2800, twoBed: 3800 },
      images: ["/images/forSale3.png", "/images/forSale3.png", "/images/forSale3.png"],
      phone: "(551) 213-2904",
      amenities: ["Fitness center", "Business lounge", "24/7 security", "Doorman"]
    },
    {
      id: 5,
      title: "Waterfront Apartment",
      location: "Seattle, WA",
      price: { studio: 2000, oneBed: 2600, twoBed: 3500 },
      images: ["/images/forSale3.png", "/images/forSale3.png", "/images/forSale3.png"],
      phone: "(551) 213-2905",
      amenities: ["Water view", "Bike storage", "Rooftop deck", "Package service"]
    }
  ];

  return (
    <div className="pt-16 bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Properties for Rent</h1>
        <div className="max-w-4xl mx-auto space-y-8">
          {properties.map((property) => (
            <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <ImageCarousel images={property.images} altText={property.title} />
              
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-1">{property.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{property.location}</p>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-xs text-gray-500">STUDIO</p>
                    <p className="text-xl font-bold text-yellow-600">${property.price.studio.toLocaleString()}+</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-xs text-gray-500">1 BED</p>
                    <p className="text-xl font-bold text-yellow-600">${property.price.oneBed.toLocaleString()}+</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-xs text-gray-500">2 BEDS</p>
                    <p className="text-xl font-bold text-yellow-600">${property.price.twoBed.toLocaleString()}+</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2">Amenities include:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                    {property.amenities.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <button className="flex-1 bg-yellow-600 text-white py-3 rounded-lg hover:bg-yellow-700 transition font-medium">
                    Email Agent
                  </button>
                  <button className="flex-1 border-2 border-yellow-600 text-yellow-600 py-3 rounded-lg hover:bg-yellow-600 hover:text-white transition font-medium">
                    {property.phone}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ForRent;
