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
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    setUserId(storedUserId);
  }, []);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchDonations = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/donations/get-user-by-id`
        );
        setDonations(response.data);
      } catch (err) {
        setError("Failed to load donations");
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, [userId]);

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
            { requesterId }
          );

          Swal.fire({
            title: "Requested!",
            text: "Your food request has been sent and saved.",
            icon: "success",
            confirmButtonColor: "#10b981",
          });
        } catch (err) {
          Swal.fire({
            title: "Oops!",
            text: "Failed to save your request.",
            icon: "error",
          });
        }
      }
    });
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="p-4 bg-white rounded-lg shadow-lg sm:p-6">
      <h2 className="mb-4 text-xl font-bold text-gray-900 sm:text-2xl sm:mb-6">
        Available Donations
      </h2>

      <div className="space-y-6">
        {donations.length > 0 ? (
          donations.map((donation) => (
            <div
              key={donation._id}
              className="overflow-hidden transition-shadow border rounded-lg shadow-sm hover:shadow-md"
            >
              <div className="flex flex-col sm:flex-row">
                {donation.photo && (
                  <div className="flex-shrink-0 w-full sm:w-32 h-44 sm:h-32">
                    <img
                      src={donation.photo}
                      alt={donation.foodName}
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}

                <div className="flex-1 p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-start">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {donation.foodName}
                    </h3>

                    <span
                      className={`w-fit px-2 py-1 rounded-full text-xs font-medium ${
                        donation.foodType === "Cooked"
                          ? "bg-orange-100 text-orange-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {donation.foodType}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-gray-600">
                    Quantity: {donation.quantity}
                  </p>

                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>
                      Expires: {new Date(donation.expiryDate).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{donation.location}</span>
                  </div>

                  <div className="mt-1 text-sm text-gray-600">
                    <strong>Contact:</strong> {donation.contact}
                  </div>

                  <button
                    onClick={() => handleRequestFood(donation._id, donation.foodName)}
                    className="inline-flex items-center justify-center w-full px-3 py-2 mt-4 text-xs font-medium text-white border border-transparent rounded-md shadow-sm sm:w-auto sm:text-sm bg-emerald-600 hover:bg-emerald-700"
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
