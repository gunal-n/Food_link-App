import React, { useState } from 'react';
import { Medal, Heart, Star, Trophy, Award, Clock, Calendar, Target, Users, TrendingUp, MapPin } from 'lucide-react';

const Dashboard = () => {
  const [timeFilter, setTimeFilter] = useState('week');
  const [selectedMetric, setSelectedMetric] = useState('donations');
  
  // Mock data - replace with actual data from backend
  const userStats = {
    donations: 1,
    volunteerHours: 5,
    points: 210,
    impactedLives: 6,
    totalMeals: 10,
    cityRank: 3,
    badges: ['kind-heart', 'community-hero', 'first-mile', 'consistent-donor'],
    recentActivity: [
      { type: 'donation', item: 'Chicken Biryani', date: '11-05-2025', location: 'Siri Residency,Banjara Hills,Hyderabad' },
      { type: 'volunteer', hours: 5, date: '06-05-2025', location: 'Food Bank' },
    ]
  };

  const leaderboard = [
    { rank: 1, name: 'Priya Nair', points: 450, badges: ['kind-heart', 'community-hero'], city: 'Delhi' },
    { rank: 2, name: 'Sushanth Reddy', points: 380, badges: ['kind-heart', 'first-mile'], city: 'Hyderabad' },
    { rank: 3, name: 'Ajith Kumar', points: 320, badges: ['community-hero', 'consistent-donor'], city: 'Hyderabad' },
    { rank: 4, name: 'Jahnavi Sharma', points: 280, badges: ['kind-heart'], city: 'Punjab' },
    { rank: 5, name: 'Siri Verma', points: 260, badges: ['first-mile', 'consistent-donor'], city: 'Lucknow' }
  ];

  const BadgeIcon = ({ type }: { type: string }) => {
    switch(type) {
      case 'kind-heart':
        return <Heart className="h-6 w-6 text-red-500" />;
      case 'community-hero':
        return <Star className="h-6 w-6 text-yellow-500" />;
      case 'first-mile':
        return <Target className="h-6 w-6 text-blue-500" />;
      case 'consistent-donor':
        return <Award className="h-6 w-6 text-purple-500" />;
      default:
        return <Star className="h-6 w-6 text-gray-500" />;
    }
  };

  const getBadgeTooltip = (type: string) => {
    switch(type) {
      case 'kind-heart':
        return 'Made their first donation';
      case 'community-hero':
        return 'Volunteered 5+ times';
      case 'first-mile':
        return 'First to donate in their area';
      case 'consistent-donor':
        return 'Donated for 3 consecutive months';
      default:
        return '';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 mb-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
        <p className="text-lg opacity-90">You're making a difference in your community.</p>
      </div>

      {/* Impact Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Total Donations</h3>
            <Heart className="h-6 w-6 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{userStats.donations}</p>
          <p className="text-sm text-gray-500 mt-2">Contributing to a better world</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Volunteer Hours</h3>
            <Clock className="h-6 w-6 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{userStats.volunteerHours}</p>
          <p className="text-sm text-gray-500 mt-2">Hours of community service</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Lives Impacted</h3>
            <Users className="h-6 w-6 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{userStats.impactedLives}</p>
          <p className="text-sm text-gray-500 mt-2">People helped through your efforts</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Total Meals</h3>
            <TrendingUp className="h-6 w-6 text-purple-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{userStats.totalMeals}</p>
          <p className="text-sm text-gray-500 mt-2">Meals provided to those in need</p>
        </div>
      </div>

     {/* Badges Section */}
<div className="bg-white rounded-lg shadow-md p-6 mb-8">
  <h2 className="text-2xl font-bold mb-6">Your Achievements</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
    {userStats.badges.map((badge, index) => (
      <div
        key={index}
        className="bg-blue-100 border border-gray-300 rounded-xl p-4 flex flex-col items-center text-center shadow-sm"
      >
        <BadgeIcon type={badge} />
        <p className="text-base font-semibold text-gray-800 mt-3">
          {badge.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
        </p>
        <p className="text-sm text-gray-600 mt-1">{getBadgeTooltip(badge)}</p>
      </div>
    ))}
  </div>
</div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {userStats.recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              {activity.type === 'donation' ? (
                <Heart className="h-6 w-6 text-red-500" />
              ) : (
                <Clock className="h-6 w-6 text-blue-500" />
              )}
              <div className="flex-1">
              <p className="font-medium text-gray-900">
  {activity.type === 'donation' 
    ? `Donated ${activity.item}`
    : `Volunteered for ${activity.hours} hours`}
</p>

                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{activity.date}</span>
                  <MapPin className="h-4 w-4 ml-4 mr-1" />
                  <span>{activity.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Community Leaderboard</h2>
          <div className="flex gap-2">
            {['week', 'month', 'all'].map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                className={`px-4 py-2 rounded-full transition-colors duration-200 ${
                  timeFilter === filter 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="px-4 py-2 text-left">Rank</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">City</th>
                <th className="px-4 py-2 text-left">Badges</th>
                <th className="px-4 py-2 text-left">Points</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((user) => (
                <tr key={user.rank} className="border-b hover:bg-gray-50 transition-colors duration-200">
                  <td className="px-4 py-2">
                    {user.rank === 1 ? (
                      <Trophy className="h-6 w-6 text-yellow-500" />
                    ) : user.rank === 2 ? (
                      <Medal className="h-6 w-6 text-gray-400" />
                    ) : user.rank === 3 ? (
                      <Medal className="h-6 w-6 text-amber-600" />
                    ) : (
                      <div className="h-6 w-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                        {user.rank}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-2 font-medium">{user.name}</td>
                  <td className="px-4 py-2 text-gray-600">{user.city}</td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      {user.badges.map((badge, index) => (
                        <div key={index} className="group relative">
                          <BadgeIcon type={badge} />
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs rounded py-1 px-2 w-max">
                            {getBadgeTooltip(badge)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    <span className="font-semibold text-blue-600">{user.points}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;