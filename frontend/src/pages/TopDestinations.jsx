import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const TopDestinations = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get("/api/destinations");
        setDestinations(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        setError("Failed to fetch destinations");
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <section id="destination" className="py-20 bg-blue-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 text-center" data-aos="fade-up">Top Destinations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {destinations.map((dest, idx) => (
            <div
              key={dest._id}
              className="bg-white rounded-3xl shadow-lg w-full max-w-xs mx-auto overflow-hidden group hover:shadow-2xl transition border-t-4 border-transparent hover:border-yellow-400 cursor-pointer"
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              onClick={() => navigate(`/destination/${dest._id}`)}
            >
              <img src={Array.isArray(dest.images) && dest.images.length > 0 ? dest.images[0] : dest.image} alt={dest.city || dest.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{dest.city || dest.name}</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-yellow-500 font-bold text-lg">{dest.price}</span>
                  <span className="text-gray-400 text-sm flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 8V6a1 1 0 10-2 0v5a1 1 0 00.293.707l3 3a1 1 0 101.414-1.414l-2.707-2.707z" /></svg>
                    {dest.duration}
                  </span>
                </div>
                <p className="text-gray-700 mb-4">{dest.desc || dest.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopDestinations; 