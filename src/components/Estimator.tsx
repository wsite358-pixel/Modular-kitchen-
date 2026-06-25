import React, { useState } from 'react';
import { Calculator, CheckCircle, ArrowRight, ArrowLeft, RefreshCw, Smartphone, MapPin, User, ChevronRight } from 'lucide-react';

interface SavedQuote {
  id: string;
  itemType: 'kitchen' | 'wardrobe';
  layout: string;
  material: string;
  dimensions: string;
  totalCost: number;
  date: string;
}

export default function Estimator() {
  const [step, setStep] = useState(1);
  const [itemType, setItemType] = useState<'kitchen' | 'wardrobe'>('kitchen');
  
  // Kitchen Specific State
  const [kitchenLayout, setKitchenLayout] = useState('L-Shaped');
  const [kitchenFinish, setKitchenFinish] = useState('Premium Acrylic');
  const [kitchenLength, setKitchenLength] = useState(10); // in feet
  const [kitchenWidth, setKitchenWidth] = useState(8);  // in feet
  
  // Wardrobe Specific State
  const [wardrobeStyle, setWardrobeStyle] = useState('Sliding (Modern)');
  const [wardrobeMaterial, setWardrobeMaterial] = useState('Marine BWR Plywood');
  const [wardrobeWidth, setWardrobeWidth] = useState(8);  // in feet
  const [wardrobeHeight, setWardrobeHeight] = useState(8); // in feet

  // Shared Accessories Selection
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);

  // Contact State
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userLocation, setUserLocation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>([]);
  const [newQuoteSaved, setNewQuoteSaved] = useState<SavedQuote | null>(null);

  // Accessories Lists
  const kitchenAccessories = [
    { id: 'tandem', name: 'Soft-Close Tandem Boxes (Set of 4)', price: 12000 },
    { id: 'cutlery', name: 'Integrated Acrylic Cutlery Tray', price: 2500 },
    { id: 'carousel', name: 'Corner Carousel Magic Storage', price: 15000 },
    { id: 'led', name: 'Integrated Profile Sensor LED Strips', price: 4500 },
    { id: 'tallunit', name: 'Premium 6-Layer Tall Pantry Unit', price: 28000 }
  ];

  const wardrobeAccessories = [
    { id: 'sensor-led', name: 'Auto Sensor LED Hanging Rods', price: 4000 },
    { id: 'jewelry', name: 'Concealed Velvet Drawer Organizer', price: 3500 },
    { id: 'mirror', name: 'Pull-out Soft-Close Dresser Mirror', price: 8500 },
    { id: 'trouser', name: 'Sliding Multipurpose Trouser Rack', price: 6000 }
  ];

  const handleAccessoryToggle = (accessoryId: string) => {
    if (selectedAccessories.includes(accessoryId)) {
      setSelectedAccessories(selectedAccessories.filter(id => id !== accessoryId));
    } else {
      setSelectedAccessories([...selectedAccessories, accessoryId]);
    }
  };

  // Cost Computation Algorithm (Indian Standard Rates)
  const computeQuote = () => {
    let basePrice = 0;
    let accessoriesCost = 0;
    let dimensionSummary = '';
    let layoutLabel = '';
    let materialLabel = '';

    if (itemType === 'kitchen') {
      // Running feet (RFT) estimation method
      let rft = 0;
      if (kitchenLayout === 'Straight') {
        rft = kitchenLength;
      } else if (kitchenLayout === 'L-Shaped') {
        rft = Number(kitchenLength) + Number(kitchenWidth) - 2; // Subtract overlap corner
      } else if (kitchenLayout === 'U-Shaped') {
        rft = Number(kitchenLength) + Number(kitchenWidth) * 2 - 4; // Subtract two overlap corners
      } else if (kitchenLayout === 'Island') {
        rft = Number(kitchenLength) + 5; // Island average length 5ft added
      }

      // Finish Multipliers (Rate per RFT in INR)
      let rftRate = 3200; // default glossy laminate
      if (kitchenFinish === 'Premium Acrylic') rftRate = 4800;
      if (kitchenFinish === 'Ultra PU Paint') rftRate = 6000;
      if (kitchenFinish === 'Soft-Touch Matte') rftRate = 3500;

      basePrice = rft * rftRate;
      dimensionSummary = `${kitchenLayout === 'Straight' || kitchenLayout === 'Island' ? `${kitchenLength} rft` : `${kitchenLength}ft x ${kitchenWidth}ft`}`;
      layoutLabel = `${kitchenLayout} Kitchen`;
      materialLabel = kitchenFinish;

      // Accessories cost accumulation
      selectedAccessories.forEach(id => {
        const item = kitchenAccessories.find(acc => acc.id === id);
        if (item) accessoriesCost += item.price;
      });

    } else {
      // Square feet (SQFT) estimation method
      const sqft = Number(wardrobeWidth) * Number(wardrobeHeight);
      
      // Style Multipliers (Rate per SQFT in INR)
      let sqftRate = 1200; // default swing
      if (wardrobeStyle === 'Sliding (Modern)') sqftRate = 1600;
      if (wardrobeStyle === 'Walk-In Closet') sqftRate = 2200;

      // Material adjustment
      let materialMultiplier = 1.0;
      if (wardrobeMaterial === 'Marine BWR Plywood') materialMultiplier = 1.15; // 15% increase for moisture proofing
      if (wardrobeMaterial === 'Textured Glass Accent') materialMultiplier = 1.35; // Glass adds heavy cost

      basePrice = sqft * sqftRate * materialMultiplier;
      dimensionSummary = `${wardrobeWidth}ft width x ${wardrobeHeight}ft height`;
      layoutLabel = `${wardrobeStyle} Wardrobe`;
      materialLabel = wardrobeMaterial;

      // Accessories cost
      selectedAccessories.forEach(id => {
        const item = wardrobeAccessories.find(acc => acc.id === id);
        if (item) accessoriesCost += item.price;
      });
    }

    // Include base installation charge (10% of carpentry work)
    const installationCost = basePrice * 0.08;
    const totalCost = Math.round(basePrice + accessoriesCost + installationCost);

    return {
      basePrice: Math.round(basePrice),
      accessoriesCost,
      installationCost: Math.round(installationCost),
      totalCost,
      dimensionSummary,
      layoutLabel,
      materialLabel
    };
  };

  const currentQuote = computeQuote();

  const resetForm = () => {
    setStep(1);
    setSelectedAccessories([]);
    setUserName('');
    setUserPhone('');
    setUserLocation('');
    setNewQuoteSaved(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userPhone || !userLocation) {
      alert('Please fill in all details to secure your quote!');
      return;
    }

    setIsSubmitting(true);

    // Simulate small API submit delay
    setTimeout(() => {
      const savedItem: SavedQuote = {
        id: 'Q-' + Math.floor(100000 + Math.random() * 900000),
        itemType,
        layout: currentQuote.layoutLabel,
        material: currentQuote.materialLabel,
        dimensions: currentQuote.dimensionSummary,
        totalCost: currentQuote.totalCost,
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        })
      };

      setSavedQuotes([savedItem, ...savedQuotes]);
      setNewQuoteSaved(savedItem);
      setIsSubmitting(false);
      setStep(4); // Move to thank you / receipt screen
    }, 900);
  };

  return (
    <section id="estimator" className="py-20 bg-cream-dark/20 scroll-mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-terracotta-soft text-terracotta rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>Transparent Pricing Matrix</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            Custom Cost Estimator
          </h2>
          <p className="text-sm text-stone-muted mt-2">
            Calculate instant estimated prices for your kitchen or wardrobe layout. Submit the configuration to freeze premium pricing for 30 days.
          </p>
        </div>

        {/* Main Interface Box */}
        <div className="bg-cream rounded-3xl card-shadow border border-terracotta/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* LEFT WIZARD CONTROLS (Col 1-7) */}
          <div className="p-6 sm:p-10 lg:col-span-7 border-b lg:border-b-0 lg:border-r border-cream-dark">
            
            {/* Steps breadcrumb indicator */}
            <div className="flex items-center space-x-2 mb-8">
              {[1, 2, 3].map((s) => (
                <React.Fragment key={s}>
                  <div className="flex items-center">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        step === s
                          ? 'bg-terracotta text-cream'
                          : step > s
                          ? 'bg-gold text-charcoal'
                          : 'bg-cream-dark text-stone-muted'
                      }`}
                    >
                      {s}
                    </span>
                    <span className="ml-2 text-xs font-bold text-charcoal hidden sm:inline">
                      {s === 1 ? 'Core Type & Layout' : s === 2 ? 'Material & Dimensions' : 'Luxury Add-ons'}
                    </span>
                  </div>
                  {s < 3 && <ChevronRight className="w-4 h-4 text-stone-muted hidden sm:inline" />}
                </React.Fragment>
              ))}
            </div>

            {/* STEP 1: ITEM TYPE & LAYOUT */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs uppercase font-bold tracking-wider text-stone-muted mb-3">
                    What are we designing?
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        setItemType('kitchen');
                        setSelectedAccessories([]);
                      }}
                      className={`p-4 rounded-xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between h-28 ${
                        itemType === 'kitchen'
                          ? 'border-terracotta bg-terracotta-soft/50 text-charcoal'
                          : 'border-cream-dark hover:border-gold bg-cream text-stone-muted'
                      }`}
                    >
                      <span className={`text-xs font-bold uppercase tracking-wider ${itemType === 'kitchen' ? 'text-terracotta' : 'text-stone-muted'}`}>
                        Modular Setup
                      </span>
                      <span className="font-serif text-lg font-bold text-charcoal block -mt-1">
                        Luxury Kitchen
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        setItemType('wardrobe');
                        setSelectedAccessories([]);
                      }}
                      className={`p-4 rounded-xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between h-28 ${
                        itemType === 'wardrobe'
                          ? 'border-terracotta bg-terracotta-soft/50 text-charcoal'
                          : 'border-cream-dark hover:border-gold bg-cream text-stone-muted'
                      }`}
                    >
                      <span className={`text-xs font-bold uppercase tracking-wider ${itemType === 'wardrobe' ? 'text-terracotta' : 'text-stone-muted'}`}>
                        Bespoke Wardrobe
                      </span>
                      <span className="font-serif text-lg font-bold text-charcoal block -mt-1">
                        Premium Closet
                      </span>
                    </button>
                  </div>
                </div>

                {/* Sub Options layout */}
                {itemType === 'kitchen' ? (
                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-stone-muted mb-3">
                      Select Kitchen Layout
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {['L-Shaped', 'U-Shaped', 'Straight', 'Island'].map((lay) => (
                        <button
                          key={lay}
                          onClick={() => setKitchenLayout(lay)}
                          className={`p-3 rounded-lg text-xs font-bold border cursor-pointer text-center transition-all ${
                            kitchenLayout === lay
                              ? 'border-terracotta bg-terracotta text-cream'
                              : 'border-cream-dark hover:border-gold bg-cream text-charcoal'
                          }`}
                        >
                          {lay} Kitchen
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-stone-muted mb-3">
                      Select Wardrobe Door Style
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {['Sliding (Modern)', 'Swing (Classic)', 'Walk-In Closet'].map((st) => (
                        <button
                          key={st}
                          onClick={() => setWardrobeStyle(st)}
                          className={`p-3 rounded-lg text-xs font-bold border cursor-pointer text-center transition-all ${
                            wardrobeStyle === st
                              ? 'border-terracotta bg-terracotta text-cream'
                              : 'border-cream-dark hover:border-gold bg-cream text-charcoal'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-6 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="bg-terracotta hover:bg-terracotta-dark text-cream font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg flex items-center space-x-2 shadow cursor-pointer"
                  >
                    <span>Next: Materials &amp; Sizes</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: MATERIAL & DIMENSIONS */}
            {step === 2 && (
              <div className="space-y-6">
                {/* Material Selection */}
                {itemType === 'kitchen' ? (
                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-stone-muted mb-3">
                      Select Premium Finish shutters
                    </label>
                    <div className="space-y-2.5">
                      {['Premium Acrylic', 'Soft-Touch Matte', 'Ultra PU Paint'].map((fin) => (
                        <button
                          key={fin}
                          onClick={() => setKitchenFinish(fin)}
                          className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                            kitchenFinish === fin
                              ? 'border-terracotta bg-terracotta-soft/30 text-charcoal'
                              : 'border-cream-dark hover:border-gold bg-cream text-stone-muted'
                          }`}
                        >
                          <div>
                            <span className="font-bold text-sm text-charcoal block">{fin}</span>
                            <span className="text-[10px] text-stone-muted">
                              {fin === 'Premium Acrylic' ? 'High glass, highly scratch resistant, modern look' : fin === 'Soft-Touch Matte' ? 'Elegant fingerprint-proof matte, clean subtle feel' : 'Seamless sprayed paint finish with custom color options'}
                            </span>
                          </div>
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${kitchenFinish === fin ? 'border-terracotta bg-terracotta' : 'border-stone-muted'}`}>
                            {kitchenFinish === fin && <span className="w-1.5 h-1.5 rounded-full bg-cream"></span>}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-stone-muted mb-3">
                      Select Wardrobe Core Materials
                    </label>
                    <div className="space-y-2.5">
                      {['Marine BWR Plywood', 'Premium Commercial Board', 'Textured Glass Accent'].map((mat) => (
                        <button
                          key={mat}
                          onClick={() => setWardrobeMaterial(mat)}
                          className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                            wardrobeMaterial === mat
                              ? 'border-terracotta bg-terracotta-soft/30 text-charcoal'
                              : 'border-cream-dark hover:border-gold bg-cream text-stone-muted'
                          }`}
                        >
                          <div>
                            <span className="font-bold text-sm text-charcoal block">{mat}</span>
                            <span className="text-[10px] text-stone-muted">
                              {mat === 'Marine BWR Plywood' ? 'Highly water resistant, 100% borer and termite proof' : mat === 'Premium Commercial Board' ? 'Economical, solid core structure' : 'Luxury tinted toughened glass panel doors with profile framing'}
                            </span>
                          </div>
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${wardrobeMaterial === mat ? 'border-terracotta bg-terracotta' : 'border-stone-muted'}`}>
                            {wardrobeMaterial === mat && <span className="w-1.5 h-1.5 rounded-full bg-cream"></span>}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Dimensions Selector Sliders */}
                <div>
                  <label className="block text-xs uppercase font-bold tracking-wider text-stone-muted mb-1">
                    Enter Layout Dimensions (in Feet)
                  </label>
                  <p className="text-[11px] text-stone-muted mb-4">Indian standard sizing averages about 8-9 feet ceilings.</p>

                  {itemType === 'kitchen' ? (
                    <div className="space-y-4 bg-cream-dark/30 p-4 rounded-xl border border-cream-dark">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-charcoal">Main Counter Length:</span>
                          <span className="text-sm font-bold text-terracotta font-mono">{kitchenLength} ft</span>
                        </div>
                        <input
                          type="range"
                          min="6"
                          max="24"
                          value={kitchenLength}
                          onChange={(e) => setKitchenLength(Number(e.target.value))}
                          className="w-full h-1.5 bg-cream-dark rounded-lg appearance-none cursor-pointer accent-terracotta"
                        />
                      </div>

                      {['L-Shaped', 'U-Shaped'].includes(kitchenLayout) && (
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-bold text-charcoal">Second Side Counter Length:</span>
                            <span className="text-sm font-bold text-terracotta font-mono">{kitchenWidth} ft</span>
                          </div>
                          <input
                            type="range"
                            min="5"
                            max="18"
                            value={kitchenWidth}
                            onChange={(e) => setKitchenWidth(Number(e.target.value))}
                            className="w-full h-1.5 bg-cream-dark rounded-lg appearance-none cursor-pointer accent-terracotta"
                          />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4 bg-cream-dark/30 p-4 rounded-xl border border-cream-dark">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-charcoal">Wardrobe Total Width:</span>
                          <span className="text-sm font-bold text-terracotta font-mono">{wardrobeWidth} ft</span>
                        </div>
                        <input
                          type="range"
                          min="4"
                          max="20"
                          value={wardrobeWidth}
                          onChange={(e) => setWardrobeWidth(Number(e.target.value))}
                          className="w-full h-1.5 bg-cream-dark rounded-lg appearance-none cursor-pointer accent-terracotta"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-charcoal">Wardrobe Total Height:</span>
                          <span className="text-sm font-bold text-terracotta font-mono">{wardrobeHeight} ft</span>
                        </div>
                        <input
                          type="range"
                          min="6"
                          max="11"
                          value={wardrobeHeight}
                          onChange={(e) => setWardrobeHeight(Number(e.target.value))}
                          className="w-full h-1.5 bg-cream-dark rounded-lg appearance-none cursor-pointer accent-terracotta"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Nav buttons */}
                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setStep(1)}
                    className="border border-cream-dark hover:border-gold text-charcoal font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg flex items-center space-x-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="bg-terracotta hover:bg-terracotta-dark text-cream font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg flex items-center space-x-2 shadow cursor-pointer"
                  >
                    <span>Next: Add Luxury hardware</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: LUXURY ACCESSORIES & CUSTOM FORM */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs uppercase font-bold tracking-wider text-stone-muted mb-3">
                    Add High-End Soft Close hardware
                  </label>
                  <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                    {(itemType === 'kitchen' ? kitchenAccessories : wardrobeAccessories).map((acc) => {
                      const isChecked = selectedAccessories.includes(acc.id);
                      return (
                        <div
                          key={acc.id}
                          onClick={() => handleAccessoryToggle(acc.id)}
                          className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                            isChecked
                              ? 'border-terracotta bg-terracotta-soft/30'
                              : 'border-cream-dark hover:border-gold bg-cream'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              readOnly
                              className="rounded border-cream-dark text-terracotta focus:ring-terracotta"
                            />
                            <div>
                              <span className="text-xs font-bold text-charcoal block">{acc.name}</span>
                              <span className="text-[10px] text-stone-muted">Increases workspace productivity</span>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-terracotta font-mono">
                            +₹{acc.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Inline Quote Locking Submission Form */}
                <form onSubmit={handleFormSubmit} className="pt-6 border-t border-cream-dark space-y-4">
                  <span className="block text-xs uppercase font-bold tracking-wider text-stone-muted">
                    Lock-In Your Estimated Cost
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-stone-muted" />
                      <input
                        type="text"
                        placeholder="Your Name"
                        required
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full bg-cream border border-cream-dark focus:border-terracotta rounded-lg py-2 pl-9 pr-4 text-xs font-medium focus:outline-none"
                      />
                    </div>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-3 w-4 h-4 text-stone-muted" />
                      <input
                        type="tel"
                        placeholder="WhatsApp / Phone Number"
                        required
                        value={userPhone}
                        onChange={(e) => setUserPhone(e.target.value)}
                        className="w-full bg-cream border border-cream-dark focus:border-terracotta rounded-lg py-2 pl-9 pr-4 text-xs font-medium focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-stone-muted" />
                    <input
                      type="text"
                      placeholder="Your Installation Location (e.g., West Sagarpur, Dwarka)"
                      required
                      value={userLocation}
                      onChange={(e) => setUserLocation(e.target.value)}
                      className="w-full bg-cream border border-cream-dark focus:border-terracotta rounded-lg py-2 pl-9 pr-4 text-xs font-medium focus:outline-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="border border-cream-dark text-charcoal font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg flex items-center space-x-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-terracotta hover:bg-terracotta-dark disabled:bg-stone-muted text-cream font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Securing Quote...' : 'Secure & Save Quote'}</span>
                      <CheckCircle className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* STEP 4: THANK YOU RECEIPT */}
            {step === 4 && (
              <div className="text-center py-6 space-y-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle className="w-8 h-8" />
                </div>
                
                <div>
                  <h3 className="font-serif text-2xl font-bold text-charcoal">Quote Secured Successfully!</h3>
                  <p className="text-xs text-stone-muted mt-1 max-w-sm mx-auto">
                    Hi {userName}, your pricing breakdown has been catalogued. Our Former Sleek designer will contact you at {userPhone} for a detailed on-site validation.
                  </p>
                </div>

                {/* Saved Receipt summary */}
                {newQuoteSaved && (
                  <div className="bg-cream-dark/30 p-5 rounded-2xl border border-dashed border-terracotta text-left space-y-2 max-w-md mx-auto">
                    <div className="flex justify-between text-xs font-bold text-stone-muted">
                      <span>Receipt ID:</span>
                      <span className="font-mono text-charcoal">{newQuoteSaved.id}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-stone-muted">
                      <span>Designed Item:</span>
                      <span className="text-charcoal">{newQuoteSaved.layout}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-stone-muted">
                      <span>Material selected:</span>
                      <span className="text-charcoal">{newQuoteSaved.material}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-stone-muted">
                      <span>Calculated Area:</span>
                      <span className="text-charcoal font-mono">{newQuoteSaved.dimensions}</span>
                    </div>
                    <div className="h-px bg-cream-dark/80 my-2"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-charcoal">Guaranteed Total:</span>
                      <span className="text-lg font-bold text-terracotta font-mono">
                        ₹{newQuoteSaved.totalCost.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                )}

                <div className="pt-4 flex justify-center space-x-3">
                  <button
                    onClick={resetForm}
                    className="border border-cream-dark hover:border-gold text-charcoal font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg flex items-center space-x-2 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Calculate Another</span>
                  </button>
                  <a
                    href="#contact"
                    className="bg-terracotta hover:bg-terracotta-dark text-cream font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg flex items-center space-x-2 shadow cursor-pointer"
                  >
                    <span>View Map Location</span>
                  </a>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT LIVE COST PREVIEW PANEL (Col 8-12) */}
          <div className="p-6 sm:p-10 lg:col-span-5 bg-terracotta-soft/50 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-terracotta block">live estimate summary</span>
                <h4 className="font-serif text-xl font-bold text-charcoal mt-0.5">Real-time Pricing Details</h4>
              </div>

              {/* Line breakdown list */}
              <div className="space-y-3.5 pt-4 border-t border-cream-dark/60">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-charcoal">Layout:</span>
                  <span className="text-stone-muted font-medium">{currentQuote.layoutLabel}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-charcoal">Material / Finish:</span>
                  <span className="text-stone-muted font-medium">{currentQuote.materialLabel}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-charcoal">Calculated Area:</span>
                  <span className="text-stone-muted font-mono">{currentQuote.dimensionSummary}</span>
                </div>

                <div className="h-px bg-cream-dark/60 my-2"></div>

                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-charcoal">Basic Carpentry Work:</span>
                  <span className="text-stone-muted font-mono">₹{currentQuote.basePrice.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-charcoal">Luxury Accessories:</span>
                  <span className="text-stone-muted font-mono">₹{currentQuote.accessoriesCost.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-charcoal">Professional Installation:</span>
                  <span className="text-stone-muted font-mono">₹{currentQuote.installationCost.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Total Footer Banner */}
            <div className="mt-8 pt-6 border-t border-cream-dark/60 text-left space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-muted">Estimated Total:</span>
                <span className="text-2xl sm:text-3xl font-bold text-terracotta font-mono">
                  ₹{currentQuote.totalCost.toLocaleString('en-IN')}*
                </span>
              </div>
              <p className="text-[10px] text-stone-muted leading-tight">
                *Approximate cost based on baseline factory rates. Final pricing subject to final on-site physical measurement validation and wood thickness.
              </p>
            </div>

          </div>

        </div>

        {/* Saved Quotes Table (If any exist) */}
        {savedQuotes.length > 0 && (
          <div className="mt-8 bg-cream p-5 rounded-2xl border border-cream-dark shadow-md">
            <h4 className="font-serif text-sm font-bold text-charcoal mb-3">Your Secured Estimates ({savedQuotes.length})</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-cream-dark text-stone-muted">
                    <th className="pb-2 font-bold uppercase tracking-wider">Quote ID</th>
                    <th className="pb-2 font-bold uppercase tracking-wider">Item Details</th>
                    <th className="pb-2 font-bold uppercase tracking-wider">Dimensions</th>
                    <th className="pb-2 font-bold uppercase tracking-wider">Created Date</th>
                    <th className="pb-2 font-bold uppercase tracking-wider text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-dark/50">
                  {savedQuotes.map((q) => (
                    <tr key={q.id}>
                      <td className="py-2.5 font-mono font-bold text-charcoal">{q.id}</td>
                      <td className="py-2.5">{q.layout} ({q.material})</td>
                      <td className="py-2.5 font-mono text-stone-muted">{q.dimensions}</td>
                      <td className="py-2.5 text-stone-muted">{q.date}</td>
                      <td className="py-2.5 text-right font-bold text-terracotta">₹{q.totalCost.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
