import React from 'react'
import { useOutletContext } from 'react-router-dom'

export default function AboutPage() {
  const { siteText } = useOutletContext()
  const text = siteText?.about_text || 'We work directly with property landlords, private investors, and commercial partners to structure high-yield property deals.'

  return (
    <div className="relative w-full min-h-[90vh] flex flex-col justify-center py-20 overflow-hidden">
      {/* Balanced Blurred Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80" 
          alt="Office background" 
          className="w-full h-full object-cover filter blur-[2px] scale-105 opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-moss/95 via-moss/70 to-moss/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        <div className="text-center mb-12">
          <div className="text-brass font-bold uppercase tracking-[0.2em] text-sm mb-4 inline-block px-4 py-1.5 border border-brass/30 rounded-full backdrop-blur-md bg-white/10 shadow-[0_0_15px_rgba(191,152,80,0.2)]">About Us</div>
          <h1 className="text-4xl md:text-5xl font-display text-white font-bold drop-shadow-xl">Who We Are</h1>
        </div>

        <div className="bg-white/95 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center gap-10 md:gap-16 transform transition-all hover:scale-[1.01] duration-500">
          <div className="flex-shrink-0 w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-[0_10px_30px_rgba(13,40,30,0.15)]">
            <img src="/assets/photos/owner.jpg" alt="Founder & Principal Director" className="w-full h-full object-cover" onError={(e) => e.target.src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <span className="text-sm tracking-[0.15em] uppercase text-brass font-bold mb-3 block">Founder & Principal Director</span>
            <h3 className="text-3xl md:text-4xl font-display text-moss font-bold mb-6">RentForge Ventures Ltd</h3>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">{text}</p>
            <address className="not-italic text-moss font-medium border-l-4 border-brass pl-4 py-1 text-[15px]">
              Mitcham, Surrey CR4 4GG, United Kingdom
            </address>
          </div>
        </div>
      </div>
    </div>
  )
}
