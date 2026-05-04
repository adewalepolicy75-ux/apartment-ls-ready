function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section - Golden Theme */}
      <div className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Find Your Dream Apartment</h1>
        <p className="text-xl">Discover the perfect place to call home</p>
      </div>
      
      {/* Featured Properties */}
      <div className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Properties</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
            <div className="h-48 bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center text-white">Luxury Image</div>
            <div className="p-5">
              <h3 className="text-xl font-semibold">Luxury Apartment</h3>
              <p className="text-gray-500">New York, NY</p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">$2,500/month</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
            <div className="h-48 bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center text-white">Modern Condo</div>
            <div className="p-5">
              <h3 className="text-xl font-semibold">Modern Condo</h3>
              <p className="text-gray-500">Miami, FL</p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">$1,800/month</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
            <div className="h-48 bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center text-white">Penthouse</div>
            <div className="p-5">
              <h3 className="text-xl font-semibold">Penthouse</h3>
              <p className="text-gray-500">Los Angeles, CA</p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">$850,000</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
