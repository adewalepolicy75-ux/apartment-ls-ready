import ImageCarousel from "../components/ImageCarousel";

function ForSale() {
  const properties = [
    {
      id: 1,
      title: "Luxury Penthouse Suite",
      location: "Manhattan, NY",
      price: { studio: 850000, oneBed: 950000, twoBed: 1200000 },
      images: [
        "/images/apartment1.jpeg",
        "/images/apartment2.jpeg",
        "/images/apartment3.jpeg",
      ],
      phone: "(551) 213-2901",
      amenities: [
        "Ocean view",
        "Private elevator",
        "Rooftop pool",
        "Concierge service",
      ],
    },
    {
      id: 2,
      title: "Modern Beachfront Villa",
      location: "Miami, FL",
      price: { studio: 650000, oneBed: 750000, twoBed: 980000 },
      images: [
        "/images/apartment1.jpeg",
        "/images/apartment2.jpeg",
        "/images/apartment3.jpeg",
      ],
      phone: "(551) 213-2902",
      amenities: [
        "Beach access",
        "Infinity pool",
        "Home theater",
        "Smart home",
      ],
    },
    {
      id: 3,
      title: "Downtown Luxury Condo",
      location: "Chicago, IL",
      price: { studio: 450000, oneBed: 550000, twoBed: 720000 },
      images: [
        "/images/homeBackground.jpeg",
        "/images/homeBackground2.jpeg",
        "/images/homeBackground3.jpeg",
      ],
      phone: "(551) 213-2903",
      amenities: [
        "City view",
        "Fitness center",
        "Business lounge",
        "24/7 security",
      ],
    },
    {
      id: 4,
      title: "Suburban Family Home",
      location: "Austin, TX",
      price: { studio: 380000, oneBed: 480000, twoBed: 620000 },
      images: [
        "/images/LagRoomView1.jpg",
        "/images/LagRoomView2.jpg",
        "/images/LagRoomView3.jpg",
      ],
      phone: "(551) 213-2904",
      amenities: ["Backyard", "Garage", "Fireplace", "School district"],
    },
    {
      id: 5,
      title: "Waterfront Estate",
      location: "Seattle, WA",
      price: { studio: 1250000, oneBed: 1500000, twoBed: 2000000 },
      images: [
        "/images/forSale1.png",
        "/images/forSale2.png",
        "/images/forSale3.png",
      ],
      phone: "(551) 213-2905",
      amenities: ["Private dock", "Boat slip", "Guest house", "Wine cellar"],
    },
  ];

  return (
    <div className="pt-20 bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Properties for Sale</h1>
        <div className="max-w-4xl mx-auto space-y-8">
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <ImageCarousel
                images={property.images}
                altText={property.title}
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-1">
                  {property.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4">
                  {property.location}
                </p>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-xs text-gray-500">STUDIO</p>
                    <p className="text-xl font-bold text-yellow-600">
                      ${property.price.studio.toLocaleString()}+
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-xs text-gray-500">1 BED</p>
                    <p className="text-xl font-bold text-yellow-600">
                      ${property.price.oneBed.toLocaleString()}+
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-xs text-gray-500">2 BEDS</p>
                    <p className="text-xl font-bold text-yellow-600">
                      ${property.price.twoBed.toLocaleString()}+
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Amenities include:
                  </h4>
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

export default ForSale;
