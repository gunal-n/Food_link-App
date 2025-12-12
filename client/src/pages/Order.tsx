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
    return <div className="max-w-7xl mx-auto px-4 py-8">Loading orders...</div>;
  }

  if (error) {
    return <div className="max-w-7xl mx-auto px-4 py-8 text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Requests</h2>
      {orders.length === 0 ? (
        <div className="text-center text-gray-600">
          No donations found. Start by donating food.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map((donation) => (
            <div key={donation._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{donation.foodName}</h3>
                  <p className="text-gray-600">Quantity: {donation.quantity}</p>
                  <p className="text-gray-600 capitalize">Type: {donation.foodType}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-5 w-5 mr-2" />
                    <span>Expires: {new Date(donation.expiryDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-5 w-5 mr-2" />
                    <span>{donation.location}</span>
                  </div>
                </div>

                {donation.requests && donation.requests.length > 0 && (
                  <div className="space-y-2 bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium">Requests:</h4>
                    {donation.requests.map((req) => (
                      <div key={req._id} className="mb-3 border-b pb-2">
                        <div className="flex items-center text-gray-600">
                          <User className="h-5 w-5 mr-2" />
                          <span>{req.requesterId?.name || 'Unknown User'}</span>
                        </div>
                        {req.requesterId?.contact && (
  <div className="flex items-center text-gray-600">
    <Phone className="h-5 w-5 mr-2" />
    <span>{req.requesterId.contact}</span>
  </div>
)}

                        <div className="flex items-center text-gray-600">
                          <Clock className="h-5 w-5 mr-2" />
                          <span>Requested on: {new Date(req.requestedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {donation.notes && (
                <p className="text-gray-600 mb-4">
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

