import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { faqsData } from '../data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section id="faq" className="py-20 bg-cream-dark/30 scroll-mt-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-terracotta">Clear Clarity</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-2 mb-4 leading-tight">
            Frequently Answered Inquiries
          </h2>
          <div className="w-16 h-1 bg-terracotta mx-auto mb-6"></div>
          <p className="text-stone-muted text-sm max-w-2xl mx-auto">
            Get transparent details on factory standards, lead times, BWR Marine Plywood certifications, and custom cabinetry planning.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqsData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-cream border border-cream-dark rounded-xl overflow-hidden shadow-sm hover:shadow transition-all duration-200"
              >
                {/* Header Toggle Click */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-5 text-left flex justify-between items-center space-x-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-serif text-sm sm:text-base font-bold text-charcoal leading-snug">
                    {faq.q}
                  </span>
                  <div className={`w-7 h-7 rounded-full bg-cream-dark flex items-center justify-center shrink-0 text-stone-muted transition-transform duration-200 ${isOpen ? 'rotate-180 text-terracotta bg-terracotta-soft' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Body Content */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-96 border-t border-cream-dark/60 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-5 text-xs sm:text-sm text-stone-muted leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
