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
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/home" className="flex items-center">
              <Heart className="h-8 w-8 text-red-500" />
              <span className="ml-2 text-xl font-bold text-gray-800">FoodLink</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <Link to="/donate" className="text-gray-700 hover:text-red-500 px-3 py-2">
                  Donate
                </Link>
                <Link to="/user-donations" className="text-gray-700 hover:text-red-500 px-3 py-2">
                  FindFood
                </Link>
                <Link to="/find-food" className="text-gray-700 hover:text-red-500 px-3 py-2">
                  YourDonations
                </Link>
                <Link to="/orders" className="text-gray-700 hover:text-red-500 px-3 py-2">
                  Requests
                </Link>
                <Link to="/dashboard" className="text-gray-700 hover:text-red-500 px-3 py-2">
                  Dashboard
                </Link>
                <Link to="/about" className="text-gray-700 hover:text-red-500 px-3 py-2">
                  About
                </Link>
                <button
                  onClick={handleSignOut}
                  className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-red-500"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {isLoggedIn ? (
              <>
                <Link
                  to="/donate"
                  className="block text-gray-700 hover:text-red-500 px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Donate
                </Link>
                <Link
                  to="/find-food"
                  className="block text-gray-700 hover:text-red-500 px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Find Food
                </Link>
                <Link
                  to="/about"
                  className="block text-gray-700 hover:text-red-500 px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Your Donations
                </Link>
                <Link
                  to="/dashboard"
                  className="block text-gray-700 hover:text-red-500 px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Requests
                </Link>
                <Link
                  to="/user-donations"
                  className="block text-gray-700 hover:text-red-500 px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleSignOut();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left text-gray-700 hover:text-red-500 px-3 py-2"
                >
                  About
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block text-gray-700 hover:text-red-500 px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="block text-gray-700 hover:text-red-500 px-3 py-2"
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
