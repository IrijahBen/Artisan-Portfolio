import React from "react";
import { CONTACT } from "@/data/portfolioData";
import { Phone, MessageCircle, AlertTriangle } from "lucide-react";

const EmergencyBanner: React.FC = () => {
    return (
        <section className="relative py-16 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-600 to-red-500" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-5 text-center lg:text-left">
                        <div className="hidden sm:flex w-16 h-16 bg-white/20 rounded-2xl items-center justify-center">
                            <AlertTriangle className="w-8 h-8 text-white animate-pulse" />
                        </div>
                        <div>
                            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                                Plumbing Emergency?
                            </h3>
                            <p className="text-orange-100 text-lg">
                                {/* Updated location to Nigeria */}
                                Don't wait! I'm available 24/7 for urgent plumbing issues across Nigeria.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <a
                            href={`tel:${CONTACT.phone}`}
                            className="flex items-center gap-3 bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-orange-50 transition-all shadow-lg hover:-translate-y-0.5"
                        >
                            <Phone className="w-5 h-5" />
                            {CONTACT.phone}
                        </a>
                        <a
                            href={`https://wa.me/${CONTACT.whatsapp}?text=URGENT:%20I%20have%20a%20plumbing%20emergency!`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg hover:-translate-y-0.5"
                        >
                            <MessageCircle className="w-5 h-5" />
                            WhatsApp Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EmergencyBanner;