import React from "react";
import { SERVICE_AREAS, CONTACT } from "@/data/portfolioData";
import { MapPin, CheckCircle } from "lucide-react";

const ServiceArea: React.FC = () => {
    const handleAreaClick = (area: string) => {
        // Updated to Nigeria
        const msg = encodeURIComponent(`Hello Geoffrey, I need plumbing services in ${area}, Nigeria. Are you available?`);
        window.open(`https://wa.me/${CONTACT.whatsapp}?text=${msg}`, "_blank");
    };

    return (
        <section className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left - Content */}
                    <div>
                        <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
                            Coverage Area
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-900 mb-6">
                            Serving Across Nigeria
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed mb-8">
                            I provide plumbing services across major cities in Nigeria. Whether you're in the commercial hubs
                            or residential estates, my team and I can reach you quickly. Click your area to get in touch!
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {SERVICE_AREAS.map((area) => (
                                <button
                                    key={area}
                                    onClick={() => handleAreaClick(area)}
                                    className="group flex items-center gap-2 bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-300 rounded-xl px-4 py-2.5 transition-all"
                                >
                                    <CheckCircle className="w-4 h-4 text-teal-500" />
                                    <span className="text-sm font-medium text-gray-700 group-hover:text-teal-700">{area}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right - Map Visual */}
                    <div className="relative">
                        <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-3xl p-8 shadow-2xl">
                            {/* Stylized Map */}
                            <div className="relative aspect-square rounded-2xl overflow-hidden bg-blue-800/50">
                                {/* Grid Pattern */}
                                <div className="absolute inset-0 opacity-20">
                                    {Array.from({ length: 8 }).map((_, i) => (
                                        <div key={`h-${i}`} className="absolute left-0 right-0 border-t border-blue-400/30" style={{ top: `${(i + 1) * 12.5}%` }} />
                                    ))}
                                    {Array.from({ length: 8 }).map((_, i) => (
                                        <div key={`v-${i}`} className="absolute top-0 bottom-0 border-l border-blue-400/30" style={{ left: `${(i + 1) * 12.5}%` }} />
                                    ))}
                                </div>

                                {/* Location Pins - Updated to Major Nigerian Cities */}
                                {[
                                    { top: "70%", left: "30%", label: "Lagos" },
                                    { top: "45%", left: "50%", label: "Abuja" },
                                    { top: "80%", left: "55%", label: "Port Harcourt" },
                                    { top: "60%", left: "35%", label: "Ibadan" },
                                    { top: "20%", left: "55%", label: "Kano" },
                                    { top: "65%", left: "60%", label: "Enugu" },
                                    { top: "75%", left: "60%", label: "Uyo" },
                                    { top: "30%", left: "50%", label: "Kaduna" },
                                ].map((pin, i) => (
                                    <div
                                        key={i}
                                        className="absolute group cursor-pointer"
                                        style={{ top: pin.top, left: pin.left }}
                                    >
                                        <div className="relative">
                                            <div className="w-3 h-3 bg-teal-400 rounded-full animate-ping absolute" />
                                            <div className="w-3 h-3 bg-teal-400 rounded-full relative z-10" />
                                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-blue-900 text-xs font-bold px-2 py-1 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                                {pin.label}
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* Center Marker */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <div className="w-24 h-24 bg-teal-400/10 rounded-full flex items-center justify-center">
                                        <div className="w-16 h-16 bg-teal-400/20 rounded-full flex items-center justify-center">
                                            <MapPin className="w-8 h-8 text-teal-400" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 text-center">
                                <h4 className="text-white font-bold text-lg">Nigeria Nationwide Coverage</h4>
                                <p className="text-blue-300/60 text-sm mt-1">Major states and cities covered</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceArea;