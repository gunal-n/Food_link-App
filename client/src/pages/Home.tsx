import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <div className="relative z-10 pb-8 bg-gray-50 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="px-4 mx-auto mt-10 max-w-7xl sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-6xl">
                  <span className="block">Share Love Through</span>
                  <span className="block text-red-500">Food Donation</span>
                </h1>

                <p className="mt-3 text-sm text-gray-500 sm:text-base md:text-xl sm:mt-5 sm:max-w-xl sm:mx-auto lg:mx-0">
                  Connect with your community by sharing surplus food with those
                  in need. Join FoodLink today and make a difference in
                  someone's life.
                </p>

                <div className="flex flex-col gap-3 mt-5 sm:mt-8 sm:flex-row sm:justify-center lg:justify-start sm:gap-4">
                  <div className="rounded-md shadow">
                    <Link
                      to="/donate"
                      className="flex items-center justify-center w-full px-6 py-3 text-sm font-medium text-white bg-red-500 border border-transparent rounded-md sm:px-8 sm:text-base hover:bg-red-600 md:py-4 md:text-lg md:px-10"
                    >
                      Donate Food
                    </Link>
                  </div>

                  <div className="rounded-md shadow">
                    <Link
                      to="/user-donations"
                      className="flex items-center justify-center w-full px-6 py-3 text-sm font-medium text-red-600 bg-white border border-transparent rounded-md sm:px-8 sm:text-base hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                    >
                      Find Food
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>

        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            className="object-cover w-full h-56 sm:h-72 md:h-96 lg:w-full lg:h-full"
            src="https://images.unsplash.com/photo-1594835494259-43c6e66ad369?q=80&w=1772&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Food donation"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="py-10 bg-white sm:py-12">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-sm font-semibold tracking-wide text-red-500 uppercase sm:text-base">
              How It Works
            </h2>
            <p className="mt-2 text-2xl font-extrabold leading-8 tracking-tight text-gray-900 sm:text-3xl sm:text-4xl">
              Making food donation simple
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-8 sm:space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 text-white bg-red-500 rounded-md">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="mt-4 sm:mt-5">
                  <h3 className="text-lg font-medium leading-6 text-gray-900">
                    Register
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 sm:text-base">
                    Create an account to start donating or receiving food
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 text-white bg-red-500 rounded-md">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="mt-4 sm:mt-5">
                  <h3 className="text-lg font-medium leading-6 text-gray-900">
                    Share
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 sm:text-base">
                    List your surplus food or find available donations nearby
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 text-white bg-red-500 rounded-md">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="mt-4 sm:mt-5">
                  <h3 className="text-lg font-medium leading-6 text-gray-900">
                    Connect
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 sm:text-base">
                    Arrange pickup and help reduce food waste in your community
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
