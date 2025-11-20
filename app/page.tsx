'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Heart, MapPin, Calendar, PlayCircle, ArrowRight, 
  Clock, CheckCircle2, Users, Music, Coffee, ChevronRight, Mail 
} from 'lucide-react';
import Hero3D from './components/Hero3D';

// --- UTILITIES ---

// Reveal animation component
const Reveal = ({ children, delay = 0, width = "100%" }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: [0.25, 0.25, 0, 1] }}
    style={{ width }}
  >
    {children}
  </motion.div>
);

// Countdown Timer Component
const ServiceCountdown = () => {
  // Placeholder for Next Sunday logic
  return (
    <div className="flex gap-4 text-center justify-center mt-8">
      {['03', '12', '45'].map((num, i) => (
        <div key={i} className="flex flex-col">
          <span className="text-3xl md:text-5xl font-bold text-white font-mono bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20">
            {num}
          </span>
          <span className="text-xs text-gray-400 mt-2 uppercase tracking-widest">
            {['Hours', 'Minutes', 'Seconds'][i]}
          </span>
        </div>
      ))}
    </div>
  );
};

// --- SECTIONS ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
            <span className="text-slate-900 font-bold text-lg">G</span>
          </div>
          <span className="text-xl font-serif font-bold text-white tracking-wide">HOSPITAL CHAPEL</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {['I\'m New', 'Ministries', 'Sermons', 'Events'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-sm font-medium text-gray-300 hover:text-amber-400 transition">
              {item}
            </a>
          ))}
          <button className="bg-white text-slate-900 px-5 py-2.5 rounded-full text-sm font-bold hover:bg-amber-400 transition hover:scale-105 transform">
            Plan a Visit
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {['I\'m New', 'Ministries', 'Sermons', 'Events', 'Give'].map((item) => (
                <a key={item} href="#" className="text-lg text-gray-300 hover:text-white font-medium">{item}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* 3D Scene Background */}
      <Hero3D />

      {/* Gradient Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 via-transparent to-slate-900 z-0" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-bold tracking-widest uppercase mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            Live Service Starts Soon
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight drop-shadow-2xl">
            Hope for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
              The Future
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.4}>
          <p className="text-lg md:text-xl text-gray-200 mt-6 max-w-2xl mx-auto font-light leading-relaxed">
            Welcome to a community where you can belong before you believe. 
            Experience authentic worship, relevant teaching, and real connection.
          </p>
        </Reveal>

        <Reveal delay={0.6}>
          <ServiceCountdown />
        </Reveal>

        <Reveal delay={0.8}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <button className="group bg-amber-500 hover:bg-amber-400 text-slate-900 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] flex items-center justify-center gap-2">
              Watch Live <PlayCircle className="w-5 h-5 group-hover:scale-110 transition" />
            </button>
            <button className="px-8 py-4 rounded-full border border-white/30 bg-white/5 backdrop-blur text-white font-bold hover:bg-white hover:text-slate-900 transition flex items-center justify-center gap-2">
              I'm New Here <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 text-gray-400 flex flex-col items-center gap-2 text-xs uppercase tracking-widest"
      >
        Scroll to Explore
        <div className="w-[1px] h-12 bg-gradient-to-b from-amber-500 to-transparent"></div>
      </motion.div>
    </section>
  );
};

const WelcomeGrid = () => {
  const features = [
    { icon: Users, title: "Community", desc: "Life is better together. Join a small group." },
    { icon: Music, title: "Worship", desc: "Contemporary, spirit-filled worship experience." },
    { icon: Coffee, title: "Fellowship", desc: "Free coffee and conversation after every service." },
    { icon: CheckCircle2, title: "Kids & Youth", desc: "Safe, fun environments for your children." },
  ];

  return (
    <section className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <h2 className="text-amber-500 font-bold tracking-widest text-sm mb-2 uppercase">Our Heart & Soul</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
              Not just a building. <br/>We are a <span className="italic text-amber-400">family</span>.
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              We believe church shouldn't be boring or judgmental. It should be the highlight of your week. 
              Whether you've been a Christian for years or are just exploring faith, you have a place here.
            </p>
            <button className="text-white border-b border-amber-500 pb-1 hover:text-amber-400 transition flex items-center gap-2">
              Read our full Statement of Faith <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <Reveal delay={i * 0.1} key={i}>
                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-amber-500/50 transition group hover:bg-slate-800">
                  <f.icon className="w-10 h-10 text-amber-500 mb-4 group-hover:scale-110 transition" />
                  <h4 className="text-xl font-bold text-white mb-2">{f.title}</h4>
                  <p className="text-gray-400 text-sm">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SermonsSlider = () => (
  <section id="sermons" className="py-24 bg-slate-950 border-t border-slate-900">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-end mb-12">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-serif text-white font-bold">Latest Messages</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <button className="hidden md:flex items-center gap-2 text-amber-400 font-bold hover:text-white transition">
            View Full Archive <ArrowRight className="w-5 h-5" />
          </button>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((item, i) => (
          <Reveal delay={i * 0.2} key={i}>
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-video mb-4 border border-slate-800">
                {/* Image Placeholder */}
                <div className="absolute inset-0 bg-slate-800 group-hover:scale-105 transition duration-700">
                    {/* In production, use next/image here */}
                    <div className={`w-full h-full opacity-60 bg-cover bg-center`} style={{backgroundImage: `url('https://images.unsplash.com/photo-1510936111840-65e151ad71bb?auto=format&fit=crop&w=800&q=80')`}}></div>
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition">
                    <PlayCircle className="w-8 h-8 text-white fill-white" />
                  </div>
                </div>
                <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">
                  45:20
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition">Walking Through Fire</h3>
              <p className="text-gray-500 text-sm mt-1">Pastor Michael • Series: Unshakeable</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const Ministries = () => {
    const cards = [
        { title: "Grace Kids", img: "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=800&q=80" },
        { title: "Youth United", img: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=800&q=80" },
        { title: "Outreach", img: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80" },
        { title: "Small Groups", img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80" }
    ];

    return (
        <section id="ministries" className="py-24 bg-slate-900 overflow-hidden">
             <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
                <Reveal>
                    <h2 className="text-4xl font-serif font-bold text-white">Ministries for Every Age</h2>
                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Find your place to grow, serve, and connect.</p>
                </Reveal>
             </div>
             
             {/* Horizontal Scroll Container */}
             <div className="flex overflow-x-auto gap-6 pb-8 px-6 no-scrollbar snap-x">
                 {cards.map((card, i) => (
                     <motion.div 
                        key={i}
                        className="min-w-[280px] md:min-w-[350px] h-[450px] rounded-3xl relative overflow-hidden group snap-center cursor-pointer"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                     >
                         <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${card.img})` }} />
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                         <div className="absolute bottom-0 left-0 p-8">
                             <h3 className="text-2xl font-bold text-white mb-2 translate-y-0 group-hover:-translate-y-2 transition">{card.title}</h3>
                             <div className="h-1 w-10 bg-amber-500 group-hover:w-20 transition-all duration-300" />
                             <p className="text-gray-300 text-sm mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition duration-500 delay-100">
                                 Learn more about how we serve our community in this area.
                             </p>
                         </div>
                     </motion.div>
                 ))}
             </div>
        </section>
    );
};

const DonationSection = () => {
  return (
    <section id="give" className="py-24 relative">
      {/* Background Depth */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-8 md:p-16 shadow-2xl text-center">
          <Reveal>
            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-amber-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Generosity Changes Lives</h2>
            <p className="text-gray-400 mb-10 max-w-lg mx-auto">
              Your giving helps us continue our mission of reaching the lost and serving the broken.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
              {['$50', '$100', 'Other'].map((amt) => (
                <button key={amt} className="py-3 rounded-xl border border-slate-600 text-white font-bold hover:bg-amber-500 hover:border-amber-500 hover:text-slate-900 transition">
                  {amt}
                </button>
              ))}
            </div>
            <button className="w-full max-w-md bg-white text-slate-900 font-bold py-4 rounded-xl hover:bg-gray-200 transition shadow-lg">
              Give Securely Online
            </button>
            <p className="text-xs text-gray-500 mt-6 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" /> Secure 256-bit Encryption
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
      <div>
        <h3 className="text-2xl font-serif font-bold text-white mb-4">Hospital Chapel</h3>
        <p className="text-gray-500 text-sm">
          Sunday Service: 10:00 AM<br/>
          National Hospital

Central Business District

Abuja, Nigeria
        </p>
      </div>
      
      <div>
        <h4 className="text-white font-bold mb-4">Connect</h4>
        <ul className="space-y-2 text-sm text-gray-500">
          <li><a href="#" className="hover:text-amber-500 transition">Small Groups</a></li>
          <li><a href="#" className="hover:text-amber-500 transition">Serve Team</a></li>
          <li><a href="#" className="hover:text-amber-500 transition">Prayer Requests</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold mb-4">Resources</h4>
        <ul className="space-y-2 text-sm text-gray-500">
          <li><a href="#" className="hover:text-amber-500 transition">Sermon Archive</a></li>
          <li><a href="#" className="hover:text-amber-500 transition">Podcast</a></li>
          <li><a href="#" className="hover:text-amber-500 transition">RightNow Media</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold mb-4">Newsletter</h4>
        <div className="flex">
          <input type="email" placeholder="Email Address" className="bg-slate-900 border border-slate-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:border-amber-500 w-full" />
          <button className="bg-amber-500 px-3 rounded-r-lg hover:bg-amber-400 transition text-slate-900">
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 text-center border-t border-slate-900 pt-8">
      <p className="text-gray-600 text-xs">&copy; 2024 Grace Chapel. All Rights Reserved.</p>
    </div>
  </footer>
);

// --- MAIN PAGE LAYOUT ---

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 selection:bg-amber-500 selection:text-slate-900">
      <Navbar />
      <HeroSection />
      <WelcomeGrid />
      <Ministries />
      <SermonsSlider />
      
      {/* Plan Your Visit Banner */}
      <section className="py-20 bg-amber-500 text-slate-900">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-serif font-bold mb-2">Planning a visit?</h2>
            <p className="text-slate-800 font-medium">Let us know you're coming and we'll save you a seat!</p>
          </div>
          <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition shadow-xl">
            Schedule Your Visit
          </button>
        </div>
      </section>

      <DonationSection />
      <Footer />
    </main>
  );
}