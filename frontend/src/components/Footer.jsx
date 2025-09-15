import React from 'react';

const Footer = () => {
  const footerLinks = [
    'Datenschutzerklärung',
    'Nutzungsbedingungen',
    'Impressum',
    'Haftungsausschluss'
  ];

  return (
    <footer className="bg-slate-700 text-white py-6 px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center">
        <div className="text-sm mb-4 lg:mb-0">
          © 2025 KOSTAL Solar Electric GmbH
        </div>
        
        <div className="flex flex-wrap gap-6 text-sm">
          {footerLinks.map((link, index) => (
            <a
              key={index}
              href="#"
              className="hover:text-blue-300 transition-colors cursor-pointer"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;