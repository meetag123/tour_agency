import React from "react";

const steps = [
  {
    icon: (
      <svg className="w-12 h-12 text-yellow-400" fill="none" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#FEF3C7" /><path d="M24 16v16M16 24h16" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" /></svg>
    ),
    title: "Choose Destination",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
  },
  {
    icon: (
      <svg className="w-12 h-12 text-blue-400" fill="none" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#DBEAFE" /><path d="M16 24h16" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" /><rect x="20" y="20" width="8" height="8" rx="2" fill="#60A5FA" /></svg>
    ),
    title: "Make Payment",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
  },
  {
    icon: (
      <svg className="w-12 h-12 text-pink-400" fill="none" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#FCE7F3" /><path d="M24 16v16M16 24h16" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" /><path d="M24 16l8 8-8 8-8-8z" fill="#EC4899" /></svg>
    ),
    title: "Reach Airport on Selected Date",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
  },
];

const Steps = () => (
  <section id="booking" className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-14">
        <h3 className="text-lg text-yellow-500 font-semibold mb-2 tracking-wide">Easy and Fast</h3>
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">Book your Next Trip in 3 Easy Steps</h2>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-8">
        {steps.map((step, idx) => (
          <div
            key={step.title}
            className="bg-white rounded-2xl shadow-lg p-8 w-80 flex flex-col items-center hover:shadow-2xl transition group border-t-4 border-transparent hover:border-yellow-400 relative"
            data-aos="zoom-in"
            data-aos-delay={idx * 100}
          >
            <div className="mb-6 group-hover:scale-110 transition-transform">{step.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
            <p className="text-gray-500 text-center">{step.desc}</p>
            {idx < steps.length - 1 && (
              <div className="hidden md:block absolute right-[-40px] top-1/2 -translate-y-1/2">
                <svg width="40" height="24" fill="none" viewBox="0 0 40 24"><path d="M0 12h36m0 0l-6-6m6 6l-6 6" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Steps; 