import React, { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message || "Subscribed successfully!");
        setEmail("");
      } else {
        setError(data.message || "Something went wrong.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-r from-yellow-50 via-white to-blue-50 relative overflow-hidden flex items-center justify-center min-h-[40vh] sm:min-h-[50vh]">
      {/* Decorative background shapes */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-yellow-100 rounded-full opacity-40 z-0" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-blue-100 rounded-full opacity-40 z-0" />
      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center">
        {/* Envelope icon floating above card */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-yellow-100 p-5 rounded-full shadow-lg flex items-center justify-center">
            <svg className="w-12 h-12 text-yellow-400" fill="none" viewBox="0 0 24 24"><rect width="24" height="24" rx="12" fill="#FDE68A"/><path d="M6 8l6 5 6-5" stroke="#F59E42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><rect x="6" y="8" width="12" height="8" rx="2" fill="#FDE68A"/></svg>
          </div>
        </div>
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl px-4 sm:px-8 py-8 sm:py-12 pt-16 w-full flex flex-col items-center relative">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 sm:mb-4 leading-snug">Subscribe to get information,<br className="hidden md:block" /> latest news and other interesting offers about Cobham</h2>
          <p className="text-gray-500 mb-6 sm:mb-8 text-sm sm:text-base md:text-lg">Join our newsletter and never miss an update!</p>
          <form className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-2" onSubmit={handleSubmit}>
            <div className="relative w-full sm:w-auto flex-1">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-base sm:text-lg shadow-sm pr-24 sm:pr-32"
                required
                disabled={loading}
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-4 sm:px-8 py-3 rounded-full shadow transition text-base sm:text-lg hidden sm:block"
                disabled={loading}
              >
                {loading ? "Subscribing..." : "Subscribe"}
              </button>
            </div>
            {/* Show button below input on mobile */}
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-4 sm:px-8 py-3 rounded-full shadow transition text-base sm:text-lg w-full sm:hidden"
              disabled={loading}
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
          {message && <div className="mt-4 text-green-600 font-semibold text-sm sm:text-base">{message}</div>}
          {error && <div className="mt-4 text-red-500 font-semibold text-sm sm:text-base">{error}</div>}
        </div>
      </div>
    </section>
  );
};

export default Newsletter; 