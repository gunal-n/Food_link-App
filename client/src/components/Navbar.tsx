import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const isLoggedIn = !!localStorage.getItem('userId');

  const handleSignOut = () => {
    localStorage.removeItem('userId');
    signOut();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/home" className="flex items-center">
              <Heart className="text-red-500 h-7 w-7 sm:h-8 sm:w-8" />
              <span className="ml-2 text-lg font-bold text-gray-800 sm:text-xl">
                FoodLink
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="items-center hidden space-x-4 md:flex">
            {isLoggedIn ? (
              <>
                <Link to="/donate" className="px-3 py-2 text-gray-700 hover:text-red-500">
                  Donate
                </Link>
                <Link to="/user-donations" className="px-3 py-2 text-gray-700 hover:text-red-500">
                  FindFood
                </Link>
                <Link to="/find-food" className="px-3 py-2 text-gray-700 hover:text-red-500">
                  YourDonations
                </Link>
                <Link to="/orders" className="px-3 py-2 text-gray-700 hover:text-red-500">
                  Requests
                </Link>
                <Link to="/dashboard" className="px-3 py-2 text-gray-700 hover:text-red-500">
                  Dashboard
                </Link>
                <Link to="/about" className="px-3 py-2 text-gray-700 hover:text-red-500">
                  About
                </Link>

                <button
                  onClick={handleSignOut}
                  className="px-4 py-2 text-white bg-red-500 rounded-md hover:bg-red-600"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-white bg-red-500 rounded-md hover:bg-red-600"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-gray-800 bg-gray-200 rounded-md hover:bg-gray-300"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700 rounded-md hover:text-red-500"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="bg-white border-t shadow-sm md:hidden">
          <div className="px-4 pt-3 pb-4 space-y-2">
            {isLoggedIn ? (
              <>
                <Link
                  to="/donate"
                  className="block px-3 py-2 text-gray-700 rounded-md hover:text-red-500 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Donate
                </Link>

                <Link
                  to="/user-donations"
                  className="block px-3 py-2 text-gray-700 rounded-md hover:text-red-500 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Find Food
                </Link>

                <Link
                  to="/find-food"
                  className="block px-3 py-2 text-gray-700 rounded-md hover:text-red-500 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Your Donations
                </Link>

                <Link
                  to="/orders"
                  className="block px-3 py-2 text-gray-700 rounded-md hover:text-red-500 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Requests
                </Link>

                <Link
                  to="/dashboard"
                  className="block px-3 py-2 text-gray-700 rounded-md hover:text-red-500 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>

                <Link
                  to="/about"
                  className="block px-3 py-2 text-gray-700 rounded-md hover:text-red-500 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>

                <button
                  onClick={() => {
                    handleSignOut();
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 text-white bg-red-500 rounded-md hover:bg-red-600"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-3 py-2 text-gray-700 rounded-md hover:text-red-500 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2 text-gray-700 rounded-md hover:text-red-500 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
