import React from "react";

const services = [
  {
    icon: (
      // Sun/Cloud Weather Icon
      <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="20" fill="#FEF3C7"/><circle cx="36" cy="28" r="10" fill="#FBBF24"/><ellipse cx="24" cy="32" rx="10" ry="7" fill="#FDE68A"/><ellipse cx="32" cy="34" rx="7" ry="5" fill="#FDE68A" opacity=".7"/></svg>
    ),
    title: "Calculated Weather",
    desc: "Built Wicket longer admire do barton vanity itself do in it.",
  },
  {
    icon: (
      // Airplane Icon
      <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="20" fill="#DBEAFE"/><path d="M12 44l32-16m0 0l-8-8m8 8l-8 8" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><rect x="24" y="20" width="8" height="16" rx="4" fill="#60A5FA"/></svg>
    ),
    title: "Best Flights",
    desc: "Engrossed listening. Park gate sell they west hard for the.",
  },
  {
    icon: (
      // Calendar/Pin Icon
      <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="20" fill="#FCE7F3"/><rect x="18" y="22" width="20" height="14" rx="4" fill="#F9A8D4"/><circle cx="28" cy="29" r="3" fill="#EC4899"/><path d="M28 32v4" stroke="#EC4899" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
    title: "Local Events",
    desc: "Barton vanity itself do in it. Prefferd to men it engrossed listening.",
  },
  {
    icon: (
      // Magic Wand Icon
      <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="20" fill="#D1FAE5"/><rect x="24" y="24" width="8" height="16" rx="4" fill="#6EE7B7" transform="rotate(45 28 32)"/><path d="M28 18v-4M28 42v-4M38 28h4M14 28h4M36.24 19.76l2.83-2.83M16.93 39.07l2.83-2.83M36.24 36.24l2.83 2.83M16.93 16.93l2.83 2.83" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
    title: "Customization",
    desc: "We deliver outsourced aviation services for military customers.",
  },
];

const Services = () => (
  <section id="service" className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-center text-2xl md:text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">We Offer Best Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-center gap-8 sm:gap-10 lg:gap-x-16 mt-12">
        {services.map((service, idx) => (
          <div
            key={service.title}
            className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 w-full max-w-xs mx-auto flex flex-col items-center hover:shadow-2xl transition group border-t-4 border-transparent hover:border-yellow-400"
            data-aos="zoom-in"
            data-aos-delay={idx * 100}
          >
            <div className="mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">{service.title}</h3>
            <p className="text-gray-500 text-center text-base sm:text-lg">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services; 