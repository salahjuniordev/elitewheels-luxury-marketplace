import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, Share2, MapPin, Gauge, Fuel, Zap, Calendar, 
  ChevronLeft, ChevronRight, Phone, Mail, MessageCircle,
  Calculator, CheckCircle2, ShieldCheck, ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { CARS } from '../data/cars';
import { formatPrice, formatMileage, cn } from '../lib/utils';
import CarCard from '../components/CarCard';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function CarDetails() {
  const { id } = useParams();
  const car = CARS.find(c => c.id === id);
  const [loanAmount, setLoanAmount] = useState(car?.price || 0);
  const [downPayment, setDownPayment] = useState(car ? car.price * 0.2 : 0);
  const [interestRate, setInterestRate] = useState(7.5);
  const [loanTerm, setLoanTerm] = useState(60);

  const monthlyPayment = useMemo(() => {
    const principal = loanAmount - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    if (monthlyRate === 0) return principal / loanTerm;
    return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -loanTerm));
  }, [loanAmount, downPayment, interestRate, loanTerm]);

  if (!car) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center pt-32">
        <h2 className="text-white text-3xl font-medium mb-4">Vehicle not found</h2>
        <Link to="/inventory" className="text-white border-b border-white/20 pb-1">Return to Inventory</Link>
      </div>
    );
  }

  const similarCars = CARS.filter(c => c.brand === car.brand && c.id !== car.id).slice(0, 3);

  return (
    <div className="bg-[#050505] min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/inventory" className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors text-sm">
            <ChevronLeft className="w-4 h-4" />
            Back to Catalog
          </Link>
          <span className="text-white/10">/</span>
          <span className="text-gray-300 text-sm">{car.brand} {car.model}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content (Left) */}
          <div className="lg:col-span-2 space-y-12">
            {/* Gallery */}
            <div className="space-y-4">
              <div className="rounded-3xl overflow-hidden glass-panel aspect-[16/9]">
                <Swiper
                  modules={[Navigation, Pagination]}
                  navigation
                  pagination={{ clickable: true }}
                  className="w-full h-full"
                >
                  {car.images.map((img, i) => (
                    <SwiperSlide key={i}>
                      <img src={img} alt={`${car.model} view ${i}`} className="w-full h-full object-cover grayscale-[0.1]" referrerPolicy="no-referrer" />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {car.images.slice(0, 4).map((img, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden glass-panel border border-white/5 hover:border-blue-500/50 transition-all cursor-pointer">
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover opacity-60 hover:opacity-100" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>

            {/* Title & Stats */}
            <div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-[2px] w-6 bg-blue-500" />
                    <span className="text-blue-500 text-[10px] font-bold uppercase tracking-widest">{car.brand} Heritage</span>
                  </div>
                  <h1 className="text-white text-5xl md:text-7xl font-bold tracking-tighter mb-4">{car.model}</h1>
                  <div className="flex items-center gap-4 text-gray-500 text-sm">
                    <span className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-sm text-[10px] uppercase font-bold tracking-widest">{car.year} Model</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {car.location}</span>
                    <span className="flex items-center gap-1 font-bold text-white uppercase tracking-[0.2em] text-[10px]">{car.transmission}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Asset Value</span>
                  <span className="text-4xl md:text-6xl font-bold text-white tracking-tighter">{formatPrice(car.price)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-white/5">
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Mileage</p>
                  <p className="text-white font-medium flex items-center gap-2"><Gauge className="w-4 h-4 text-zinc-600" /> {formatMileage(car.mileage)}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Fuel Type</p>
                  <p className="text-white font-medium flex items-center gap-2"><Fuel className="w-4 h-4 text-zinc-600" /> {car.fuelType}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Registration</p>
                  <p className="text-white font-medium flex items-center gap-2"><Calendar className="w-4 h-4 text-zinc-600" /> {car.year}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Owners</p>
                  <p className="text-white font-medium flex items-center gap-2"><Users className="w-4 h-4 text-zinc-600" /> 1st Private</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <h3 className="text-white text-2xl font-medium tracking-tight">Overview</h3>
              <p className="text-zinc-400 font-light leading-relaxed text-lg max-w-3xl">
                {car.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {car.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-zinc-300">
                    <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm font-light">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Financing Tool (UI only) */}
            <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-black">
                  <Calculator className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white text-xl font-medium">Financing Calculator</h3>
                  <p className="text-zinc-500 text-sm">Estimate your monthly luxury investment.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Down Payment</label>
                      <span className="text-sm text-white">{formatPrice(downPayment)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max={car.price} 
                      value={downPayment}
                      onChange={(e) => setDownPayment(Number(e.target.value))}
                      className="w-full accent-white" 
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Loan Term (Months)</label>
                      <span className="text-sm text-white">{loanTerm} mo</span>
                    </div>
                    <div className="flex gap-2">
                       {[12, 24, 36, 48, 60].map(term => (
                         <button 
                           key={term}
                           onClick={() => setLoanTerm(term)}
                           className={cn("flex-grow py-2 rounded-lg text-xs font-bold border transition-all", loanTerm === term ? "bg-white border-white text-black" : "border-white/10 text-zinc-500 ")}
                         >
                           {term}
                         </button>
                       ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-2xl p-8 flex flex-col justify-center items-center text-center">
                  <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] mb-2">Estimated Payment</p>
                  <h4 className="text-white text-5xl font-semibold tracking-tighter mb-4">
                    {formatPrice(Math.round(monthlyPayment))}<span className="text-xl text-zinc-600">/mo</span>
                  </h4>
                  <p className="text-zinc-600 text-xs font-light max-w-[200px]">
                    *Self-calculated estimate based on {interestRate}% APR. Subject to standard approval.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Sidebar (Right) */}
          <div className="space-y-8">
            <div className="sticky top-32 space-y-8">
              {/* Actions Card */}
              <div className="bg-white rounded-3xl p-8 space-y-6 shadow-2xl shadow-white/5">
                <div className="space-y-4">
                   <button className="w-full bg-black text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-zinc-800 transition-all flex items-center justify-center gap-3">
                     Contact Seller
                     <ArrowRight className="w-4 h-4" />
                   </button>
                   <button className="w-full border border-black/10 text-black py-4 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-black/5 transition-all flex items-center justify-center gap-3">
                     <MessageCircle className="w-4 h-4" />
                     WhatsApp Enquiry
                   </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-zinc-50 hover:bg-zinc-100 transition-all">
                     <Heart className="w-5 h-5 text-zinc-400" />
                     <span className="text-[10px] font-bold uppercase text-zinc-500 tracking-tighter">Save Car</span>
                  </button>
                  <button className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-zinc-50 hover:bg-zinc-100 transition-all">
                     <Share2 className="w-5 h-5 text-zinc-400" />
                     <span className="text-[10px] font-bold uppercase text-zinc-500 tracking-tighter">Share Car</span>
                  </button>
                </div>
              </div>

              {/* Seller Info */}
              <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <img src={car.seller.image} alt={car.seller.name} className="w-14 h-14 rounded-full border border-white/10" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="text-white font-medium">{car.seller.name}</h4>
                    <div className="flex items-center gap-1 text-yellow-500 text-xs mt-1">
                      <Star className="w-3 h-3 fill-yellow-500" />
                      <span>{car.seller.rating} Certified Dealer</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3 text-zinc-400 text-sm">
                    <Phone className="w-4 h-4" /> {car.seller.phone}
                  </div>
                  <div className="flex items-center gap-3 text-zinc-400 text-sm">
                    <Mail className="w-4 h-4" /> {car.seller.email}
                  </div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-white" />
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-tight">
                    EliteVerified™ Protection Active for this listing
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Vehicles */}
        {similarCars.length > 0 && (
          <div className="mt-32 space-y-12">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-white text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Recommendation</span>
                <h2 className="text-white text-4xl font-medium tracking-tighter">Similar Masterpieces</h2>
              </div>
              <Link to="/inventory" className="text-zinc-500 text-sm hover:text-white transition-colors">See all {car.brand} assets</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {similarCars.map(c => <CarCard key={c.id} car={c} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
