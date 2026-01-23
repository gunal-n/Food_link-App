import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import bgImage from '/src/images/image10.jpg';

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
}

const Register: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: '',
  });

  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', formData);
      setMessage(response.data.msg || 'Registered successfully!');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen px-4 py-8 bg-gray-100"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="w-full max-w-md p-6 rounded-lg shadow-md bg-white/90 sm:p-8">
        <h2 className="mb-6 text-2xl font-bold text-center sm:text-3xl">Register</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded outline-none sm:p-3 focus:ring-2 focus:ring-red-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded outline-none sm:p-3 focus:ring-2 focus:ring-red-400"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded outline-none sm:p-3 focus:ring-2 focus:ring-red-400"
          />

          <button
            type="submit"
            className="w-full py-2 text-white transition bg-red-500 rounded sm:py-3 hover:bg-red-600"
          >
            Register
          </button>

          {error && <p className="text-sm text-center text-red-500 sm:text-base">{error}</p>}
          {message && <p className="text-sm text-center text-green-500 sm:text-base">{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default Register;
