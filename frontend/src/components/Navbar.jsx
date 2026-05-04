import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          <span className="text-yellow-600">Apartment</span>
          <span className="text-gray-800">Finder</span>
        </Link>
        <div className="space-x-6">
          <Link 
            to="/" 
            className={`transition ${
              isActive('/') 
                ? 'text-yellow-600 font-semibold border-b-2 border-yellow-600 pb-1' 
                : 'text-gray-700 hover:text-yellow-600'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/for-rent" 
            className={`transition ${
              isActive('/for-rent') 
                ? 'text-yellow-600 font-semibold border-b-2 border-yellow-600 pb-1' 
                : 'text-gray-700 hover:text-yellow-600'
            }`}
          >
            For Rent
          </Link>
          <Link 
            to="/for-sale" 
            className={`transition ${
              isActive('/for-sale') 
                ? 'text-yellow-600 font-semibold border-b-2 border-yellow-600 pb-1' 
                : 'text-gray-700 hover:text-yellow-600'
            }`}
          >
            For Sale
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
