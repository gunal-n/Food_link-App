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
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="max-w-2xl w-full bg-white/90 p-8 rounded-xl shadow-md backdrop-blur-sm">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Donate Food</h2>
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Food Name</label>
            <input
              type="text"
              name="foodName"
              value={formData.foodName}
              onChange={handleChange}
              placeholder="e.g., Rice, Bread, Fruits"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Quantity</label>
            <input
              type="text"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="e.g., 10 packs, 5 kg"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-700 font-medium">Is the food cooked or uncooked?</label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2">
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
              <label className="flex items-center gap-2">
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

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Expiry Date</label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Contact Number</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="10-digit number"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Additional Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="e.g., keep refrigerated, contains nuts..."
              className="w-full border border-gray-300 rounded-md px-4 py-2 resize-y min-h-[80px] focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-500 text-white py-2 rounded-md font-semibold hover:bg-red-600 transition duration-200"
          >
            Submit Donation
          </button>

          {showSuccess && (
            <p className="text-green-600 text-center mt-4">Donation submitted successfully!</p>
          )}
          {errorMessage && (
            <p className="text-red-600 text-center mt-4">{errorMessage}</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default DonateFood;
