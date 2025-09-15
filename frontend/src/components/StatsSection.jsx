import React from 'react';

const StatsSection = () => {
  const stats = [
    {
      number: '340,000 +',
      label: 'registrierte Anlagen'
    },
    {
      number: '1,300 kt',
      label: 'CO₂-Ersparnis'
    },
    {
      number: '8,902 GWh',
      label: 'Strom-Ertrag'
    }
  ];

  return (
    <section className="bg-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="text-4xl lg:text-5xl font-light text-slate-700 mb-2" 
                   style={{fontFamily: 'Arial, sans-serif'}}>
                {stat.number}
              </div>
              <div className="text-lg text-gray-600 font-normal">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;