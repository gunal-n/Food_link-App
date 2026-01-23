import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import backgroundImage from '/src/images/image9.jpg'; // Adjust path as needed

interface FormData {
  foodName: string;
  quantity: string;
  foodType: string;
  expiryDate: string;
  location: string;
  contact: string;
  notes: string;
}

const DonateFood: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    foodName: '',
    quantity: '',
    foodType: '',
    expiryDate: '',
    location: '',
    contact: '',
    notes: ''
  });

  const [userId, setUserId] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    if (storedUserId) {
      setUserId(storedUserId);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userId) {
      setErrorMessage('User not authenticated');
      return;
    }

    const today = new Date();
    const enteredDate = new Date(formData.expiryDate);
    const contactRegex = /^[0-9]{10}$/;

    if (enteredDate < new Date(today.setHours(0, 0, 0, 0))) {
      setErrorMessage('Expiry date cannot be in the past.');
      return;
    }

    if (!contactRegex.test(formData.contact)) {
      setErrorMessage('Contact number must be exactly 10 digits.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/donations', {
        userId,
        ...formData
      });

      if (response.status === 200 || response.status === 201) {
        setShowSuccess(true);
        setErrorMessage('');

        Swal.fire({
          icon: 'success',
          title: 'Thank you!',
          text: 'Your food donation was submitted successfully.',
          position: 'top',
          confirmButtonColor: '#3085d6',
          showConfirmButton: false,
          didOpen: () => {
            setTimeout(() => {
              Swal.close();
            }, 10000);
          }
        });

        setFormData({
          foodName: '',
          quantity: '',
          foodType: '',
          expiryDate: '',
          location: '',
          contact: '',
          notes: ''
        });
      }
    } catch (error: any) {
      setErrorMessage(error.response?.data?.error || 'Something went wrong!');
      setShowSuccess(false);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen px-4 py-10 bg-center bg-cover sm:px-6 lg:px-8"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="w-full max-w-2xl p-5 shadow-md bg-white/90 sm:p-8 rounded-xl backdrop-blur-sm">
        <h2 className="mb-6 text-2xl font-bold text-center text-gray-800 sm:text-3xl sm:mb-8">
          Donate Food
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Food Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 sm:text-base">
              Food Name
            </label>
            <input
              type="text"
              name="foodName"
              value={formData.foodName}
              onChange={handleChange}
              placeholder="e.g., Rice, Bread, Fruits"
              required
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md sm:py-3 sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Quantity */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 sm:text-base">
              Quantity
            </label>
            <input
              type="text"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="e.g., 10 packs, 5 kg"
              required
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md sm:py-3 sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Food Type */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 sm:text-base">
              Is the food cooked or uncooked?
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
              <label className="flex items-center gap-2 text-sm sm:text-base">
                <input
                  type="radio"
                  name="foodType"
                  value="Cooked"
                  checked={formData.foodType === 'Cooked'}
                  onChange={handleChange}
                  className="text-red-500"
                />
                Cooked
              </label>

              <label className="flex items-center gap-2 text-sm sm:text-base">
                <input
                  type="radio"
                  name="foodType"
                  value="Uncooked"
                  checked={formData.foodType === 'Uncooked'}
                  onChange={handleChange}
                />
                Uncooked
              </label>
            </div>
          </div>

          {/* Expiry Date */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 sm:text-base">
              Expiry Date
            </label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md sm:py-3 sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 sm:text-base">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md sm:py-3 sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Contact */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 sm:text-base">
              Contact Number
            </label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="10-digit number"
              required
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md sm:py-3 sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 sm:text-base">
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="e.g., keep refrigerated, contains nuts..."
              className="w-full border border-gray-300 rounded-md px-4 py-2 sm:py-3 text-sm sm:text-base resize-y min-h-[90px] focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2 text-sm font-semibold text-white transition duration-200 bg-red-500 rounded-md sm:py-3 hover:bg-red-600 sm:text-base"
          >
            Submit Donation
          </button>

          {showSuccess && (
            <p className="mt-4 text-sm text-center text-green-600 sm:text-base">
              Donation submitted successfully!
            </p>
          )}
          {errorMessage && (
            <p className="mt-4 text-sm text-center text-red-600 sm:text-base">
              {errorMessage}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default DonateFood;
