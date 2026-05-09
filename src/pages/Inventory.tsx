import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ChevronDown, LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { CARS, LOCATIONS } from '../data/cars';
import CarCard from '../components/CarCard';
import { cn } from '../lib/utils';

export default function Inventory() {
  const [search, setSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedFuel, setSelectedFuel] = useState('All');
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sortBy, setSortBy] = useState('Newest First');

  const brands = useMemo(() => ['All', ...new Set(CARS.map(c => c.brand))], []);
  const fuelTypes = ['All', 'Petrol', 'Diesel', 'Electric', 'Hybrid'];

  const filteredCars = useMemo(() => {
    return CARS.filter(car => {
      const matchSearch = (car.brand + ' ' + car.model).toLowerCase().includes(search.toLowerCase());
      const matchBrand = selectedBrand === 'All' || car.brand === selectedBrand;
      const matchLocation = selectedLocation === 'All' || car.location === selectedLocation;
      const matchFuel = selectedFuel === 'All' || car.fuelType === selectedFuel;
      return matchSearch && matchBrand && matchLocation && matchFuel;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      if (sortBy === 'Year: Newest') return b.year - a.year;
      return 0; // Default
    });
  }, [search, selectedBrand, selectedLocation, selectedFuel, sortBy]);

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-blue-500" />
              <span className="text-blue-500 text-[10px] font-bold uppercase tracking-[0.3em]">The Collection</span>
            </div>
            <h1 className="text-white text-6xl font-bold tracking-tighter mb-4">Inventory</h1>
            <p className="text-gray-500 font-light text-lg">
              Explore our unrivaled collection of high-performance and luxury vehicles. 
              {filteredCars.length} models available.
            </p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex glass-panel rounded-full p-1 border border-white/5">
              <button 
                onClick={() => setViewType('grid')}
                className={cn("p-2 rounded-full transition-all", viewType === 'grid' ? "bg-white text-black" : "text-gray-500")}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewType('list')}
                className={cn("p-2 rounded-full transition-all", viewType === 'list' ? "bg-white text-black" : "text-gray-500")}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden flex-grow bg-blue-600 text-white px-6 py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        <div className="flex gap-12">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden md:block w-72 space-y-10">
            {/* Search */}
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Quick Search</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Brand, model..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full glass-panel rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
            </div>

            {/* Brands */}
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Manufacturers</label>
              <div className="flex flex-wrap gap-2">
                {brands.map(brand => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-xs font-bold border transition-all uppercase tracking-tighter",
                      selectedBrand === brand 
                        ? "bg-blue-600 border-blue-600 text-white" 
                        : "glass-panel border-white/5 text-gray-400 hover:border-white/20"
                    )}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Regional Showroom</label>
              <div className="space-y-2">
                {['All', ...LOCATIONS].map(loc => (
                  <button
                    key={loc}
                    onClick={() => setSelectedLocation(loc)}
                    className={cn(
                      "w-full text-left px-4 py-2 rounded-lg text-sm transition-all",
                      selectedLocation === loc ? "bg-white/10 text-white font-medium" : "text-zinc-500 hover:text-white"
                    )}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Sort By</label>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none appearance-none"
              >
                <option>Newest First</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Year: Newest</option>
              </select>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-grow">
            {filteredCars.length > 0 ? (
              <div className={cn(
                "grid gap-8",
                viewType === 'grid' ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
              )}>
                {filteredCars.map((car) => (
                  <CarCard key={car.id} car={car} viewType={viewType} />
                ))}
              </div>
            ) : (
              <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 text-zinc-700" />
                </div>
                <div>
                  <h3 className="text-white text-xl font-medium">No results found</h3>
                  <p className="text-zinc-500 font-light mt-2">Try adjusting your filters or searching for something else.</p>
                </div>
                <button 
                  onClick={() => {
                    setSelectedBrand('All');
                    setSelectedLocation('All');
                    setSelectedFuel('All');
                    setSearch('');
                  }}
                  className="text-white border-b border-white/20 pb-1 hover:border-white transition-all text-sm uppercase tracking-widest font-bold"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 h-full w-full max-w-sm bg-zinc-950 z-[70] p-8 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-white text-2xl font-medium">Filters</h3>
                <button onClick={() => setIsSidebarOpen(false)} className="text-zinc-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-10">
                 {/* Re-use desktop filter components or logic here */}
                 <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Quick Search</label>
                  <input 
                    type="text" 
                    placeholder="Brand, model..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-white/30"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Manufacturers</label>
                  <div className="flex flex-wrap gap-2">
                    {brands.map(brand => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(brand)}
                        className={cn(
                          "px-4 py-2 rounded-full text-xs font-medium border transition-all",
                          selectedBrand === brand ? "bg-white border-white text-black" : "bg-transparent border-white/10 text-zinc-400"
                        )}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-10">
                  <button 
                    onClick={() => setIsSidebarOpen(false)}
                    className="w-full bg-white text-black py-4 rounded-xl font-bold uppercase tracking-widest"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
