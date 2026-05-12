import React, { useState } from "react";
import { SERVICES, CONTACT } from "@/data/portfolioData";
import {
  Wrench, Droplets, Waves, Flame, Bath, UtensilsCrossed,
  AlertTriangle, Database, Pipette, Settings
} from "lucide-react";


const ICON_MAP: Record<string, React.ReactNode> = {
  pipe: <Wrench className="w-7 h-7" />,
  leak: <Droplets className="w-7 h-7" />,
  drain: <Waves className="w-7 h-7" />,
  heater: <Flame className="w-7 h-7" />,
  bathroom: <Bath className="w-7 h-7" />,
  kitchen: <UtensilsCrossed className="w-7 h-7" />,
  emergency: <AlertTriangle className="w-7 h-7" />,
  tank: <Database className="w-7 h-7" />,
  sewer: <Pipette className="w-7 h-7" />,
  fixture: <Settings className="w-7 h-7" />,
};


const ServicesSection: React.FC = () => {
  const [activeService, setActiveService] = useState<number | null>(null);

  const handleRequestService = (serviceTitle: string) => {
    const msg = encodeURIComponent(`Hello Geoffrey, I'm interested in your ${serviceTitle} service. Can we discuss?`);
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${msg}`, "_blank");
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
            What I Offer
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-900 mb-5">
            Professional Plumbing Services
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            From routine maintenance to emergency repairs, I provide comprehensive plumbing solutions
            across Nairobi with guaranteed quality workmanship.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
              className={`group relative bg-white rounded-2xl p-6 transition-all duration-300 cursor-pointer border-2 ${
                activeService === service.id
                  ? "border-teal-400 shadow-xl shadow-teal-500/10 -translate-y-1"
                  : "border-transparent shadow-md hover:shadow-lg"
              }`}
              onClick={() => handleRequestService(service.title)}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                  activeService === service.id
                    ? "bg-teal-500 text-white"
                    : "bg-blue-50 text-blue-900 group-hover:bg-teal-500 group-hover:text-white"
                }`}
              >
                {ICON_MAP[service.icon]}
              </div>

              <h3 className="font-bold text-blue-900 text-lg mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>

              <div className="mt-4 flex items-center gap-1 text-teal-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Request Service
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
