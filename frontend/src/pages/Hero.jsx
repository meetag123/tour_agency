import React, { useState } from "react";
import heroImg from "../assets/ladki.png";

const Hero = () => {
  const [showModal, setShowModal] = useState(false);

  const handleFindOutMore = () => {
    const section = document.getElementById("service");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-white to-blue-50 min-h-[70vh] flex flex-col md:flex-row items-center justify-center overflow-hidden px-4 md:px-8 py-10 md:py-20">
      <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-6xl mx-auto gap-10 md:gap-0">
        <div className="max-w-xl z-10 md:pr-8 flex-1 flex flex-col items-center md:items-start text-center md:text-left" data-aos="fade-right">
          <h2 className="text-base sm:text-lg text-yellow-500 font-semibold mb-2 sm:mb-4 tracking-wide">Best Destinations around the world</h2>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight text-gray-900 mb-4 sm:mb-8">
            <span className="relative inline-block">
              <span className="text-yellow-400">Travel, enjoy</span>
            </span>
            <br />
            and live a new <br /> and full life
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-12">
            Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center md:justify-start w-full">
            <button
              className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-3 px-8 rounded-xl shadow-lg text-lg transition"
              onClick={handleFindOutMore}
            >
              Find out more
            </button>
            <button
              className="flex items-center justify-center w-14 h-14 rounded-full bg-white border-2 border-yellow-400 shadow-lg hover:bg-yellow-50 transition group"
              onClick={() => setShowModal(true)}
              aria-label="Play Demo"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-yellow-400 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#FDE68A" /><polygon points="10,8 16,12 10,16" fill="#F59E42" /></svg>
            </button>
            <span className="ml-0 sm:ml-2 text-gray-700 font-medium">Play Demo</span>
          </div>
        </div>
        <div className="relative flex-1 flex justify-center z-10 mt-10 md:mt-0 w-full max-w-xs sm:max-w-md md:max-w-md">
          {/* Decorative background circle */}
          <div className="absolute -right-4 md:-right-10 top-1/2 md:top-1/3 -translate-y-1/2 w-60 sm:w-80 md:w-96 h-60 sm:h-80 md:h-96 bg-yellow-100 rounded-full z-0 blur-2xl opacity-70" />
          <img src={heroImg} alt="Traveling lady with luggage" className="relative drop-shadow-2xl z-10 object-contain w-full max-w-xs sm:max-w-md md:max-w-md" />
        </div>
      </div>
      {/* Modal for Play Demo */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-2xl w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-900 text-2xl font-bold"
              onClick={() => setShowModal(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <div className="aspect-w-16 aspect-h-9 w-full rounded-lg overflow-hidden">
              <iframe
                width="100%"
                height="400"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Demo Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
