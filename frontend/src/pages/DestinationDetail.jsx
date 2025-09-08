import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function getToday() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

const DestinationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [mainImg, setMainImg] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', travelers: 1, date: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState('');
  const [formError, setFormError] = useState('');
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const res = await axios.get('/api/destinations');
        const found = Array.isArray(res.data) ? res.data.find(d => d._id === id) : null;
        setDestination(found);
        console.log('Fetched destination:', found);
        setMainImg(found && (Array.isArray(found.images) && found.images.length > 0 ? found.images[0] : found.image));
      } catch (err) {
        setError('Failed to fetch destination');
      } finally {
        setLoading(false);
      }
    };
    fetchDestination();
  }, [id]);

  const handleFormChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setFormError('');
    setSuccess('');
  };

  const validate = () => {
    if (!form.name || !form.email || !form.phone || !form.date) return 'All fields are required.';
    if (Number(form.travelers) < 1) return 'Number of travelers must be at least 1.';
    if (form.date < getToday()) return 'Travel date cannot be in the past.';
    if (!/^\+?\d{7,15}$/.test(form.phone)) return 'Enter a valid phone number.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return 'Enter a valid email address.';
    return '';
  };

  const handleBooking = async e => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setFormError(err);
      return;
    }
    setLoading(true);
    setFormError('');
    setSuccess('');
    try {
      // Simulate booking API (replace with your real endpoint if needed)
      await new Promise(res => setTimeout(res, 1000));
      setSubmitted(true);
      setSuccess('Booking successful!');
      setForm({ name: '', email: '', phone: '', travelers: 1, date: '', message: '' });
      // Optionally navigate to a confirmation page
      // navigate('/booking-confirmation', { state: { booking: { ...form, destination: destination.city || destination.name } } });
    } catch (err) {
      setFormError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-2xl">Loading...</div>;
  if (error) return <div className="p-12 text-center text-2xl text-red-500">{error}</div>;
  if (!destination) return <div className="p-12 text-center text-2xl">Destination not found.</div>;

  return (
    <section className="min-h-screen bg-blue-50 py-16 px-4 flex flex-col items-center">
      <button onClick={() => navigate(-1)} className="mb-6 text-yellow-500 hover:underline font-semibold">&larr; Back</button>
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full flex flex-col md:flex-row overflow-hidden">
        {/* Image gallery */}
        <div className="md:w-1/2 w-full flex flex-col items-center bg-gray-100 p-4 sm:p-6">
          <img src={mainImg} alt={destination.city || destination.name} className="w-full h-56 sm:h-80 object-cover rounded-2xl mb-4" />
          <div className="flex gap-2 mt-2 flex-wrap justify-center">
            {(Array.isArray(destination.images) && destination.images.length > 0 ? destination.images : destination.image ? [destination.image] : []).map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt="Gallery"
                className={`w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-lg cursor-pointer border-2 ${mainImg === img ? 'border-yellow-400' : 'border-transparent'}`}
                onClick={() => setMainImg(img)}
              />
            ))}
          </div>
        </div>
        {/* Details and booking */}
        <div className="md:w-1/2 w-full p-4 sm:p-8 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{destination.city || destination.name}</h2>
          <div className="flex items-center gap-4 sm:gap-6 mb-4 flex-wrap">
            <span className="text-yellow-500 font-bold text-lg sm:text-xl">{destination.price}</span>
            <span className="text-gray-400 text-base flex items-center gap-1">
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 8V6a1 1 0 10-2 0v5a1 1 0 00.293.707l3 3a1 1 0 101.414-1.414l-2.707-2.707z" /></svg>
              {destination.duration}
            </span>
          </div>
          <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8">{destination.desc || destination.description}</p>
          <div className="border-t pt-4 sm:pt-6 mt-4 sm:mt-6">
            <h4 className="text-lg sm:text-xl font-semibold mb-4">Book this trip</h4>
            {!isLoggedIn ? (
              <div className="flex flex-col items-center gap-4">
                <div className="text-red-500 font-semibold text-lg">You must be logged in to book a trip.</div>
                <button
                  className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-3 px-8 rounded-lg shadow transition text-lg"
                  onClick={() => navigate('/login')}
                >
                  Login to Book
                </button>
              </div>
            ) : submitted && success ? (
              <div className="text-green-600 font-semibold text-lg mb-4">{success}</div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleBooking}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleFormChange}
                  className="px-5 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg shadow-sm"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleFormChange}
                  className="px-5 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg shadow-sm"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleFormChange}
                  className="px-5 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg shadow-sm"
                  required
                />
                <input
                  type="number"
                  name="travelers"
                  min="1"
                  placeholder="Number of Travelers"
                  value={form.travelers}
                  onChange={handleFormChange}
                  className="px-5 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg shadow-sm"
                  required
                />
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleFormChange}
                  className="px-5 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg shadow-sm"
                  min={getToday()}
                  required
                />
                <textarea
                  name="message"
                  placeholder="Message or special requests (optional)"
                  value={form.message}
                  onChange={handleFormChange}
                  className="px-5 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg shadow-sm"
                  rows={3}
                />
                {formError && <div className="text-red-500 font-semibold">{formError}</div>}
                <button
                  type="submit"
                  className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-3 rounded-lg shadow transition text-lg mt-2"
                  disabled={!!validate() || loading}
                >
                  {loading ? 'Booking...' : 'Book Now'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationDetail; 