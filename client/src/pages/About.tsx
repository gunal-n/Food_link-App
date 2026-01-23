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
      quote: "Every donation reminds me how small actions can make big differences in people's lives.",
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
      <div className="relative text-white bg-gradient-to-r from-red-600 to-red-400 py-14 sm:py-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-3xl font-bold sm:text-4xl md:text-5xl sm:mb-6">
              About FoodLink
            </h1>
            <p className="max-w-3xl mx-auto text-base sm:text-xl md:text-2xl">
              Bridging the gap between food surplus and scarcity, one meal at a time.
            </p>
          </div>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="py-12 bg-white sm:py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-8 text-center sm:mb-12">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Our Impact</h2>
            <p className="mt-3 text-sm text-gray-600 sm:mt-4 sm:text-lg">
              Together, we're making a difference
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 sm:gap-8">
            {impactStats.map((stat, index) => (
              <div
                key={index}
                className="p-4 text-center transition-transform duration-300 transform rounded-lg sm:p-6 bg-red-50 hover:scale-105"
              >
                <div className="text-2xl font-bold text-red-600 sm:text-3xl">{stat.number}</div>
                <div className="mt-2 text-sm text-gray-600 sm:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-12 sm:py-16 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="overflow-hidden bg-white shadow-xl rounded-2xl">
            <div className="md:flex">
              <div className="p-6 md:w-1/2 sm:p-8 md:p-12">
                <h2 className="mb-5 text-2xl font-bold text-gray-900 sm:text-3xl sm:mb-6">
                  Our Mission
                </h2>
                <div className="space-y-4 text-sm text-gray-600 sm:text-base">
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
                  className="h-full w-full object-cover bg-[#e8f7f7] p-4 sm:p-8"
                  alt="mission"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-12 bg-white sm:py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-center text-gray-900 sm:text-3xl sm:mb-12">
            Community Voices
          </h2>

          <div className="relative">
            <div className="flex items-center justify-between gap-2 sm:gap-4">
              <button
                onClick={prevSlide}
                className="p-2 text-red-600 transition-colors bg-red-100 rounded-full hover:bg-red-200"
              >
                <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <div className="flex-1 mx-2 sm:mx-4">
                <div className="p-5 text-center bg-red-50 rounded-xl sm:p-8">
                  <img
                    src={testimonials[currentSlide].image}
                    alt={testimonials[currentSlide].name}
                    className="object-cover w-20 h-20 mx-auto mb-4 rounded-full sm:w-24 sm:h-24"
                  />
                  <p className="mb-4 text-sm italic text-gray-700 sm:text-lg">
                    "{testimonials[currentSlide].quote}"
                  </p>
                  <p className="font-semibold text-gray-900">{testimonials[currentSlide].name}</p>
                  <p className="text-gray-600">{testimonials[currentSlide].role}</p>
                </div>
              </div>

              <button
                onClick={nextSlide}
                className="p-2 text-red-600 transition-colors bg-red-100 rounded-full hover:bg-red-200"
              >
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Join Us */}
      <div className="py-12 sm:py-16 bg-gray-50">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <div className="inline-flex items-center justify-center mb-5 sm:mb-6">
            <Heart className="text-red-500 w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <h2 className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl sm:mb-4">
            Join Our Mission
          </h2>
          <p className="max-w-2xl mx-auto mb-6 text-base text-gray-600 sm:text-xl sm:mb-8">
            "Feeding someone in need is not charity — it's humanity."
          </p>
          <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
            <Users className="w-6 h-6 text-red-500" />
            <span className="text-sm text-gray-700 sm:text-base">
              Join {impactStats[1].number} donors making a difference
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
