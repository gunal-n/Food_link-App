import React, { useState, useEffect } from "react";
import axios from "axios";
import { Clock, MapPin } from "lucide-react";
import Swal from "sweetalert2";

interface Donation {
  _id: string;
  foodName: string;
  quantity: string;
  foodType: "Cooked" | "Uncooked";
  expiryDate: string;
  location: string;
  contact: string;
  photo?: string;
}

const UserDonation: React.FC = () => {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [userId, setUserId] = useState<string | null>(null); // Initialize userId as string | null

  // Set userId from localStorage on component mount
  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    setUserId(storedUserId); // Set userId state from localStorage
  }, []);

  // Fetch donations when userId is available
  useEffect(() => {
    if (!userId) {
      setLoading(false); // If no userId, skip fetching donations
      return;
    }

    const fetchDonations = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/donations/get-user-by-id`
        );
        setDonations(response.data); // Assuming your backend sends the plain array
      } catch (err) {
        setError("Failed to load donations");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, [userId]); // Only re-run this effect when userId changes

  const handleRequestFood = async (donationId: string, foodName: string) => {
    const requesterId = localStorage.getItem("userId");

    if (!requesterId) {
      Swal.fire({
        title: "Not Logged In",
        text: "You must be logged in to request food.",
        icon: "warning",
      });
      return;
    }

    Swal.fire({
      title: "Confirm Request",
      text: `Are you sure you want to request "${foodName}"?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#10b981",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, request it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.post(
            `http://localhost:5000/api/donations/${donationId}/request`,
            {
              requesterId,
            }
          );

          Swal.fire({
            title: "Requested!",
            text: "Your food request has been sent and saved.",
            icon: "success",
            confirmButtonColor: "#10b981",
          });
        } catch (err) {
          console.error(err);
          Swal.fire({
            title: "Oops!",
            text: "Failed to save your request.",
            icon: "error",
          });
        }
      }
    });
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div className="text-red-600">{error}</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Available Donations
      </h2>
      <div className="space-y-6">
        {donations.length > 0 ? (
          donations.map((donation) => (
            <div
              key={donation._id}
              className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex">
                {donation.photo && (
                  <div className="w-32 h-32 flex-shrink-0">
                    <img
                      src={donation.photo}
                      alt={donation.foodName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 p-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {donation.foodName}
                    </h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        donation.foodType === "Cooked"
                          ? "bg-orange-100 text-orange-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {donation.foodType}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Quantity: {donation.quantity}
                  </p>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>
                      Expires: {new Date(donation.expiryDate).toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{donation.location}</span>
                  </div>
                  <div className="mt-1 text-sm text-gray-600">
                    <strong>Contact:</strong> {donation.contact}
                  </div>

                  <button
                    onClick={() =>
                      handleRequestFood(donation._id, donation.foodName)
                    }
                    className="mt-4 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                  >
                    Request Food
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No donations available at the moment.</p>
        )}
      </div>
    </div>
  );
};

export default UserDonation;
