import React from 'react';
import { FiTrendingUp, FiSettings, FiHeart, FiShield } from 'react-icons/fi';

const AboutUs = () => {
  return (
    <div className="bg-white">
      
      {/* Hero Banner Section */}
      <section className="relative h-[40vh] bg-neutral-900 overflow-hidden flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200')] bg-cover bg-center opacity-30"></div>
        <div className="relative text-center space-y-3 px-4">
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-wider">Our Story</h1>
          <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto uppercase tracking-widest font-semibold text-accent">Aura.Co Premium Apparel Since 2018</p>
        </div>
      </section>

      {/* Brand History */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="font-display font-extrabold text-2xl uppercase tracking-wider text-gray-800">Redefining Everyday Essentials</h2>
          <p className="text-xs text-gray-500 leading-relaxed">
            Founded in 2018, AURA.CO was born out of a simple desire: to make clean, premium apparel accessible without compromising on manufacturing transparency or sustainability. We believe that your wardrobe should consist of pieces that stand the test of time, both in design and durability.
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            Every thread, seam, and button is selected with careful intention. We work alongside state-of-the-art textile mills and factories to deliver high-quality cuts that fit effortlessly into modern life. From our organic cotton tees to our heavy wool coats, we focus on material integrity above all else.
          </p>
        </div>
        <div className="h-96 bg-neutral-100 overflow-hidden shadow-md">
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800" alt="About us apparel" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-neutral-50 py-20 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-lg uppercase tracking-wider text-gray-800">Our Mission</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              To construct a modern, mindful apparel collection that inspires self-expression, respects manufacturing environments, and eliminates fast-fashion waste by crafting timeless clothing built to last.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-lg uppercase tracking-wider text-gray-800">Our Vision</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              To become a global leader in high-end minimalist design, setting new standards for eco-friendly fabrics and carbon-neutral distribution channels while maintaining clean typography and elegant cuts.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values / Why Choose Us */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display font-extrabold text-2xl uppercase tracking-wider mb-16">Why Choose Us</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          
          <div className="space-y-3 flex flex-col items-center">
            <div className="p-4 bg-neutral-50 border border-gray-100 rounded-full text-accent shadow-sm">
              <FiTrendingUp className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-sm">Timeless Styles</h4>
            <p className="text-[11px] text-gray-500 max-w-xs leading-relaxed">Designed to bypass temporary fashion trends, keeping your styles relevant across decades.</p>
          </div>

          <div className="space-y-3 flex flex-col items-center">
            <div className="p-4 bg-neutral-50 border border-gray-100 rounded-full text-accent shadow-sm">
              <FiSettings className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-sm">Organic Fabric</h4>
            <p className="text-[11px] text-gray-500 max-w-xs leading-relaxed">We utilize organically sourced cotton, mohair-wool blends, and premium linen for breathability.</p>
          </div>

          <div className="space-y-3 flex flex-col items-center">
            <div className="p-4 bg-neutral-50 border border-gray-100 rounded-full text-accent shadow-sm">
              <FiHeart className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-sm">Conscious Making</h4>
            <p className="text-[11px] text-gray-500 max-w-xs leading-relaxed">Our factories provide fair wages, clean workspaces, and limit wastewater releases into nature.</p>
          </div>

          <div className="space-y-3 flex flex-col items-center">
            <div className="p-4 bg-neutral-50 border border-gray-100 rounded-full text-accent shadow-sm">
              <FiShield className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-sm">Genuine Trust</h4>
            <p className="text-[11px] text-gray-500 max-w-xs leading-relaxed">Fully backed by our 30-day money-back guarantee, card protection, and responsive support.</p>
          </div>

        </div>
      </section>

      {/* Team Members */}
      <section className="bg-neutral-50 py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <h2 className="font-display font-extrabold text-2xl uppercase tracking-wider">Our Creative Team</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="h-80 bg-neutral-200 overflow-hidden grayscale hover:grayscale-0 transition-all shadow-sm">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500" alt="Founder" className="w-full h-full object-cover" />
              </div>
              <h4 className="font-display font-bold text-sm text-gray-800">Helena Carter</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Founder & Creative Lead</p>
            </div>

            <div className="space-y-3">
              <div className="h-80 bg-neutral-200 overflow-hidden grayscale hover:grayscale-0 transition-all shadow-sm">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500" alt="Designer" className="w-full h-full object-cover" />
              </div>
              <h4 className="font-display font-bold text-sm text-gray-800">Marcus Sterling</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Head of Menswear Design</p>
            </div>

            <div className="space-y-3">
              <div className="h-80 bg-neutral-200 overflow-hidden grayscale hover:grayscale-0 transition-all shadow-sm">
                <img src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500" alt="Supply Chain" className="w-full h-full object-cover" />
              </div>
              <h4 className="font-display font-bold text-sm text-gray-800">Sophia Martinez</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Sourcing & Sustainability Director</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;
