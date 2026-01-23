import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import backgroundImage from '/src/images/image10.jpg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      localStorage.setItem('userId', response.data.user.id);
      window.dispatchEvent(new Event("storage"));
      navigate('/home');
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.msg || 'Login failed. Please check your credentials.';
      setError(errorMessage);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen px-4 py-10 bg-gray-50"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="w-full max-w-md p-6 rounded-md shadow-lg bg-white/80 sm:p-8">
        <h2 className="text-2xl font-extrabold text-center text-gray-900 sm:text-3xl">
          Sign In To Your Account
        </h2>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div
              className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded"
              role="alert"
            >
              <span className="block">{error}</span>
            </div>
          )}

          <div>
            <input
              name="email"
              type="email"
              required
              className="block w-full px-3 py-2 border border-gray-300 rounded-md sm:py-3 focus:outline-none focus:ring-red-500 focus:border-red-500"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <input
              name="password"
              type="password"
              required
              className="block w-full px-3 py-2 border border-gray-300 rounded-md sm:py-3 focus:outline-none focus:ring-red-500 focus:border-red-500"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="flex justify-center w-full px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-md sm:py-3 sm:text-base hover:bg-red-600"
          >
            Sign in
          </button>

          <div className="text-sm text-center">
            <Link
              to="/register"
              className="font-medium text-red-600 hover:text-red-500"
            >
              Don't have an account? Register
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
