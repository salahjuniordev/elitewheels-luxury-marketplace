import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, Upload, Plus, X, ArrowRight, ArrowLeft, 
  Car, Tag, MapPin, Gauge, Fuel, CheckCircle2, 
  ShieldAlert, Sparkles, LayoutPanelTop
} from 'lucide-react';
import { BRANDS, LOCATIONS } from '../data/cars';
import { cn } from '../lib/utils';

export default function SellCar() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    price: '',
    mileage: '',
    fuelType: '',
    transmission: 'Automatic',
    location: '',
    description: '',
    features: [] as string[]
  });
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const features = ['Panoramic Roof', 'Sunroof', 'Navigation', 'Heated Seats', 'Leather Seats', 'Bluetooth', 'Backup Camera', 'Apple CarPlay', 'Android Auto', 'Memory Seats'];

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const toggleFeature = (f: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(f) 
        ? prev.features.filter(x => x !== f) 
        : [...prev.features, f]
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newImages = Array.from(e.target.files).map(file => URL.createObjectURL(file));
      setImages(prev => [...prev, ...newImages]);
    }
  };

  const submitListing = () => {
    setIsSubmitted(true);
    // Mock interaction
    setTimeout(() => window.scrollTo(0, 0), 100);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-black pt-32 pb-20 flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-zinc-900 border border-white/5 rounded-[40px] p-12 text-center space-y-8"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full mx-auto flex items-center justify-center shadow-2xl shadow-green-500/20">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <div className="space-y-4">
            <h2 className="text-white text-3xl font-medium tracking-tight">Listing Submitted</h2>
            <p className="text-zinc-500 font-light">
              Your vehicle has been entered into the EliteWheels review queue. 
              One of our curators will contact you within 24 hours.
            </p>
          </div>
          <div className="flex flex-col gap-3">
             <button onClick={() => window.location.href = '/dashboard'} className="w-full bg-white text-black py-4 rounded-2xl font-bold uppercase tracking-widest text-sm">
               View Dashboard
             </button>
             <button onClick={() => setIsSubmitted(false)} className="w-full border border-white/10 text-zinc-400 py-4 rounded-2xl font-bold uppercase tracking-widest text-sm hover:text-white transition-all">
               List Another Asset
             </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Header */}
          <div className="flex justify-between items-center mb-16">
            <div>
              <h1 className="text-white text-6xl font-medium tracking-tighter mb-4 italic">Sell Your Masterpiece</h1>
              <p className="text-zinc-500 font-light">Reach the most exclusive collector base in the region.</p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
               {[1, 2, 3].map(s => (
                 <div key={s} className={cn("w-2.5 h-10 rounded-full transition-all duration-500", step >= s ? "bg-white" : "bg-white/10")} />
               ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Form Side */}
            <div className="lg:col-span-3 space-y-12">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2"><Car className="w-3 h-3" /> Brand</label>
                        <select 
                          value={formData.brand}
                          onChange={(e) => setFormData({...formData, brand: e.target.value})}
                          className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/20"
                        >
                          <option value="">Select Brand</option>
                          {BRANDS.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
                        </select>
                      </div>
                      <div className="space-y-4">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2"><Tag className="w-3 h-3" /> Model</label>
                        <input 
                          type="text"
                          placeholder="e.g. G63 AMG"
                          value={formData.model}
                          onChange={(e) => setFormData({...formData, model: e.target.value})}
                          className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/20"
                        />
                      </div>
                      <div className="space-y-4">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">Manufacture Year</label>
                        <input 
                          type="number"
                          placeholder="2024"
                          value={formData.year}
                          onChange={(e) => setFormData({...formData, year: e.target.value})}
                          className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/20"
                        />
                      </div>
                      <div className="space-y-4">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2"><MapPin className="w-3 h-3" /> Showroom Location</label>
                        <select 
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                          className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/20"
                        >
                          <option value="">Select City</option>
                          {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">Expected Price (USD)</label>
                        <input 
                          type="number"
                          placeholder="0.00"
                          value={formData.price}
                          onChange={(e) => setFormData({...formData, price: e.target.value})}
                          className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/20"
                        />
                      </div>
                      <div className="space-y-4">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2"><Gauge className="w-3 h-3" /> Mileage (km)</label>
                        <input 
                          type="number"
                          placeholder="0"
                          value={formData.mileage}
                          onChange={(e) => setFormData({...formData, mileage: e.target.value})}
                          className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/20"
                        />
                      </div>
                      <div className="space-y-4">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2"><Fuel className="w-3 h-3" /> Fuel Type</label>
                        <select 
                          value={formData.fuelType}
                          onChange={(e) => setFormData({...formData, fuelType: e.target.value})}
                          className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/20"
                        >
                          <option value="">Select Fuel</option>
                          <option value="Petrol">Petrol</option>
                          <option value="Diesel">Diesel</option>
                          <option value="Electric">Electric</option>
                          <option value="Hybrid">Hybrid</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Key Performance Features</label>
                       <div className="flex flex-wrap gap-2">
                         {features.map(f => (
                           <button
                            key={f}
                            onClick={() => toggleFeature(f)}
                            className={cn(
                              "px-4 py-2 rounded-xl text-xs font-medium border transition-all",
                              formData.features.includes(f) ? "bg-white border-white text-black" : "bg-transparent border-white/10 text-zinc-500"
                            )}
                           >
                            {f}
                           </button>
                         ))}
                       </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-8"
                  >
                    <div className="space-y-4">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Gallery & Assets</label>
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                         {images.map((img, i) => (
                           <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group">
                              <img src={img} className="w-full h-full object-cover" />
                              <button onClick={() => setImages(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-2 right-2 w-6 h-6 bg-black/50 text-white rounded-full flex items-center justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                                <X className="w-3 h-3" />
                              </button>
                           </div>
                         ))}
                         <label className="aspect-square rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-white/5 hover:border-white/30 transition-all text-zinc-600 hover:text-white">
                            <Upload className="w-6 h-6" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Upload Image</span>
                            <input type="file" multiple onChange={handleImageUpload} className="hidden" />
                         </label>
                       </div>
                    </div>
                    
                    <div className="space-y-4">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Expert Description</label>
                       <textarea 
                        rows={6}
                        placeholder="Detail the provenance, condition, and unique characteristics..."
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/20 resize-none font-light"
                       />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="pt-8 flex items-center justify-between border-t border-white/5">
                {step > 1 ? (
                  <button onClick={handleBack} className="flex items-center gap-2 text-zinc-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all">
                    <ArrowLeft className="w-4 h-4" /> Go Back
                  </button>
                ) : <div />}

                {step < 3 ? (
                  <button onClick={handleNext} className="bg-white text-black px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center gap-3 hover:translate-x-1 transition-all">
                    Next Section
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button onClick={submitListing} className="bg-white text-black px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center gap-3 hover:scale-105 transition-all">
                    Publish Listing
                    <Sparkles className="w-4 h-4 fill-black" />
                  </button>
                )}
              </div>
            </div>

            {/* Preview Side */}
            <div className="lg:col-span-2">
               <div className="sticky top-32 space-y-6">
                 <div className="flex items-center gap-2 mb-4">
                   <LayoutPanelTop className="w-4 h-4 text-zinc-500" />
                   <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">Live Preview</span>
                 </div>
                 
                 <div className="bg-zinc-900/50 rounded-[32px] p-2 border border-white/5 opacity-80 pointer-events-none scale-95 origin-top">
                    {/* Mock Card Preview */}
                    <div className="aspect-[4/3] rounded-[24px] bg-zinc-800 flex items-center justify-center text-zinc-700 overflow-hidden">
                       {images.length > 0 ? (
                         <img src={images[0]} className="w-full h-full object-cover" />
                       ) : <Camera className="w-12 h-12" />}
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="flex justify-between items-start">
                         <div>
                            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.2em] mb-1">{formData.brand || 'MANUFACTURER'}</p>
                            <h3 className="text-white text-lg font-medium">{formData.model || 'MODEL NAME'}</h3>
                         </div>
                         <p className="text-white font-semibold">${formData.price || '0.00'}</p>
                      </div>
                      <div className="flex gap-4 pt-4 border-t border-white/5">
                        <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] uppercase font-bold tracking-tighter">
                          <Gauge className="w-3 h-3" /> {formData.mileage || '0'} KM
                        </div>
                        <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] uppercase font-bold tracking-tighter">
                          <MapPin className="w-3 h-3" /> {formData.location || 'CAMEROON'}
                        </div>
                      </div>
                    </div>
                 </div>

                 <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-3">
                       <ShieldAlert className="w-5 h-5 text-white/40" />
                       <h5 className="text-white text-xs font-bold uppercase tracking-widest">Listing Requirements</h5>
                    </div>
                    <ul className="space-y-2">
                       <li className="text-[11px] text-zinc-500 font-light flex items-start gap-2">
                         <span className="w-1.5 h-1.5 rounded-full bg-white/20 mt-1 flex-shrink-0" />
                         Professional imagery required for public catalog.
                       </li>
                       <li className="text-[11px] text-zinc-500 font-light flex items-start gap-2">
                         <span className="w-1.5 h-1.5 rounded-full bg-white/20 mt-1 flex-shrink-0" />
                         EliteWheels curates every listing for quality.
                       </li>
                    </ul>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
