import React, { useState } from 'react';
import {
  Medal,
  Heart,
  Star,
  Trophy,
  Award,
  Clock,
  Calendar,
  Target,
  Users,
  TrendingUp,
  MapPin
} from 'lucide-react';

const Dashboard = () => {
  const [timeFilter, setTimeFilter] = useState('week');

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
    switch (type) {
      case 'kind-heart':
        return <Heart className="w-6 h-6 text-red-500" />;
      case 'community-hero':
        return <Star className="w-6 h-6 text-yellow-500" />;
      case 'first-mile':
        return <Target className="w-6 h-6 text-blue-500" />;
      case 'consistent-donor':
        return <Award className="w-6 h-6 text-purple-500" />;
      default:
        return <Star className="w-6 h-6 text-gray-500" />;
    }
  };

  const getBadgeTooltip = (type: string) => {
    switch (type) {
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
    <div className="px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8 sm:py-8">
      {/* Welcome Banner */}
      <div className="p-5 mb-6 text-white rounded-lg shadow-lg bg-gradient-to-r from-blue-500 to-purple-600 sm:p-6 sm:mb-8">
        <h1 className="mb-2 text-2xl font-bold sm:text-3xl">Welcome Back!</h1>
        <p className="text-sm sm:text-lg opacity-90">
          You're making a difference in your community.
        </p>
      </div>

      {/* Impact Stats */}
      <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:mb-8">
        <div className="p-5 transition-transform duration-200 transform bg-white rounded-lg shadow-md sm:p-6 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-700 sm:text-lg">Total Donations</h3>
            <Heart className="w-6 h-6 text-red-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900 sm:text-3xl">{userStats.donations}</p>
          <p className="mt-2 text-xs text-gray-500 sm:text-sm">Contributing to a better world</p>
        </div>

        <div className="p-5 transition-transform duration-200 transform bg-white rounded-lg shadow-md sm:p-6 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-700 sm:text-lg">Volunteer Hours</h3>
            <Clock className="w-6 h-6 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900 sm:text-3xl">{userStats.volunteerHours}</p>
          <p className="mt-2 text-xs text-gray-500 sm:text-sm">Hours of community service</p>
        </div>

        <div className="p-5 transition-transform duration-200 transform bg-white rounded-lg shadow-md sm:p-6 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-700 sm:text-lg">Lives Impacted</h3>
            <Users className="w-6 h-6 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900 sm:text-3xl">{userStats.impactedLives}</p>
          <p className="mt-2 text-xs text-gray-500 sm:text-sm">People helped through your efforts</p>
        </div>

        <div className="p-5 transition-transform duration-200 transform bg-white rounded-lg shadow-md sm:p-6 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-700 sm:text-lg">Total Meals</h3>
            <TrendingUp className="w-6 h-6 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900 sm:text-3xl">{userStats.totalMeals}</p>
          <p className="mt-2 text-xs text-gray-500 sm:text-sm">Meals provided to those in need</p>
        </div>
      </div>

      {/* Badges */}
      <div className="p-5 mb-6 bg-white rounded-lg shadow-md sm:p-6 sm:mb-8">
        <h2 className="mb-5 text-xl font-bold sm:text-2xl sm:mb-6">Your Achievements</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 sm:gap-6">
          {userStats.badges.map((badge, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-4 text-center bg-blue-100 border border-gray-300 shadow-sm rounded-xl"
            >
              <BadgeIcon type={badge} />
              <p className="mt-3 text-sm font-semibold text-gray-800 sm:text-base">
                {badge
                  .split('-')
                  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(' ')}
              </p>
              <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                {getBadgeTooltip(badge)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="p-5 mb-6 bg-white rounded-lg shadow-md sm:p-6 sm:mb-8">
        <h2 className="mb-5 text-xl font-bold sm:text-2xl sm:mb-6">Recent Activity</h2>

        <div className="space-y-4">
          {userStats.recentActivity.map((activity, index) => (
            <div
              key={index}
              className="flex flex-col gap-3 p-4 rounded-lg sm:flex-row sm:items-center sm:gap-4 bg-gray-50"
            >
              {activity.type === 'donation' ? (
                <Heart className="w-6 h-6 text-red-500" />
              ) : (
                <Clock className="w-6 h-6 text-blue-500" />
              )}

              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 sm:text-base">
                  {activity.type === 'donation'
                    ? `Donated ${activity.item}`
                    : `Volunteered for ${activity.hours} hours`}
                </p>

                <div className="flex flex-col gap-2 mt-1 text-xs text-gray-500 sm:flex-row sm:items-center sm:gap-4 sm:text-sm">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{activity.date}</span>
                  </div>

                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{activity.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="p-5 bg-white rounded-lg shadow-md sm:p-6">
        <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:justify-between sm:items-center">
          <h2 className="text-xl font-bold sm:text-2xl">Community Leaderboard</h2>

          <div className="flex flex-wrap gap-2">
            {['week', 'month', 'all'].map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm transition-colors duration-200 ${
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
          <table className="w-full min-w-[650px]">
            <thead>
              <tr className="text-sm border-b">
                <th className="px-4 py-2 text-left">Rank</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">City</th>
                <th className="px-4 py-2 text-left">Badges</th>
                <th className="px-4 py-2 text-left">Points</th>
              </tr>
            </thead>

            <tbody>
              {leaderboard.map((user) => (
                <tr key={user.rank} className="text-sm transition-colors duration-200 border-b hover:bg-gray-50">
                  <td className="px-4 py-2">
                    {user.rank === 1 ? (
                      <Trophy className="w-6 h-6 text-yellow-500" />
                    ) : user.rank === 2 ? (
                      <Medal className="w-6 h-6 text-gray-400" />
                    ) : user.rank === 3 ? (
                      <Medal className="w-6 h-6 text-amber-600" />
                    ) : (
                      <div className="flex items-center justify-center w-6 h-6 text-gray-600 bg-gray-100 rounded-full">
                        {user.rank}
                      </div>
                    )}
                  </td>

                  <td className="px-4 py-2 font-medium">{user.name}</td>
                  <td className="px-4 py-2 text-gray-600">{user.city}</td>

                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      {user.badges.map((badge, index) => (
                        <div key={index} className="relative group">
                          <BadgeIcon type={badge} />
                          <div className="absolute px-2 py-1 text-xs text-white transition-opacity duration-200 transform -translate-x-1/2 bg-black rounded opacity-0 group-hover:opacity-100 -top-8 left-1/2 w-max">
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
