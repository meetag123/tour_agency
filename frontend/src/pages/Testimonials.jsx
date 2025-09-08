import React from "react";

const testimonials = [
  {
    quote:
      "On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.",
    name: "Chris Thomas",
    role: "CEO of Red Button",
  },
  {
    quote:
      "After going through a number of sites, I had to settle for Jadoo because honestly it was a no brainer trying someone else",
    name: "Sarah Connor",
    role: "Globetrotter",
  },
  {
    quote:
      "On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.",
    name: "Mike Taylor",
    role: "Lahore, Pakistan",
  },
];

const Testimonials = () => (
  <section id="testinmonial" className="py-20 bg-blue-50">
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-14">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">What People Say About Us</h2>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-stretch gap-10 md:gap-8">
        {testimonials.map((t, idx) => (
          <div
            key={t.name}
            className="bg-white rounded-2xl shadow-lg p-8 flex-1 flex flex-col items-center hover:shadow-2xl transition group border-t-4 border-transparent hover:border-yellow-400"
            data-aos="zoom-in"
            data-aos-delay={idx * 100}
          >
            <svg className="w-10 h-10 text-yellow-400 mb-4" fill="currentColor" viewBox="0 0 24 24"><path d="M7.17 15A4.17 4.17 0 013 10.83V9A6 6 0 019 3v2a4 4 0 00-4 4v1.83A2.17 2.17 0 007.17 15zM20.83 15A4.17 4.17 0 0023 10.83V9a6 6 0 00-6-6v2a4 4 0 014 4v1.83A2.17 2.17 0 0120.83 15z" /></svg>
            <p className="text-gray-600 italic mb-6 text-center">“{t.quote}”</p>
            <div className="text-center">
              <div className="font-bold text-gray-900">{t.name}</div>
              <div className="text-yellow-500 text-sm font-medium">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials; 