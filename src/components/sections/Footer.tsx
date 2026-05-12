import React from "react";
import { CONTACT, SERVICES, SERVICE_AREAS, BUSINESS_HOURS } from "@/data/portfolioData";
import { Droplets, Phone, Mail, MapPin, MessageCircle, ArrowUp } from "lucide-react";

const Footer: React.FC = () => {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
    const scrollTo = (id: string) => {
        const el = document.querySelector(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-blue-950 text-white">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-2 mb-5">
                            <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center">
                                <Droplets className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <span className="font-bold text-lg">Oluwaseun</span>
                                <span className="block text-[10px] uppercase tracking-widest text-teal-400">Plumbing</span>
                            </div>
                        </div>
                        {/* Updated location to Nigeria */}
                        <p className="text-blue-200/50 text-sm leading-relaxed mb-5">
                            Professional plumbing services in Nigeria. Reliable, affordable, and always on time.
                            Your trusted partner for all plumbing needs.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href={`tel:${CONTACT.phone}`}
                                className="w-10 h-10 bg-white/10 hover:bg-orange-500 rounded-xl flex items-center justify-center transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                            </a>
                            <a
                                href={`mailto:${CONTACT.email}`}
                                className="w-10 h-10 bg-white/10 hover:bg-teal-500 rounded-xl flex items-center justify-center transition-colors"
                            >
                                <Mail className="w-4 h-4" />
                            </a>
                            <a
                                href={`https://wa.me/${CONTACT.whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/10 hover:bg-green-500 rounded-xl flex items-center justify-center transition-colors"
                            >
                                <MessageCircle className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-5">Quick Links</h4>
                        <ul className="space-y-3">
                            {[
                                { label: "Home", href: "#home" },
                                { label: "Services", href: "#services" },
                                { label: "Projects", href: "#projects" },
                                { label: "Book Appointment", href: "#booking" },
                                { label: "Testimonials", href: "#testimonials" },
                                { label: "About", href: "#about" },
                                { label: "Contact", href: "#contact" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <button
                                        onClick={() => scrollTo(link.href)}
                                        className="text-blue-200/50 hover:text-teal-400 text-sm transition-colors"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-lg mb-5">Services</h4>
                        <ul className="space-y-3">
                            {SERVICES.slice(0, 7).map((s) => (
                                <li key={s.id}>
                                    <button
                                        onClick={() => scrollTo("#services")}
                                        className="text-blue-200/50 hover:text-teal-400 text-sm transition-colors"
                                    >
                                        {s.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-bold text-lg mb-5">Contact Info</h4>
                        <ul className="space-y-4">
                            <li>
                                <a href={`tel:${CONTACT.phone}`} className="flex items-start gap-3 text-blue-200/50 hover:text-teal-400 transition-colors">
                                    <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm">{CONTACT.phone}</span>
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-3 text-blue-200/50 hover:text-teal-400 transition-colors">
                                    <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm">{CONTACT.email}</span>
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-blue-200/50">
                                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <span className="text-sm">{CONTACT.location}</span>
                            </li>
                        </ul>

                        <div className="mt-6">
                            <h5 className="font-semibold text-sm mb-3">Business Hours</h5>
                            {BUSINESS_HOURS.map((bh) => (
                                <div key={bh.day} className="flex justify-between text-xs text-blue-200/40 mb-1.5">
                                    <span>{bh.day}</span>
                                    <span>{bh.hours}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-blue-200/40 text-sm text-center sm:text-left">
                        &copy; {currentYear} {CONTACT.name} Plumbing Services. All rights reserved.
                    </p>
                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-blue-200/40 hover:text-teal-400 text-sm transition-colors"
                    >
                        Back to Top
                        <ArrowUp className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
