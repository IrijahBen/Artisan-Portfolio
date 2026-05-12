import React, { useState } from "react";
import { TESTIMONIALS } from "@/data/portfolioData";
import { Star, ChevronLeft, ChevronRight, MapPin, Quote } from "lucide-react";

const TestimonialsSection: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(TESTIMONIALS.length / perPage);

  const visible = TESTIMONIALS.slice(currentPage * perPage, (currentPage + 1) * perPage);

  const goNext = () => setCurrentPage((p) => (p + 1) % totalPages);
  const goPrev = () => setCurrentPage((p) => (p - 1 + totalPages) % totalPages);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-400/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-400/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Client Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
            What My Clients Say
          </h2>
          <p className="text-blue-200/60 text-lg">
            Real feedback from satisfied clients across Nairobi who trust my plumbing services.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {visible.map((t) => (
            <div
              key={t.id}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-teal-400/40 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < t.rating ? "text-orange-400 fill-orange-400" : "text-gray-600"
                    }`}
                  />
                ))}
              </div>

              <p className="text-blue-100/80 leading-relaxed mb-6 text-sm">"{t.text}"</p>

              <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">{t.name}</h4>
                  <div className="flex items-center gap-1 text-blue-300/50 text-xs mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {t.location}
                  </div>
                </div>
                <span className="text-xs bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full font-medium">
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={goPrev}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === currentPage ? "bg-teal-400 w-8" : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
          <button
            onClick={goNext}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
