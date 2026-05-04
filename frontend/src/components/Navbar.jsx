import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-wrap justify-between items-center">
          <Link to="/" className="text-2xl font-bold">
            <span className="text-orange-600">YOUR LOGO</span>
            <span className="text-gray-800"> REAL ESTATE</span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link to="/" className={`transition ${isActive('/') ? 'text-orange-600 font-semibold' : 'text-gray-600 hover:text-orange-600'}`}>
              HOME
            </Link>
            <Link to="/for-rent" className={`transition ${isActive('/for-rent') ? 'text-orange-600 font-semibold' : 'text-gray-600 hover:text-orange-600'}`}>
              RENT
            </Link>
            <Link to="/for-sale" className={`transition ${isActive('/for-sale') ? 'text-orange-600 font-semibold' : 'text-gray-600 hover:text-orange-600'}`}>
              BUY
            </Link>
            <Link to="/about" className={`transition ${isActive('/about') ? 'text-orange-600 font-semibold' : 'text-gray-600 hover:text-orange-600'}`}>
              ABOUT US
            </Link>
            <Link to="/contact" className={`transition ${isActive('/contact') ? 'text-orange-600 font-semibold' : 'text-gray-600 hover:text-orange-600'}`}>
              CONTACT
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
