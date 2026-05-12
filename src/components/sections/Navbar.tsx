import React, { useState, useEffect } from "react";
import { CONTACT } from "@/data/portfolioData";
import { Phone, Menu, X, Droplets, CalendarDays } from "lucide-react";

const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Booking", href: "#booking" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollTo = (href: string) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-white/95 backdrop-blur-md shadow-lg"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <button onClick={() => scrollTo("#home")} className="flex items-center gap-2 group">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${scrolled ? 'bg-blue-900' : 'bg-white/20 backdrop-blur-sm'}`}>
                            <Droplets className={`w-5 h-5 ${scrolled ? 'text-teal-400' : 'text-white'}`} />
                        </div>
                        <div className="flex flex-col">
                            <span className={`font-bold text-lg leading-tight transition-colors ${scrolled ? "text-blue-900" : "text-white"}`}>
                                Oluwaseun
                            </span>
                            <span className={`text-[10px] uppercase tracking-widest leading-tight transition-colors ${scrolled ? "text-teal-600" : "text-teal-300"}`}>
                                Plumbing
                            </span>
                        </div>
                    </button>

                    {/* Desktop Links */}
                    <div className="hidden lg:flex items-center gap-1">
                        {NAV_LINKS.map((link) => (
                            <button
                                key={link.href}
                                onClick={() => scrollTo(link.href)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-white/10 ${scrolled
                                        ? "text-gray-700 hover:text-blue-900 hover:bg-blue-50"
                                        : "text-white/90 hover:text-white"
                                    }`}
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    {/* CTA + Mobile Toggle */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => scrollTo("#booking")}
                            className="hidden sm:flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40"
                        >
                            <CalendarDays className="w-4 h-4" />
                            Book Now
                        </button>
                        <a
                            href={`tel:${CONTACT.phone}`}
                            className="hidden md:flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40"
                        >
                            <Phone className="w-4 h-4" />
                            Call Now
                        </a>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-white/10"
                                }`}
                        >
                            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="bg-white shadow-xl border-t px-4 py-4 space-y-1">
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.href}
                            onClick={() => scrollTo(link.href)}
                            className="block w-full text-left px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-900 font-medium transition-colors"
                        >
                            {link.label}
                        </button>
                    ))}
                    <button
                        onClick={() => scrollTo("#booking")}
                        className="flex items-center justify-center gap-2 w-full bg-teal-500 text-white px-5 py-3 rounded-xl font-semibold mt-2"
                    >
                        <CalendarDays className="w-4 h-4" />
                        Book Appointment
                    </button>
                    <a
                        href={`tel:${CONTACT.phone}`}
                        className="flex items-center justify-center gap-2 bg-orange-500 text-white px-5 py-3 rounded-xl font-semibold mt-2"
                    >
                        <Phone className="w-4 h-4" />
                        Call {CONTACT.phone}
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;