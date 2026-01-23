import React from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '/src/images/image5.jpg';

const AuthLandingPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen px-4 bg-center bg-no-repeat bg-cover"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <h1
        className="mb-4 font-serif text-5xl text-center text-white sm:text-7xl md:text-8xl lg:text-9xl sm:mb-6 md:mb-8"
        style={{
          WebkitTextStroke: '1px white',
        }}
      >
        FOODLINK
      </h1>

      <h2 className="mb-6 font-serif text-lg text-center text-white sm:text-xl md:text-2xl sm:mb-8">
        HELP THE NEEDY
      </h2>

      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <button
          onClick={() => navigate('/login')}
          className="w-full px-8 py-3 text-white bg-red-800 rounded sm:px-10 sm:py-5 hover:bg-blue-600 sm:w-auto"
        >
          Sign In
        </button>

        <button
          onClick={() => navigate('/register')}
          className="w-full px-8 py-3 text-white bg-red-800 rounded sm:px-10 sm:py-5 hover:bg-blue-600 sm:w-auto"
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default AuthLandingPage;
