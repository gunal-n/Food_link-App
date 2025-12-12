import React from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '/src/images/image5.jpg' // adjust if in different folder

const AuthLandingPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <h1
  className="text-9xl font-serif text-white mb-8"
  style={{
   WebkitTextStroke: '1px white',
  }}
>
  FOODLINK
</h1>
      <h2 className="text-2xl font-serif text-white mb-8">HELP THE NEEDY</h2>
      <div className="space-x-4">
        <button
          onClick={() => navigate('/login')}
          className="px-10 py-5 bg-red-800 text-white rounded hover:bg-blue-600"
        >
          Sign In
        </button>
        <button
          onClick={() => navigate('/register')}
          className="px-10 py-5 bg-red-800 text-white rounded hover:bg-blue-600"
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default AuthLandingPage;