import React from "react";

const partners = [
  {
    name: "Expedia",
    svg: (
      <svg width="90" height="32" viewBox="0 0 90 32" fill="none"><g><circle cx="16" cy="16" r="16" fill="#F3F4F6"/><path d="M12 16h8M16 12v8" stroke="#374151" strokeWidth="2" strokeLinecap="round"/><text x="36" y="22" fill="#374151" fontSize="18" fontWeight="bold">Expedia</text></g></svg>
    ),
  },
  {
    name: "Jetstar",
    svg: (
      <svg width="90" height="32" viewBox="0 0 90 32" fill="none"><g><rect x="0" y="0" width="32" height="32" rx="16" fill="#F3F4F6"/><polygon points="8,24 24,16 8,8 12,16" fill="#F59E42"/><text x="36" y="22" fill="#374151" fontSize="18" fontWeight="bold">Jetstar</text></g></svg>
    ),
  },
  {
    name: "Qantas",
    svg: (
      <svg width="90" height="32" viewBox="0 0 90 32" fill="none"><g><ellipse cx="16" cy="16" rx="16" ry="12" fill="#F3F4F6"/><path d="M8 16c4-8 16-8 20 0" stroke="#60A5FA" strokeWidth="2" fill="none"/><text x="36" y="22" fill="#374151" fontSize="18" fontWeight="bold">Qantas</text></g></svg>
    ),
  },
  {
    name: "Alitalia",
    svg: (
      <svg width="90" height="32" viewBox="0 0 90 32" fill="none"><g><rect x="0" y="0" width="32" height="32" rx="16" fill="#F3F4F6"/><polygon points="10,24 22,8 22,24" fill="#10B981"/><text x="36" y="22" fill="#374151" fontSize="18" fontWeight="bold">Alitalia</text></g></svg>
    ),
  },
];

const PartnerLogos = () => (
  <section className="py-12 bg-white">
    <div className="max-w-5xl mx-auto px-4">
      <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
        {partners.map((p) => (
          <div
            key={p.name}
            className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 bg-gray-50 rounded-xl shadow-sm p-4 border border-gray-100"
            title={p.name}
          >
            {p.svg}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PartnerLogos; 