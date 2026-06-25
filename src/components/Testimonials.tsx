import React from 'react';
import { Star, Quote, ArrowUpRight } from 'lucide-react';
import { reviewsData } from '../data';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 bg-cream-dark/30 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-terracotta">Client Gratitude</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mt-2 mb-4 leading-tight">
            Loved By Modern Indian Homeowners
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-6"></div>
          <p className="text-stone-muted text-base leading-relaxed">
            Don’t just take our word for it. Read what our genuine clients say about our end-to-end modular kitchens and customizable wardrobes woodwork execution.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {reviewsData.map((review) => (
            <div
              key={review.id}
              className="bg-cream rounded-2xl p-6 sm:p-8 shadow-md border border-cream-dark hover:border-gold/50 transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Quote icon watermark */}
              <div className="absolute top-6 right-6 text-terracotta-soft/60">
                <Quote className="w-10 h-10 transform scale-x-[-1]" />
              </div>

              <div>
                {/* Five Stars */}
                <div className="flex text-amber-500 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-current" />
                  ))}
                </div>

                {/* Testimonial Quote text */}
                <p className="text-charcoal text-sm leading-relaxed italic mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-5 border-t border-cream-dark flex justify-between items-center mt-auto">
                <div>
                  <h4 className="font-serif font-bold text-charcoal text-sm">{review.name}</h4>
                  <p className="text-[11px] text-stone-muted">{review.location}</p>
                </div>
                <div className="bg-terracotta-soft text-terracotta text-[10px] font-semibold px-2.5 py-1 rounded">
                  {review.serviceType}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Highlight Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-cream border border-gold/30 px-6 py-4 rounded-full max-w-3xl mx-auto shadow-sm">
            <span className="text-xs font-bold text-charcoal flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>We hold a perfect <strong>5.0 out of 5.0 rating</strong> based on all verified local client feedback.</span>
            </span>
            <a
              href="#contact"
              className="text-xs font-bold uppercase tracking-wider text-terracotta hover:text-terracotta-dark flex items-center gap-1 group whitespace-nowrap cursor-pointer"
            >
              <span>Submit a Review</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
