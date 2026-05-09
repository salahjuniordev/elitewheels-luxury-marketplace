import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Gauge, Fuel, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Car } from '../data/cars';
import { formatPrice, formatMileage, cn } from '../lib/utils';

interface CarCardProps {
  car: Car;
  viewType?: 'grid' | 'list';
}

export default function CarCard({ car, viewType = 'grid' }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative glass-panel car-card-gradient rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all duration-500",
        viewType === 'list' ? 'flex flex-col md:flex-row' : 'flex flex-col'
      )}
    >
      {/* Image Section */}
      <div className={cn(
        "relative overflow-hidden",
        viewType === 'list' ? 'md:w-1/3 h-64 md:h-auto' : 'aspect-[4/3]'
      )}>
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {car.isPremium && (
            <div className="bg-blue-600/20 backdrop-blur-md border border-blue-500/30 text-blue-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">
              Featured Listing
            </div>
          )}
          <div className="bg-black/40 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">
            {car.year}
          </div>
        </div>

        {/* Favorite Button */}
        <button className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-blue-500 hover:border-blue-500/50 transition-all">
          <Heart className="w-4 h-4" />
        </button>
        
        {/* Overlay on hover */}
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 hidden md:block">
           <Link 
            to={`/car/${car.id}`}
            className="w-full bg-blue-600 text-white text-center block py-3 rounded-xl font-bold text-sm tracking-tight hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
           >
            Explore Asset
           </Link>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-blue-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{car.brand}</h3>
            <h2 className="text-white text-xl font-bold tracking-tight">
              {car.model}
            </h2>
          </div>
          <div className="text-right">
            <span className="text-white text-xl font-bold tracking-tighter">
              {formatPrice(car.price)}
            </span>
          </div>
        </div>

        <p className="text-zinc-500 text-sm line-clamp-2 mb-6 font-light leading-relaxed">
          {car.description}
        </p>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 mt-auto">
          <div className="flex items-center gap-2 text-zinc-400">
            <Gauge className="w-4 h-4" />
            <span className="text-xs font-light">{formatMileage(car.mileage)}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <Fuel className="w-4 h-4" />
            <span className="text-xs font-light">{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <MapPin className="w-4 h-4" />
            <span className="text-xs font-light">{car.location}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <Zap className="w-4 h-4" />
            <span className="text-xs font-light">{car.transmission}</span>
          </div>
        </div>

        {/* Mobile View Button */}
        <div className="mt-6 md:hidden">
          <Link 
            to={`/car/${car.id}`}
            className="w-full border border-white/10 text-white text-center block py-3 rounded-xl font-bold text-sm tracking-tight hover:bg-white/5 transition-all"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
