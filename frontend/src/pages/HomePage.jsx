import React from 'react'
import { Link, useOutletContext } from 'react-router-dom'

export default function HomePage() {
  const { siteText } = useOutletContext()

  return (
    <div>
      <Hero siteText={siteText} />
      <AudienceSplit />
      <ServicesSection />
    </div>
  )
}

function Hero({ siteText }) {
  const heading = siteText.hero_heading
  const subtext = siteText.hero_subtext

  return (
    <div className="relative w-full overflow-hidden min-h-[85vh] flex items-center justify-center">
      {/* Blurred Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80" 
          alt="Luxury property background" 
          className="w-full h-full object-cover filter blur-[2px] scale-105"
        />
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-moss/90 via-moss/80 to-moss/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 flex flex-col items-center md:items-start text-center md:text-left">
        <div className="text-brass font-bold uppercase tracking-[0.2em] text-sm md:text-xs mb-6 px-4 py-1.5 border border-brass/30 rounded-full inline-block backdrop-blur-md bg-white/5 shadow-[0_0_15px_rgba(191,152,80,0.1)]">
          Property Deal Sourcing & Management
        </div>
        <h1 className="text-5xl md:text-7xl font-display text-white font-bold mb-6 max-w-4xl leading-[1.1] drop-shadow-lg">
          {heading}
        </h1>
        <p className="text-lg md:text-xl text-paper/90 max-w-2xl mb-10 leading-relaxed font-light drop-shadow-md">
          {subtext}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link to="/rentals" className="bg-brass text-moss py-4 px-8 rounded-full font-bold hover:bg-white hover:text-moss shadow-[0_4px_20px_rgba(191,152,80,0.4)] hover:shadow-[0_8px_30px_rgba(255,255,255,0.5)] hover:-translate-y-1 transition-all duration-300 text-center text-[15px]">
            Browse Rentals
          </Link>
          <Link to="/list-your-property" className="bg-white/10 backdrop-blur-md text-white border border-white/20 py-4 px-8 rounded-full font-semibold hover:bg-white/20 hover:border-white/40 shadow-lg hover:-translate-y-1 transition-all duration-300 text-center text-[15px]">
            Landlords: Get Guaranteed Rent
          </Link>
          <Link to="/investor-deals" className="bg-white/10 backdrop-blur-md text-white border border-white/20 py-4 px-8 rounded-full font-semibold hover:bg-white/20 hover:border-white/40 shadow-lg hover:-translate-y-1 transition-all duration-300 text-center text-[15px]">
            Investors: View Pipeline
          </Link>
        </div>
      </div>
      
      {/* Decorative gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-paper to-transparent z-10 pointer-events-none"></div>
    </div>
  )
}

function AudienceSplit() {
  return (
    <div className="py-20 relative z-10 bg-paper">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Tenants Card */}
        <Link to="/rentals" className="group bg-white rounded-2xl border border-line shadow-sm hover:shadow-2xl hover:border-brass/40 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2">
          <div className="h-48 w-full overflow-hidden relative">
            <div className="absolute inset-0 bg-moss/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80" alt="Tenant in a modern apartment" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="p-8 flex flex-col flex-1 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brass/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-brass mb-4">For Tenants</span>
            <h3 className="text-3xl font-display text-moss mb-3">Looking to Rent?</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">Browse our quality, fully managed rental properties available across South London & Surrey.</p>
            <span className="text-moss font-semibold text-sm group-hover:text-brass transition-colors">Browse Available Properties →</span>
          </div>
        </Link>
        
        {/* Landlords Card (Highlight) */}
        <Link to="/list-your-property" className="group bg-gradient-to-b from-white to-brass/5 rounded-2xl border border-brass shadow-md hover:shadow-2xl hover:shadow-brass/20 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-brass z-20"></div>
          <div className="h-48 w-full overflow-hidden relative">
            <div className="absolute inset-0 bg-brass/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80" alt="Landlord keys" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="p-8 flex flex-col flex-1 relative">
            <span className="text-xs font-bold uppercase tracking-widest text-brass mb-4">For Landlords</span>
            <h3 className="text-3xl font-display text-moss mb-3">Have a Property?</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">Get guaranteed fixed monthly rent with zero void periods and 100% hands-off property management.</p>
            <span className="text-moss font-semibold text-sm group-hover:text-brass transition-colors">Submit Property for Guaranteed Rent →</span>
          </div>
        </Link>
        
        {/* Investors Card */}
        <Link to="/investor-deals" className="group bg-white rounded-2xl border border-line shadow-sm hover:shadow-2xl hover:border-brass/40 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2">
          <div className="h-48 w-full overflow-hidden relative">
            <div className="absolute inset-0 bg-moss/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Commercial property investment" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="p-8 flex flex-col flex-1 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brass/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-brass mb-4">For Investors</span>
            <h3 className="text-3xl font-display text-moss mb-3">Looking for Deals?</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">Access high-yield commercial joint ventures and turnkey pre-vetted property deal packages.</p>
            <span className="text-moss font-semibold text-sm group-hover:text-brass transition-colors">View Investor Deal Pipeline →</span>
          </div>
        </Link>
        
      </div>
    </div>
  )
}

function ServicesSection() {
  const items = [
    {
      title: 'Rent-to-Rent (For Landlords)',
      desc: 'We lease your property on a long-term fixed rent contract with guaranteed monthly income, zero void periods, and complete management.',
      link: '/list-your-property',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Commercial JVs (For Capital Partners)',
      desc: 'Partner your investment capital with our commercial deal expertise. We co-structure high-margin commercial opportunities and split profits on transparent terms.',
      link: '/investor-deals',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Deal Packages (For Property Investors)',
      desc: 'Access turnkey, pre-vetted property investment opportunities ready for action. Fully packaged below-market-value (BMV) deals without sourcing legwork.',
      link: '/investor-deals',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80'
    },
  ]

  return (
    <div className="py-24 bg-white relative z-10" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-brass font-bold uppercase tracking-widest text-sm mb-4">Service Lines</div>
        <h2 className="text-4xl md:text-5xl font-display text-moss font-bold mb-16 max-w-2xl leading-tight">Three ways we create property value</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {items.map((item, i) => (
            <div className="group bg-paper rounded-2xl border border-line shadow-sm hover:shadow-xl hover:border-brass/30 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2" key={item.title}>
              <div className="h-56 w-full overflow-hidden relative">
                {/* Colorful gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-moss/80 via-moss/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10"></div>
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute bottom-4 left-6 z-20 font-display text-4xl text-white/90 font-bold drop-shadow-md">0{i + 1}</div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-display text-moss mb-4 font-bold">{item.title}</h3>
                <p className="text-gray-600 text-[15px] leading-relaxed mb-8 flex-1">{item.desc}</p>
                <Link to={item.link} className="text-moss font-bold text-sm tracking-wide group-hover:text-brass transition-colors mt-auto inline-flex items-center gap-2">
                  Explore Service 
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
