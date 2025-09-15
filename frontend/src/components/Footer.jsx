import React from 'react';

const Footer = () => {
  const footerLinks = [
    'Datenschutzerklärung',
    'Nutzungsbedingungen',
    'Impressum',
    'Haftungsausschluss'
  ];

  return (
    <footer className="bg-slate-700 text-white py-4 px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center text-sm">
        <div className="mb-4 lg:mb-0">
          © 2025 KOSTAL Solar Electric GmbH
        </div>
        
        <div className="flex flex-wrap gap-4 lg:gap-6 text-center lg:text-right">
          {footerLinks.map((link, index) => (
            <React.Fragment key={index}>
              <a
                href="#"
                className="hover:text-blue-300 transition-colors cursor-pointer"
              >
                {link}
              </a>
              {index < footerLinks.length - 1 && (
                <span className="text-gray-400 hidden lg:inline">|</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;