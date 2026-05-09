import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import { ArrowRight, Search, Star, ShieldCheck, Zap, TrendingUp, Users } from 'lucide-react';
import { CARS, BRANDS } from '../data/cars';
import CarCard from '../components/CarCard';

// Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

export default function Home() {
  const featuredCars = CARS.filter(car => car.isPremium).slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="absolute inset-0 w-full h-full -z-10"
        >
          {featuredCars.map((car) => (
            <SwiperSlide key={car.id}>
              <div className="relative w-full h-full">
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-full object-cover scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[2px] w-12 bg-blue-500" />
              <span className="text-blue-500 text-xs font-bold uppercase tracking-[0.3em]">Premium Automotive Marketplace</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-[0.9] tracking-tighter">
              Redefining Luxury <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-gray-500 italic">In Every Mile.</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl font-light mb-10 max-w-lg leading-relaxed">
              Access Cameroon's most exclusive collection of high-performance vehicles. 
              Verified provenance, white-glove service, seamless delivery.
            </p>
            
            <div className="glass-panel p-2 rounded-2xl flex flex-col sm:flex-row items-center gap-2 max-w-xl shadow-2xl mb-10">
              <div className="flex-1 px-4 py-2 w-full sm:w-auto">
                <div className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Location</div>
                <div className="text-sm font-semibold">Yaoundé, Cameroon</div>
              </div>
              <div className="hidden sm:block w-px h-8 bg-white/10" />
              <div className="flex-1 px-4 py-2 w-full sm:w-auto">
                <div className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Category</div>
                <div className="text-sm font-semibold">Exotic, SUV, Sedan</div>
              </div>
              <Link
                to="/inventory"
                className="w-full sm:w-auto px-8 py-4 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition-colors text-center text-sm uppercase tracking-widest"
              >
                Search
              </Link>
            </div>

            <div className="flex items-center gap-6">
              <button className="text-sm font-bold text-blue-500 hover:text-blue-400 transition-colors uppercase tracking-widest">View Heritage</button>
              <div className="w-px h-4 bg-white/10" />
              <button className="text-sm font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Private Collection</button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <span className="text-zinc-500 text-[10px] uppercase tracking-[0.4em] rotate-90 translate-y-8">Scroll</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </section>

      {/* Brands Marquee */}
      <section className="py-20 bg-black border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-white text-3xl font-medium tracking-tight mb-2">Heritage Brands</h2>
            <p className="text-zinc-500 text-sm font-light">Partnering with the world's most prestigious manufacturers.</p>
          </div>
          <Link to="/inventory" className="text-white text-sm font-medium border-b border-white/20 pb-1 hover:border-white transition-all">
            View All
          </Link>
        </div>
        
        <div className="flex overflow-hidden group">
          <div className="flex animate-marquee group-hover:pause gap-20 items-center">
            {[...BRANDS, ...BRANDS].map((brand, i) => (
              <div key={i} className="flex flex-col items-center gap-4 opacity-40 hover:opacity-100 transition-opacity">
                <img src={brand.logo} alt={brand.name} className="w-12 h-12 invert" />
                <span className="text-[10px] text-white uppercase tracking-widest font-bold">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="max-w-2xl">
             <span className="text-blue-500 text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Hand-picked Excellence</span>
             <h2 className="text-white text-5xl md:text-6xl font-bold tracking-tighter mb-4">Featured <span className="text-gray-500">Inventory</span></h2>
             <p className="text-gray-500 font-light leading-relaxed max-w-lg">
               Masterpieces representing the pinnacle of luxury and engineering. 
               Verified provenance, seamless delivery.
             </p>
          </div>
          <Link
            to="/inventory"
            className="group flex items-center gap-2 text-white font-bold text-sm tracking-widest uppercase hover:text-blue-500 transition-colors"
          >
            Explore Catalog
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Vehicles Sold', value: '1.2k+', icon: TrendingUp },
              { label: 'Happy Clients', value: '450+', icon: Users },
              { label: 'Premium Listings', value: '85+', icon: Star },
              { label: 'Secure Delivery', value: '100%', icon: ShieldCheck },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-4"
              >
                 <stat.icon className="w-8 h-8 text-white/40 mx-auto" strokeWidth={1} />
                 <h3 className="text-5xl font-medium text-white tracking-tighter">{stat.value}</h3>
                 <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-zinc-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <span className="text-white text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Testimonials</span>
              <h2 className="text-white text-5xl font-medium tracking-tighter leading-tight mb-8">
                What our distinguished <br />
                clients are saying.
              </h2>
              <div className="space-y-12">
                {[
                  { name: 'Jean Pierre M.', role: 'CEO, Horizon Logistics', content: 'EliteWheels provided a truly bespoke experience. Finding the G63 I wanted was effortless, and the delivery to Douala was professional and timely.' },
                  { name: 'Dr. Sarah K.', role: 'Neurologist', content: 'The level of transparency and luxury in their service is unmatched in Cameroon. I am thrilled with my Range Rover Autobiography.' }
                ].map((testimonial, i) => (
                  <div key={i} className="border-l-2 border-white/10 pl-8 space-y-4">
                    <p className="text-zinc-400 italic text-lg leading-relaxed">"{testimonial.content}"</p>
                    <div>
                      <h4 className="text-white font-bold text-sm tracking-wide">{testimonial.name}</h4>
                      <p className="text-zinc-600 text-xs uppercase tracking-widest mt-1">{testimonial.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full md:w-1/2 relative h-[600px] rounded-3xl overflow-hidden group">
               <img 
                 src="https://images.unsplash.com/photo-1514316440246-b6772569c80b?auto=format&fit=crop&q=80&w=1000" 
                 alt="Luxury lifestyle"
                 className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
               <div className="absolute bottom-12 left-12">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black mb-6">
                    <Zap className="w-8 h-8 fill-black" />
                  </div>
                  <h3 className="text-white text-3xl font-medium tracking-tighter">Elite Loyalty Program</h3>
                  <p className="text-zinc-400 text-sm mt-3 font-light max-w-xs">Join our exclusive program for early access to the world's most sought-after cars.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 bg-black overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-white text-5xl md:text-6xl font-medium tracking-tighter mb-8 italic">Stay ahead of the curve.</h2>
          <p className="text-zinc-500 text-lg font-light mb-12 leading-relaxed">
            Be the first to know about new arrivals, private sales, and automotive news in the luxury segment.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow bg-white/5 border border-white/10 rounded-full px-8 py-5 text-white focus:outline-none focus:border-white/40 transition-all"
            />
            <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-zinc-200 transition-all whitespace-nowrap">
              Join Circle
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
