import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { servicesData } from '../data';

interface ServicesProps {
  onQuoteClick: () => void;
}

export default function Services({ onQuoteClick }: ServicesProps) {
  return (
    <section id="services" className="py-20 bg-cream-dark/30 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-terracotta">Our Specializations</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mt-2 mb-4 leading-tight">
            Premium Modular Kitchens &amp; Bespoke Storage
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-6"></div>
          <p className="text-stone-muted text-base leading-relaxed">
            We focus exclusively on engineered modular furniture, customized organizers, and exquisite cabinetry. Every piece is built with high-grade boiling water resistant materials for lifelong durability.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="bg-cream rounded-2xl overflow-hidden card-shadow hover:shadow-xl transition-all duration-300 border border-terracotta/10 flex flex-col group"
            >
              {/* Image Container with Hover zoom */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4 bg-terracotta text-cream text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                  Premium Quality
                </div>
              </div>

              {/* Service Details */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-charcoal mb-3 group-hover:text-terracotta transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-stone-muted text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Bullet Feature list */}
                  <div className="space-y-2.5 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5">
                        <div className="w-5 h-5 rounded-full bg-terracotta-soft text-terracotta flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className="text-xs sm:text-sm text-charcoal font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-4 border-t border-cream-dark flex items-center justify-between mt-auto">
                  <span className="text-xs font-semibold text-stone-muted uppercase tracking-wider">
                    custom sizes &amp; colors
                  </span>
                  <button
                    onClick={onQuoteClick}
                    className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-widest font-bold text-terracotta hover:text-terracotta-dark group/btn transition-colors cursor-pointer"
                  >
                    <span>Request Estimate</span>
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Informative Quality Note banner below service cards */}
        <div className="mt-16 bg-cream border border-gold/30 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-lg font-bold text-charcoal">Looking for customized cabinetry shapes or sizes?</h4>
            <p className="text-sm text-stone-muted">Our former Sleek Designer calculates precision door clearance down to the millimeter.</p>
          </div>
          <a
            href="#estimator"
            className="bg-gold hover:bg-gold-dark text-charcoal font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 border border-gold-dark/20"
          >
            Launch Cost Estimator
          </a>
        </div>

      </div>
    </section>
  );
}
