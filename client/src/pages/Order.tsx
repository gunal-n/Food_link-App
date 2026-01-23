import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, MapPin, User, Phone } from 'lucide-react';

interface FoodClaim {
  _id: string;
  requestedAt: string;
  requesterId: {
    name: string;
    contact: string;
  };
}

interface Donation {
  _id: string;
  userId: string;
  foodName: string;
  quantity: string;
  foodType: string;
  expiryDate: string;
  location: string;
  contact: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  requests?: FoodClaim[];
}

const Orders = () => {
  const [orders, setOrders] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    setUserId(storedUserId);
  }, []);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/donations/user/${userId}`);
        setOrders(response.data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch your donations.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId]);

  if (loading) {
    return <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">Loading orders...</div>;
  }

  if (error) {
    return (
      <div className="px-4 py-8 mx-auto text-red-600 max-w-7xl sm:px-6 lg:px-8">
        {error}
      </div>
    );
  }

  return (
    <div className="px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8 sm:py-8">
      <h2 className="mb-4 text-xl font-bold sm:text-2xl md:text-3xl sm:mb-6">
        Requests
      </h2>

      {orders.length === 0 ? (
        <div className="text-sm text-center text-gray-600 sm:text-base">
          No donations found. Start by donating food.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:gap-6">
          {orders.map((donation) => (
            <div
              key={donation._id}
              className="p-4 bg-white rounded-lg shadow-md sm:p-6"
            >
              {/* Donation Title */}
              <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:justify-between sm:items-start">
                <div>
                  <h3 className="text-lg font-semibold sm:text-xl">
                    {donation.foodName}
                  </h3>
                  <p className="text-sm text-gray-600 sm:text-base">
                    Quantity: {donation.quantity}
                  </p>
                  <p className="text-sm text-gray-600 capitalize sm:text-base">
                    Type: {donation.foodType}
                  </p>
                </div>
              </div>

              {/* Donation Details */}
              <div className="grid grid-cols-1 gap-4 mb-4 md:grid-cols-2">
                {/* Left Side */}
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600 sm:text-base">
                    <Clock className="w-4 h-4 mr-2 sm:h-5 sm:w-5" />
                    <span>
                      Expires: {new Date(donation.expiryDate).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600 sm:text-base">
                    <MapPin className="w-4 h-4 mr-2 sm:h-5 sm:w-5" />
                    <span>{donation.location}</span>
                  </div>
                </div>

                {/* Requests Section */}
                {donation.requests && donation.requests.length > 0 && (
                  <div className="p-4 space-y-2 rounded-lg bg-gray-50">
                    <h4 className="text-sm font-medium sm:text-base">
                      Requests:
                    </h4>

                    {donation.requests.map((req) => (
                      <div
                        key={req._id}
                        className="pb-2 mb-3 border-b last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-center text-sm text-gray-600 sm:text-base">
                          <User className="w-4 h-4 mr-2 sm:h-5 sm:w-5" />
                          <span>{req.requesterId?.name || 'Unknown User'}</span>
                        </div>

                        {req.requesterId?.contact && (
                          <div className="flex items-center text-sm text-gray-600 sm:text-base">
                            <Phone className="w-4 h-4 mr-2 sm:h-5 sm:w-5" />
                            <span>{req.requesterId.contact}</span>
                          </div>
                        )}

                        <div className="flex items-center text-sm text-gray-600 sm:text-base">
                          <Clock className="w-4 h-4 mr-2 sm:h-5 sm:w-5" />
                          <span>
                            Requested on:{' '}
                            {new Date(req.requestedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Notes */}
              {donation.notes && (
                <p className="mb-2 text-sm text-gray-600 sm:text-base">
                  <span className="font-medium">Notes:</span> {donation.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
