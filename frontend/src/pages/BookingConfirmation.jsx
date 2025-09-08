import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">No Booking Found</h2>
          <button onClick={() => navigate("/")} className="mt-4 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 px-6 rounded-lg shadow transition">Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Thank You for Your Booking!</h2>
        <p className="mb-6 text-gray-600">We have received your booking and sent a confirmation email to <b>{booking.email}</b>.</p>
        <div className="text-left bg-gray-50 rounded-xl p-4 mb-4">
          <div><b>Name:</b> {booking.name}</div>
          <div><b>Email:</b> {booking.email}</div>
          <div><b>Phone:</b> {booking.phone}</div>
          <div><b>Travelers:</b> {booking.travelers}</div>
          <div><b>Date:</b> {booking.date}</div>
          <div><b>Message:</b> {booking.message || 'N/A'}</div>
        </div>
        <button onClick={() => navigate("/")} className="mt-2 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 px-6 rounded-lg shadow transition">Back to Home</button>
      </div>
    </div>
  );
};

export default BookingConfirmation; 