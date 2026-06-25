import React, { useState } from 'react';
import { Phone, MapPin, Globe, Clock, CheckCircle2, Send, Calendar, HelpCircle } from 'lucide-react';

interface ContactFormProps {
  formRef?: React.RefObject<HTMLDivElement | null>;
}

export default function ContactForm({ formRef }: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requirement, setRequirement] = useState('Modular Kitchen');
  const [prefDate, setPrefDate] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Please fill in your name and phone number so we can coordinate your design consultation.');
      return;
    }

    setIsLoading(true);
    // Simulate API lead transmission
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      // Reset form fields
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setPrefDate('');
    }, 1000);
  };

  return (
    <section id="contact" ref={formRef} className="py-20 bg-cream scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-terracotta">Begin Planning</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mt-2 mb-4 leading-tight">
            Book Your Free Designer Consultation
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-6"></div>
          <p className="text-stone-muted text-base leading-relaxed">
            Ready to convert your space with premium custom woodwork? Fill out our scheduling form below or drop by our showroom in West Sagarpur near Shakuntla Hospital.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* LEFT COLUMN: CONTACT DETAILS & PHYSICAL GOOGLE MAP CARD (Col 1-5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Information Card */}
            <div className="bg-cream border border-cream-dark p-6 rounded-2xl shadow-md space-y-5">
              <h3 className="font-serif text-xl font-bold text-charcoal">Studio Contact Info</h3>
              
              <div className="space-y-4">
                {/* Physical Address */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2 bg-terracotta-soft text-terracotta rounded-lg shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-stone-muted block">Registered Address</span>
                    <p className="text-xs sm:text-sm text-charcoal font-medium leading-relaxed mt-0.5">
                      RZ 3A/217, I Block Rd, Dayal Park, West Sagarpur, Sagarpur, New Delhi, Delhi 110046
                    </p>
                    <p className="text-[11px] text-stone-muted font-bold mt-1">
                      Landmark: Located in Dayal Park, near Shakuntla Hospital
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2 bg-terracotta-soft text-terracotta rounded-lg shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-stone-muted block">Direct Hotline</span>
                    <a href="tel:07048902714" className="text-xs sm:text-sm text-charcoal font-bold hover:text-terracotta transition-colors mt-0.5 block">
                      070489 02714
                    </a>
                  </div>
                </div>

                {/* Official URL */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2 bg-terracotta-soft text-terracotta rounded-lg shrink-0 mt-0.5">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-stone-muted block">Website Address</span>
                    <a
                      href="https://www.smdeziqn.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-terracotta font-bold hover:underline mt-0.5 block"
                    >
                      www.smdeziqn.com
                    </a>
                  </div>
                </div>

                {/* Timing */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2 bg-terracotta-soft text-terracotta rounded-lg shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-stone-muted block">Operating Hours</span>
                    <p className="text-xs text-charcoal font-medium mt-0.5">
                      10:00 AM - 08:30 PM (Closed on Wednesdays)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated/Real Location Iframe Map Container */}
            <div className="rounded-2xl overflow-hidden border border-cream-dark shadow-md bg-cream-dark h-64 relative">
              <iframe
                title="Modular Kitchen and Wardrobes West Sagarpur Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.111979927237!2d77.09459521151605!3d28.59641767558364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b4632ea3a0b%3A0xea80ba4c95f9c450!2sRZ-3A%2F217%20Sagarpur!5e0!3m2!1sen!2sin!4v1719280000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
              <div className="absolute top-2 left-2 bg-charcoal/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-cream-dark/20 text-cream text-[10px] font-bold">
                West Sagarpur (near Shakuntla Hospital)
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: LEAD FORM (Col 6-12) */}
          <div className="lg:col-span-7">
            <div className="bg-cream border border-cream-dark p-6 sm:p-10 rounded-3xl shadow-xl">
              
              {isSent ? (
                <div className="text-center py-12 space-y-6">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-charcoal">Design Booking Request Received!</h3>
                    <p className="text-sm text-stone-muted mt-2 max-w-md mx-auto">
                      Thank you for choosing us! A senior designer will contact you within the next 2-4 business hours to finalize the home measurement slot.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSent(false)}
                    className="border border-cream-dark hover:border-gold px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-charcoal transition-all cursor-pointer"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-bold text-charcoal">Schedule On-Site Measurement</h3>
                    <p className="text-xs text-stone-muted">Bring an ex-Sleek designer to measure and outline layout drawings.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-muted">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Kundan Lal"
                        className="w-full bg-cream-dark/30 border border-cream-dark rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:border-terracotta transition-colors"
                      />
                    </div>

                    {/* WhatsApp Mobile */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-muted">WhatsApp Phone *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g., 070489 02714"
                        className="w-full bg-cream-dark/30 border border-cream-dark rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:border-terracotta transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-muted">Email Address (Optional)</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g., client@smdeziqn.com"
                        className="w-full bg-cream-dark/30 border border-cream-dark rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:border-terracotta transition-colors"
                      />
                    </div>

                    {/* Requirement Selection */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-muted">Project Requirement</label>
                      <select
                        value={requirement}
                        onChange={(e) => setRequirement(e.target.value)}
                        className="w-full bg-cream-dark/30 border border-cream-dark rounded-xl py-3 px-4 text-xs font-bold text-charcoal focus:outline-none focus:border-terracotta transition-colors"
                      >
                        <option value="Modular Kitchen">L or U-Shaped Kitchen</option>
                        <option value="Island Kitchen">Bespoke Island Kitchen</option>
                        <option value="Premium Wardrobes">Premium Sliding Wardrobe</option>
                        <option value="Custom Book Shelves">Custom Book Shelves</option>
                        <option value="Ergonomic Study Table">Ergonomic Study Table</option>
                        <option value="Full Room Woodwork">Full Room Custom Joinery</option>
                      </select>
                    </div>
                  </div>

                  {/* Consultation Preferred Slot date */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-muted flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-terracotta" />
                      <span>Preferred Consultation Date</span>
                    </label>
                    <input
                      type="date"
                      value={prefDate}
                      onChange={(e) => setPrefDate(e.target.value)}
                      className="w-full bg-cream-dark/30 border border-cream-dark rounded-xl py-3 px-4 text-xs font-bold text-charcoal focus:outline-none focus:border-terracotta transition-colors"
                    />
                  </div>

                  {/* Message requirements description */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-muted">Brief notes about your layout space</label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your kitchen dimension or wardrobe requirements (e.g., need BWR grade plywood, soft close hinges, acrylic finish...)"
                      className="w-full bg-cream-dark/30 border border-cream-dark rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:border-terracotta transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Consultation Request button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-terracotta hover:bg-terracotta-dark text-cream font-bold text-xs uppercase tracking-widest py-4 rounded-xl flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                    >
                      <span>{isLoading ? 'Booking Slot...' : 'Book Design Consultation Slot'}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-[10px] text-stone-muted text-center mt-3">
                    🛡️ By scheduling, you agree to receive follow-up WhatsApp communications for measurement scheduling coordination. We value your data security.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
