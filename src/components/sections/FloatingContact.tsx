import React, { useState, useEffect } from "react";
import { CONTACT } from "@/data/portfolioData";
import { MessageCircle, X } from "lucide-react";

const FloatingContact: React.FC = () => {
    const [visible, setVisible] = useState(false);
    const [tooltip, setTooltip] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 2000);
        const tooltipTimer = setTimeout(() => setTooltip(false), 8000);
        return () => {
            clearTimeout(timer);
            clearTimeout(tooltipTimer);
        };
    }, []);

    if (!visible) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Tooltip */}
            {tooltip && (
                <div className="absolute bottom-full right-0 mb-3 bg-white rounded-xl shadow-xl p-3 pr-8 w-56 border border-gray-100 animate-bounce">
                    <button
                        onClick={() => setTooltip(false)}
                        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                    >
                        <X className="w-3 h-3" />
                    </button>
                    <p className="text-sm text-gray-700 font-medium">Need a plumber? Chat with me on WhatsApp!</p>
                    <div className="absolute bottom-0 right-6 translate-y-1/2 rotate-45 w-3 h-3 bg-white border-r border-b border-gray-100" />
                </div>
            )}

            {/* Button */}
            <a
                href={`https://wa.me/${CONTACT.whatsapp}?text=Hello%20Geoffrey,%20I%20need%20plumbing%20services`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl shadow-green-500/40 transition-all hover:scale-110"
            >
                <MessageCircle className="w-6 h-6 text-white" />
            </a>

            {/* Pulse ring */}
            <div className="absolute inset-0 bg-green-500/30 rounded-full animate-ping pointer-events-none" />
        </div>
    );
};

export default FloatingContact;