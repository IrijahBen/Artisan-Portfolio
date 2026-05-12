import React from "react";
import { IMAGES, CONTACT } from "@/data/portfolioData";
import {
    Clock, Shield, Award, ThumbsUp, Zap, Handshake
} from "lucide-react";

const FEATURES = [
    {
        icon: <Clock className="w-6 h-6" />,
        title: "Fast Response",
        // Updated location
        description: "Average 30-minute response time for emergency calls within major Nigerian cities.",
        color: "bg-orange-500",
    },
    {
        icon: <Shield className="w-6 h-6" />,
        title: "Quality Guarantee",
        description: "All work comes with a satisfaction guarantee. If it's not right, I fix it free.",
        color: "bg-blue-600",
    },
    {
        icon: <Award className="w-6 h-6" />,
        title: "Licensed & Skilled",
        // Updated location
        description: "Professionally trained with 2 years of hands-on experience across Nigeria.",
        color: "bg-teal-500",
    },
    {
        icon: <ThumbsUp className="w-6 h-6" />,
        title: "Transparent Pricing",
        description: "No hidden fees. Get a clear quote before any work begins.",
        color: "bg-purple-500",
    },
    {
        icon: <Zap className="w-6 h-6" />,
        title: "24/7 Emergency",
        description: "Available round the clock for urgent plumbing emergencies.",
        color: "bg-red-500",
    },
    {
        icon: <Handshake className="w-6 h-6" />,
        title: "Trusted by 120+",
        description: "Over 120 happy clients and growing. Referrals are my best marketing.",
        color: "bg-green-500",
    },
];

const WhyChooseMe: React.FC = () => {
    return (
        <section id="about" className="py-20 lg:py-28 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left - Image + Info */}
                    <div className="relative">
                        <div className="absolute -inset-4 bg-gradient-to-br from-teal-200/50 to-blue-200/50 rounded-3xl blur-2xl" />
                        <div className="relative">
                            <div className="rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src={IMAGES.profile}
                                    alt={CONTACT.name}
                                    className="w-full aspect-square object-cover"
                                />
                            </div>
                            {/* Floating Card */}
                            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white">
                                        <Award className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-extrabold text-blue-900">2+</div>
                                        <div className="text-xs text-gray-500">Years Experience</div>
                                    </div>
                                </div>
                            </div>
                            {/* Floating Card 2 */}
                            <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white">
                                        <ThumbsUp className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-lg font-extrabold text-blue-900">150+</div>
                                        <div className="text-xs text-gray-500">Jobs Done</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right - Content */}
                    <div>
                        <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
                            Why Choose Me
                        </span>
                        {/* Updated location */}
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-900 mb-6">
                            Your Trusted Plumber in Nigeria
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed mb-10">
                            I believe in doing the job right the first time. With professional training and real-world experience,
                            I deliver plumbing solutions that last. My clients trust me because I'm honest, reliable, and always
                            put quality first.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {FEATURES.map((f, i) => (
                                <div
                                    key={i}
                                    className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                                >
                                    <div className={`${f.color} w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                                        {f.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-blue-900 text-sm">{f.title}</h4>
                                        <p className="text-gray-500 text-xs mt-1 leading-relaxed">{f.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseMe;