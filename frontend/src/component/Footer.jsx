import React from "react";

const links = [
  {
    title: "Company",
    items: ["About", "Careers", "Mobile"],
  },
  {
    title: "Contact",
    items: ["Help / FAQ", "Press", "Affiliates"],
  },
  {
    title: "More",
    items: ["Airline fees", "Low fare tips"],
  },
];

const socials = [
  { name: "Facebook", svg: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 5 3.657 9.127 8.438 9.877v-6.987h-2.54v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.632.771-1.632 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.127 22 17 22 12z" /></svg> },
  { name: "Instagram", svg: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.25 1.25a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" /></svg> },
  { name: "Twitter", svg: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.59-2.46.7a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04A4.28 4.28 0 0 0 16.11 4c-2.37 0-4.29 1.92-4.29 4.29 0 .34.04.67.1.99C7.69 8.96 4.07 7.13 1.64 4.16c-.37.64-.58 1.38-.58 2.17 0 1.5.76 2.82 1.92 3.6a4.28 4.28 0 0 1-1.94-.54v.05c0 2.1 1.5 3.85 3.5 4.25-.36.1-.74.16-1.13.16-.28 0-.54-.03-.8-.08.54 1.7 2.1 2.94 3.95 2.97A8.6 8.6 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 24 4.59a8.5 8.5 0 0 1-2.54.7z" /></svg> },
];

const Footer = () => (
  <footer className="bg-gray-900 text-white pt-16 pb-8">
    <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-12 md:gap-0">
      <div className="mb-8 md:mb-0">
        <div className="text-2xl font-bold mb-2">Jadoo.</div>
        <div className="text-gray-400 max-w-xs mb-4">Book your trip in minute, get full control for much longer.</div>
        <div className="flex space-x-4 mt-4">
          {socials.map((s) => (
            <a key={s.name} href="#" className="hover:text-yellow-400 transition" aria-label={s.name}>{s.svg}</a>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-12">
        {links.map((col) => (
          <div key={col.title}>
            <div className="font-semibold mb-3 text-yellow-400">{col.title}</div>
            <ul>
              {col.items.map((item) => (
                <li key={item} className="mb-2">
                  <a href="#" className="text-gray-300 hover:text-yellow-400 transition">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
    <div className="text-center text-gray-500 text-sm mt-12">All rights reserved @jadoo.co</div>
  </footer>
);

export default Footer; 