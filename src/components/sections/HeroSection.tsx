import React from "react";
import { CONTACT, IMAGES, STATS } from "@/data/portfolioData";
import { Phone, MessageCircle, MapPin, ChevronDown } from "lucide-react";

const HeroSection: React.FC = () => {
    const scrollTo = (id: string) => {
        const el = document.querySelector(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-28 lg:pt-32 pb-16">
            {/* Background Image + Overlay */}
            <div className="absolute inset-0">
                <img
                    src={IMAGES.hero}
                    alt="Professional plumbing work"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/80 to-blue-900/60" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 via-transparent to-blue-950/30" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-teal-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
                            <span className="text-teal-300 text-sm font-medium">Available for Emergency Calls 24/7</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight">
                            Expert{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-teal-500">
                                Plumbing
                            </span>{" "}
                            Solutions in{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">
                                Nigeria
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl text-blue-100/80 max-w-xl leading-relaxed">
                            {CONTACT.bio}
                        </p>

                        <div className="flex items-center gap-2 text-blue-200/70">
                            <MapPin className="w-5 h-5 text-teal-400" />
                            <span>{CONTACT.location}</span>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <a
                                href={`tel:${CONTACT.phone}`}
                                className="group flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5"
                            >
                                <Phone className="w-5 h-5 group-hover:animate-bounce" />
                                Call Now
                            </a>

                            {/* FIXED: Comment moved outside the tag! */}
                            <a
                                href={`https://wa.me/${CONTACT.whatsapp}?text=Hello%20Oluwaseun,%20I%20need%20plumbing%20services`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 hover:-translate-y-0.5"
                            >
                                <MessageCircle className="w-5 h-5" />
                                WhatsApp
                            </a>
                            <button
                                onClick={() => scrollTo("#services")}
                                className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all hover:-translate-y-0.5"
                            >
                                View Services
                            </button>
                        </div>
                    </div>

                    {/* Right - Profile Card */}
                    <div className="hidden lg:flex justify-center">
                        <div className="relative w-full max-w-md">
                            <div className="absolute -inset-4 bg-gradient-to-br from-teal-400/30 to-orange-400/30 rounded-3xl blur-2xl" />
                            <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 space-y-6">
                                <div className="w-48 h-48 mx-auto rounded-2xl overflow-hidden ring-4 ring-teal-400/50 shadow-2xl">
                                    <img
                                        src={IMAGES.profile}
                                        alt={CONTACT.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="text-center">
                                    <h3 className="text-2xl font-bold text-white">{CONTACT.name}</h3>
                                    <p className="text-teal-300 font-medium">{CONTACT.title}</p>
                                    <p className="text-blue-200/60 text-sm mt-1">{CONTACT.location}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    {STATS.map((stat) => (
                                        <div key={stat.label} className="bg-white/10 rounded-xl p-3 text-center">
                                            <div className="text-2xl font-extrabold text-white">{stat.value}</div>
                                            <div className="text-xs text-blue-200/60 mt-0.5">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Stats */}
                <div className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-3 mt-12">
                    {STATS.map((stat) => (
                        <div key={stat.label} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center">
                            <div className="text-2xl font-extrabold text-white">{stat.value}</div>
                            <div className="text-xs text-blue-200/60 mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll Indicator */}
            <button
                onClick={() => scrollTo("#services")}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce z-20"
            >
                <ChevronDown className="w-8 h-8" />
            </button>
        </section>
    );
};

export default HeroSection;