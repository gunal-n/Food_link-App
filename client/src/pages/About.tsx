import React, { useState } from 'react';
import { Heart, Users, ArrowRight, ArrowLeft } from 'lucide-react';

const About = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const impactStats = [
    { number: '1000+', label: 'Meals Shared' },
    { number: '500+', label: 'Active Donors' },
    { number: '50+', label: 'Partner NGOs' },
    { number: '20+', label: 'Cities Covered' }
  ];

  const testimonials = [
    {
      name: 'Priya Singh',
      role: 'Restaurant Owner',
      quote: 'FoodLink has transformed how we handle excess food. Instead of waste, we create hope.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Rahul Verma',
      role: 'NGO Partner',
      quote: 'The platform makes food distribution efficient and dignified for everyone involved.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Aisha Khan',
      role: 'Regular Donor',
      quote: 'Every donation reminds me how small actions can make big differences in people\'s lives.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-600 to-red-400 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About FoodLink</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Bridging the gap between food surplus and scarcity, one meal at a time.
            </p>
          </div>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Impact</h2>
            <p className="mt-4 text-lg text-gray-600">Together, we're making a difference</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-lg bg-red-50 transform hover:scale-105 transition-transform duration-300"
              >
                <div className="text-3xl font-bold text-red-600">{stat.number}</div>
                <div className="mt-2 text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2 p-8 md:p-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    At FoodLink, we believe that no one should go hungry while food goes to waste. 
                    Our mission is to create a world where surplus food finds its way to those who need it most.
                  </p>
                  <p>
                    Through our platform, we connect food donors with local communities and organizations, 
                    making food donation simple, efficient, and impactful.
                  </p>
                </div>
              </div>
              <div className="md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1650&q=80"
                  className="h-full w-full object-contain bg-[#e8f7f7] p-8"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Community Voices</h2>
          <div className="relative">
            <div className="flex items-center justify-between">
              <button 
                onClick={prevSlide}
                className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="mx-4 flex-1">
                <div className="bg-red-50 rounded-xl p-8 text-center">
                  <img 
                    src={testimonials[currentSlide].image}
                    alt={testimonials[currentSlide].name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <p className="text-lg text-gray-700 italic mb-4">
                    "{testimonials[currentSlide].quote}"
                  </p>
                  <p className="font-semibold text-gray-900">{testimonials[currentSlide].name}</p>
                  <p className="text-gray-600">{testimonials[currentSlide].role}</p>
                </div>
              </div>
              <button 
                onClick={nextSlide}
                className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
              >
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Join Us Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center mb-6">
            <Heart className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Mission</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            "Feeding someone in need is not charity — it's humanity."
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Users className="w-6 h-6 text-red-500" />
            <span className="text-gray-700">Join {impactStats[1].number} donors making a difference</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;