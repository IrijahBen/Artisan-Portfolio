import React, { useState, useMemo } from "react";
import { PROJECTS } from "@/data/portfolioData";
import { X, MapPin, ChevronLeft, ChevronRight } from "lucide-react";

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

const ProjectGallery: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const filtered = useMemo(() => {
        if (activeCategory === "All") return PROJECTS;
        return PROJECTS.filter((p) => p.category === activeCategory);
    }, [activeCategory]);

    const openLightbox = (idx: number) => setLightboxIndex(idx);
    const closeLightbox = () => setLightboxIndex(null);

    const goNext = () => {
        if (lightboxIndex !== null) setLightboxIndex((lightboxIndex + 1) % filtered.length);
    };
    const goPrev = () => {
        if (lightboxIndex !== null) setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
    };

    return (
        <section id="projects" className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
                        My Work
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-900 mb-5">
                        Completed Projects
                    </h2>
                    <p className="text-gray-500 text-lg">
                        Browse through my recent plumbing projects across Nigeria. Click any project for a closer look.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-2 mb-10">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeCategory === cat
                                    ? "bg-blue-900 text-white shadow-lg shadow-blue-900/25"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Project Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filtered.map((project, idx) => (
                        <div
                            key={project.id}
                            onClick={() => openLightbox(idx)}
                            className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="inline-block bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-lg">
                                        {project.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-blue-900 mb-1">{project.title}</h3>
                                <p className="text-gray-500 text-sm mb-2 line-clamp-2">{project.description}</p>
                                <div className="flex items-center gap-1 text-gray-400 text-xs">
                                    <MapPin className="w-3 h-3" />
                                    {/* Updated to reflect Nigeria */}
                                    {project.location}, Nigeria
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {lightboxIndex !== null && (
                <div
                    className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
                    onClick={closeLightbox}
                >
                    <button
                        onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
                        className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors z-10"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); goPrev(); }}
                        className="absolute left-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors z-10"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); goNext(); }}
                        className="absolute right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors z-10"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>

                    <div
                        className="max-w-4xl w-full bg-gray-900 rounded-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={filtered[lightboxIndex].image}
                            alt={filtered[lightboxIndex].title}
                            className="w-full max-h-[60vh] object-contain bg-black"
                        />
                        <div className="p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-lg">
                                    {filtered[lightboxIndex].category}
                                </span>
                                <span className="flex items-center gap-1 text-gray-400 text-sm">
                                    <MapPin className="w-3 h-3" />
                                    {/* Updated to reflect Nigeria */}
                                    {filtered[lightboxIndex].location}, Nigeria
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{filtered[lightboxIndex].title}</h3>
                            <p className="text-gray-400">{filtered[lightboxIndex].description}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default ProjectGallery;