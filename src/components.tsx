import { motion } from 'motion/react';
import { Phone, Navigation, Clock, ShieldCheck, Star, ArrowRight, CheckCircle2, Zap, Wind, Key, Droplets, MapPin, Mail, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from './lib/utils';
import { SERVICES, ServiceInfo } from './constants';

// --- Shared Components ---

const Logo = () => (
  <Link to="/" className="flex items-center gap-3 group">
    <motion.div 
      whileHover={{ scale: 1.1, rotate: [-5, 5, 0] }}
      className="relative flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-brand-primary blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
      <div className="bg-gradient-to-br from-brand-primary to-brand-secondary p-2.5 rounded-2xl shadow-xl border border-white/20 relative z-10">
        <svg 
          viewBox="0 0 24 24" 
          className="w-8 h-8 text-white fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 2.12L19.5 12H17v8H7v-8H4.5L12 5.12zM10 12h4v5h-4v-5z" />
          <motion.circle 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            cx="12" cy="14.5" r="1.5" className="text-brand-light" 
          />
        </svg>
      </div>
    </motion.div>
    <div className="flex flex-col -gap-1">
      <span className="font-display font-black text-2xl tracking-tighter text-gray-900 leading-none">USA<span className="text-brand-primary">HOME</span></span>
      <span className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-primary/60">Services Elite</span>
    </div>
  </Link>
);

const FloatingCallButton = ({ phone }: { phone: string }) => {
  return (
    <motion.a
      href={`tel:${phone}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        y: [0, -12, 0]
      }}
      transition={{
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        },
        scale: { duration: 0.4 },
        opacity: { duration: 0.4 }
      }}
      whileHover={{ scale: 1.15, rotate: 12 }}
      whileTap={{ scale: 0.85 }}
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-brand-primary to-brand-secondary text-white rounded-full shadow-[0_15px_40px_rgba(21,128,61,0.5),inset_0_4px_8px_rgba(255,255,255,0.4)] flex items-center justify-center border-2 md:border-4 border-white/40 ring-1 ring-black/5 backdrop-blur-md group"
    >
      {/* 3D Glassy Reflection Overlay */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-white/40 pointer-events-none" />
      
      <div className="relative pointer-events-none z-10">
        <Phone className="w-6 h-6 md:w-10 md:h-10 fill-current drop-shadow-lg" />
      </div>

      {/* Button Bottom Highlight (Depth) */}
      <div className="absolute bottom-1 w-3/4 h-1 bg-black/20 blur-sm rounded-full" />
    </motion.a>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/#services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-40 glass border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Logo />
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium hover:text-brand-primary transition-colors",
                  pathname === link.path ? "text-brand-primary" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <a href="tel:+19783077866" className="btn-primary py-2 px-6 text-sm flex items-center gap-2">
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-600">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 px-4 py-6"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-gray-600"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300 py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="bg-white inline-block p-1 rounded-lg">
            <Logo />
          </div>
          <p className="text-sm leading-relaxed">
            Professional home services you can trust. Available 24/7 across the USA for all your Electrical, HVAC, Plumbing, and Locksmith needs.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Our Services</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/services/electrical" className="hover:text-brand-primary">Electrical Services</Link></li>
            <li><Link to="/services/hvac" className="hover:text-brand-primary">HVAC Solutions</Link></li>
            <li><Link to="/services/locksmith" className="hover:text-brand-primary">Locksmith Assistance</Link></li>
            <li><Link to="/services/plumbing" className="hover:text-brand-primary">Plumbing Repairs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/about" className="hover:text-brand-primary">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-brand-primary">Contact Us</Link></li>
            <li><Link to="/privacy" className="hover:text-brand-primary">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-brand-primary">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-primary" /> USA Main Operations</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-primary" /> +1 (978) 307-7866</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-brand-primary" /> contact@usahome.com</li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-gray-800 text-center text-xs">
        © 2026 USA Home Services. All rights reserved.
      </div>
    </div>
  </footer>
);

// --- Content Page Components ---

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-brand-light py-24 lg:py-32">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-primary/5 to-transparent pointer-events-none" />
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute -top-24 -right-24 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center relative">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-brand-primary/10 px-4 py-2 rounded-full shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-brand-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Trusted Across 50 States</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] text-gray-900 tracking-tighter">
            Premium Home <br /> <span className="text-brand-primary italic">Services</span> <br /> Simplified.
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed font-medium">
            Join 50k+ happy homeowners. Get instant dispatch for Electrical, HVAC, Locksmith, and Plumbing emergencies.
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-4">
            <button className="btn-primary px-8 lg:px-10 py-4 lg:py-5 text-lg lg:text-xl flex items-center justify-center gap-3 w-full sm:w-auto">
              Get Started <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6" />
            </button>
            <a href="tel:+19783077866" className="flex items-center gap-4 group bg-white/50 sm:bg-transparent p-4 sm:p-0 rounded-2xl border border-white sm:border-none">
              <div className="bg-white p-3 lg:p-4 rounded-full shadow-lg group-hover:bg-brand-primary group-hover:text-white transition-all">
                <Phone className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Call Specialist</span>
                <span className="text-lg lg:text-xl font-bold text-gray-900">+1 978 307 7866</span>
              </div>
            </a>
          </div>
          
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border-4 border-white shadow-sm" alt="User" />
              ))}
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border-4 border-white bg-brand-primary flex items-center justify-center text-white text-[10px] lg:text-xs font-bold shadow-sm">+5k</div>
            </div>
            <div className="text-xs lg:text-sm font-bold text-gray-500">
               <div className="flex items-center gap-1 text-yellow-500 mb-1 lg:mb-0">
                 <Star className="w-3 h-3 lg:w-4 lg:h-4 fill-current" /><Star className="w-3 h-3 lg:w-4 lg:h-4 fill-current" /><Star className="w-3 h-3 lg:w-4 lg:h-4 fill-current" /><Star className="w-3 h-3 lg:w-4 lg:h-4 fill-current" /><Star className="w-3 h-3 lg:w-4 lg:h-4 fill-current" />
               </div>
               4.9 Based on Google Reviews
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative grid grid-cols-2 gap-8"
        >
          {[
            { icon: <Zap className="w-12 h-12" />, bg: 'from-yellow-400 to-orange-500', label: 'Electrical', delay: 0 },
            { icon: <Wind className="w-12 h-12" />, bg: 'from-blue-400 to-cyan-500', label: 'HVAC', delay: 0.1 },
            { icon: <Key className="w-12 h-12" />, bg: 'from-brand-primary to-brand-secondary', label: 'Locksmith', delay: 0.2 },
            { icon: <Droplets className="w-12 h-12" />, bg: 'from-emerald-400 to-teal-600', label: 'Plumbing', delay: 0.3 },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ y: 0 }}
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 5, repeat: Infinity, delay: item.delay, ease: "easeInOut" }}
              whileHover={{ scale: 1.05, y: 0 }}
              className="relative p-0.5 rounded-[3rem] overflow-hidden group shadow-2xl"
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-20 blur-xl group-hover:opacity-40 transition-opacity", item.bg)} />
              <div className="bg-white/40 backdrop-blur-3xl rounded-[2.9rem] p-12 flex flex-col items-center justify-center gap-6 relative z-10 border border-white/50 shadow-inner group-hover:bg-white/60 transition-all">
                <motion.div 
                  className={cn("p-8 rounded-3xl bg-gradient-to-br text-white shadow-2xl relative overflow-hidden", item.bg)}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="absolute inset-0 bg-white/20 translate-x-full -skew-x-12 group-hover:translate-x-[-200%] transition-transform duration-1000" />
                  {item.icon}
                </motion.div>
                <span className="font-black text-2xl text-gray-900 tracking-tight uppercase">{item.label}</span>
                <div className="absolute bottom-4 text-[9px] font-black uppercase text-gray-400 tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-opacity">Premium Service</div>
              </div>
            </motion.div>
          ))}
          
          <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-brand-primary/20 to-transparent blur-[120px] rounded-full scale-125" />
        </motion.div>
      </div>
    </section>
  );
};

const ServiceSection = () => (
  <section id="services" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Our Core Specialties</h2>
        <p className="text-lg text-gray-600">We offer comprehensive solutions to keep your home safe, efficient, and comfortable.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {Object.values(SERVICES).map((service, i) => (
          <motion.div
            key={service.slug}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group p-8 rounded-3xl bg-gray-50 hover:bg-brand-primary transition-all duration-500 border border-transparent hover:border-brand-primary/20"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {service.icon === 'Zap' && <Zap className="text-brand-primary" />}
              {service.icon === 'Wind' && <Wind className="text-brand-primary" />}
              {service.icon === 'Key' && <Key className="text-brand-primary" />}
              {service.icon === 'Droplets' && <Droplets className="text-brand-primary" />}
            </div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{service.name}</h3>
            <p className="text-gray-600 mb-8 group-hover:text-green-50 transition-colors">{service.description}</p>
            <Link 
              to={`/services/${service.slug}`} 
              className="flex items-center gap-2 font-bold text-sm text-brand-primary group-hover:text-white"
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const WhyUs = () => (
  <section className="py-24 bg-brand-light">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="rounded-[3rem] overflow-hidden shadow-2xl"
        >
          <img src="https://picsum.photos/seed/service/800/600" alt="Home Repair" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </motion.div>
        <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[2rem] shadow-xl max-w-xs border border-brand-primary/10">
          <div className="flex items-center gap-4 mb-4">
             <div className="bg-brand-primary text-white p-2 rounded-lg"><ShieldCheck /></div>
             <span className="font-bold text-gray-900">Guaranteed Workmanship</span>
          </div>
          <p className="text-sm text-gray-600">Every repair we perform comes with a 100% satisfaction guarantee.</p>
        </div>
      </div>
      
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Why Choose <br /> USA Home Services?</h2>
          <p className="text-lg text-gray-600">We set the industry standard with our commitment to quality, speed, and transparency.</p>
        </div>

        <div className="grid gap-6">
          {[
            { title: 'Emergency Response', desc: 'Our technicians are ready to deploy 24/7.', icon: <Clock /> },
            { title: 'Verified Experts', desc: 'All specialists are background checked and certified.', icon: <ShieldCheck /> },
            { title: 'Upfront Pricing', desc: 'No hidden fees or surprise costs, ever.', icon: <Star /> },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 p-6 bg-white rounded-2xl hover:shadow-lg transition-shadow border border-transparent hover:border-brand-primary/10"
            >
              <div className="flex-shrink-0 w-14 h-14 bg-brand-primary/10 text-brand-primary rounded-xl flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold tracking-tight">Voices of Trust</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: "John Miller", text: "Fastest response time I've ever experienced. Had an electrical emergency and their team was here in 30 minutes!", rating: 5 },
          { name: "Sarah Davis", text: "Their HVAC maintenance was thorough and professional. My unit is running better than ever. Highly recommend!", rating: 5 },
          { name: "Robert Wilson", text: "Locked out at midnight. They arrived within 20 mins and got me in safely. True lifesavers!", rating: 5 },
        ].map((t, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-gray-50 border border-gray-100 italic relative"
          >
             <Star className="absolute top-8 right-8 text-yellow-500 w-5 h-5" />
             <p className="mb-6 text-gray-700 leading-relaxed">"{t.text}"</p>
             <div className="font-bold text-gray-900">— {t.name}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CallToAction = () => (
  <section className="py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-brand-primary rounded-[3rem] px-8 py-16 lg:py-24 text-center text-white relative overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0 bg-white/20 rounded-full blur-[120px] -translate-y-1/2" 
        />
        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
          <h2 className="text-5xl lg:text-6xl font-extrabold tracking-tighter">Ready to Get Started?</h2>
          <p className="text-xl text-green-50 max-w-xl mx-auto">Contact us today for a free estimate or emergency dispatch.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="tel:+19783077866" className="bg-white text-brand-primary font-bold py-4 px-10 rounded-full text-lg shadow-xl flex items-center gap-3">
              <Phone className="w-6 h-6" /> Call +1 978 307 7866
            </a>
            <button className="bg-brand-secondary text-white border-2 border-white/20 font-bold py-4 px-10 rounded-full text-lg shadow-lg">
              Book Online
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FAQ = () => (
  <section className="py-24 bg-gray-50">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center mb-16">Common Questions</h2>
      <div className="space-y-6">
        {[
          { q: "How fast is your response time?", a: "We typically arrive within 30-60 minutes for emergency calls." },
          { q: "Are your technicians certified?", a: "Yes, every technician is fully licensed, insured, and background checked." },
          { q: "Do you offer free estimates?", a: "Most of our standard services include a free over-the-phone consultation." },
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100">
            <h4 className="text-xl font-bold mb-4">{item.q}</h4>
            <p className="text-gray-600">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const StatsSection = () => (
  <section className="bg-gray-900 py-16 text-white text-center">
     <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
       {['500+ Technicians', '30+ States', '1M+ Repairs', 'Zero Hidden Fees'].map((stat, i) => (
         <div key={i} className="space-y-2">
            <div className="text-brand-primary"><CheckCircle2 className="mx-auto w-8 h-8" /></div>
            <div className="font-bold text-xl">{stat}</div>
         </div>
       ))}
     </div>
  </section>
);

const ServiceLandingPage = ({ service }: { service: ServiceInfo }) => {
  const isLocksmith = service.slug === 'locksmith';
  
  return (
    <div className="min-h-screen pt-20">
      <FloatingCallButton phone={service.secondaryPhone || service.phone} />
      
      {/* Advanced Video Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white text-gray-900">
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full">
           <video 
             autoPlay 
             muted 
             loop 
             playsInline 
             className="w-full h-full object-cover opacity-20 scale-110"
           >
             <source src={service.videoUrl} type="video/mp4" />
           </video>
           <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-white" />
           <div className="absolute inset-0 bg-brand-primary/5 mix-blend-overlay" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center space-y-16">
          <div className="space-y-8">
            <motion.div 
               initial={{ y: -20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               className="inline-flex items-center gap-4 bg-white/80 backdrop-blur-2xl border border-brand-primary/20 px-8 py-3 rounded-2xl shadow-xl"
            >
               <div className="relative flex h-3 w-3">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-primary"></span>
               </div>
               <span className="text-sm font-black uppercase tracking-[0.4em] text-brand-primary">Live Specialist Available</span>
            </motion.div>
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-2"
            >
              <h1 className="text-4xl md:text-7xl font-light tracking-tighter uppercase opacity-60 mb-2">
                Expert
              </h1>
              <div className="text-6xl md:text-8xl lg:text-[140px] font-black tracking-tighter uppercase leading-[0.8] py-2">
                 <span className="bg-clip-text text-transparent bg-gradient-to-b from-gray-900 to-gray-500">{service.name}</span>
              </div>
              <div className="inline-block bg-brand-primary text-white px-6 md:px-8 py-2 text-3xl md:text-6xl font-black italic tracking-tighter mt-4 shadow-2xl">
                24/7.
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-4xl mx-auto relative px-4 md:px-12 mt-8 md:mt-12"
            >
              <span className="absolute -top-6 md:-top-10 left-0 text-8xl md:text-[160px] font-serif text-brand-primary opacity-20 pointer-events-none">“</span>
              <p className="text-xl md:text-4xl font-light leading-snug text-gray-800 tracking-tight">
                 {service.longDescription}
              </p>
              <span className="absolute -bottom-16 md:-bottom-24 right-0 text-8xl md:text-[160px] font-serif text-brand-primary opacity-20 pointer-events-none">”</span>
            </motion.div>
          </div>

          <div className="flex flex-col items-center gap-12 pt-10">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="relative group w-full max-w-2xl px-2"
            >
              <div className="absolute inset-0 bg-brand-primary blur-[60px] opacity-10 group-hover:opacity-30 transition-opacity animate-pulse" />
              <a 
                href={`tel:${service.phone}`} 
                className="relative bg-gray-900 text-white font-black py-6 md:py-8 px-6 md:px-20 rounded-[2rem] md:rounded-[2.5rem] text-3xl md:text-6xl shadow-2xl flex items-center justify-center gap-4 md:gap-6 transition-all group-hover:scale-105 group-hover:rotate-1 border-4 border-white/10"
              >
                <div className="bg-brand-primary text-white p-3 md:p-5 rounded-2xl md:rounded-3xl shadow-inner">
                  <Phone className="w-8 h-8 md:w-12 md:h-12" />
                </div>
                <div className="flex flex-col items-start leading-none text-left">
                  <span className="text-[8px] md:text-xs uppercase tracking-[0.5em] text-gray-400 mb-2 md:mb-3 font-black">Dispatch Hotline</span>
                  <span className="tracking-tighter">{service.phone}</span>
                </div>
              </a>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap justify-center gap-x-12 gap-y-8 max-w-4xl"
            >
               {[
                 { label: 'ARRIVAL IN 15-30 MINS', icon: <Clock className="w-5 h-5 text-brand-primary" /> },
                 { label: 'FULLY INSURED & BONDED', icon: <ShieldCheck className="w-5 h-5 text-brand-primary" /> },
                 { label: 'LOCAL EXPERTS NEAR YOU', icon: <Navigation className="w-5 h-5 text-brand-primary" /> },
               ].map((marker, i) => (
                 <div key={i} className="flex items-center gap-4 bg-gray-50/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-gray-200 group hover:bg-white transition-all shadow-sm">
                    <div className="bg-brand-primary/10 p-2 rounded-xl group-hover:scale-110 transition-transform">{marker.icon}</div>
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-600 transition-colors">{marker.label}</span>
                 </div>
               ))}
            </motion.div>

            {isLocksmith && service.secondaryPhone && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="pt-12 flex flex-col items-center border-t border-gray-200 w-full max-w-md"
              >
                <div className="text-xs font-black text-brand-primary mb-4 tracking-[0.8em] uppercase flex items-center gap-3">
                   <div className="h-px w-8 bg-brand-primary/30" />
                   URGENT PRIORITY LINE
                   <div className="h-px w-8 bg-brand-primary/30" />
                </div>
                <a href={`tel:${service.secondaryPhone}`} className="text-3xl md:text-7xl font-black text-gray-900 hover:text-brand-primary transition-all transform hover:scale-110 tracking-tighter">
                  {service.secondaryPhone}
                </a>
              </motion.div>
            )}
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
           <div className="w-px h-24 bg-gradient-to-b from-brand-primary to-transparent" />
           <span className="text-[9px] font-black uppercase tracking-[1em] rotate-90 origin-left ml-2 text-gray-400">Services</span>
        </div>
      </section>

      {/* Advanced Benefits Content */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-16 md:gap-24 items-start">
           <div className="space-y-12 md:space-y-16 lg:sticky lg:top-32">
             <div className="space-y-6 md:space-y-8">
               <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-[0.9] tracking-tighter">
                  Professional <br /> {service.name} <br /> Done Right.
               </h2>
               <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
                  We don't just fix issues; we provide long-term peace of mind. Our {service.name.toLowerCase()} division is the highest rated in the country for a reason.
               </p>
             </div>
             
             <div className="grid gap-3 md:gap-4">
               {service.features.map((f, i) => (
                 <motion.div 
                   key={i} 
                   whileHover={{ x: 20 }}
                   className="flex items-center gap-4 md:gap-6 bg-gray-50/50 p-6 md:p-8 rounded-2xl md:rounded-[2rem] border border-gray-100/50 hover:bg-brand-light hover:border-brand-primary/20 transition-all"
                 >
                    <div className="bg-brand-primary text-white p-2 md:p-3 rounded-xl md:rounded-2xl shadow-lg shadow-brand-primary/20 shrink-0">
                      <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <span className="font-black text-lg md:text-2xl text-gray-800 tracking-tight">{f}</span>
                 </motion.div>
               ))}
             </div>

             <div className="p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] bg-gray-900 text-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-[80px] group-hover:bg-brand-primary/20 transition-all" />
               <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 relative z-10">Dispatch Center Live</h3>
               <p className="text-sm md:text-gray-400 mb-8 md:mb-10 relative z-10 leading-relaxed">System-wide status: <span className="text-brand-secondary font-bold">READY FOR DISPATCH</span>. Call now to secure the next available technician in your zip code.</p>
               <a href={`tel:${service.phone}`} className="inline-flex items-center gap-3 md:gap-4 text-brand-primary text-3xl md:text-4xl font-black hover:scale-105 transition-transform relative z-10">
                 <Phone className="w-8 h-8 md:w-10 md:h-10" /> {service.phone}
               </a>
             </div>
           </div>

           <div className="space-y-12">
             <motion.div 
               whileHover={{ scale: 1.02 }}
               className="rounded-[4rem] bg-white p-2 md:p-4 shadow-[0_50px_100px_rgba(0,0,0,0.08)] aspect-[4/5] relative group border-8 border-gray-50 overflow-hidden"
             >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-transparent to-brand-primary/5" />
                
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 4,
                      ease: "easeInOut"
                    }}
                    className="relative mb-12"
                  >
                    <div className="absolute inset-0 bg-brand-primary blur-3xl opacity-20" />
                    <div className="relative z-10 bg-white p-12 rounded-[3.5rem] shadow-2xl text-brand-primary border border-brand-primary/10">
                      {service.icon === 'Zap' && <Zap className="w-24 h-24 md:w-32 md:h-32" />}
                      {service.icon === 'Wind' && <Wind className="w-24 h-24 md:w-32 md:h-32" />}
                      {service.icon === 'Key' && <Key className="w-24 h-24 md:w-32 md:h-32" />}
                      {service.icon === 'Droplets' && <Droplets className="w-24 h-24 md:w-32 md:h-32" />}
                    </div>
                  </motion.div>
                  
                  <div className="space-y-3">
                    <div className="inline-block bg-brand-primary text-white px-6 py-1 rounded-full text-[10px] font-black tracking-[0.3em] uppercase mb-4 shadow-lg shadow-brand-primary/30">
                       Quality Verified
                    </div>
                    <h3 className="font-black text-3xl md:text-5xl text-gray-900 tracking-tighter uppercase leading-none">
                      {service.name} <br/> <span className="text-brand-primary">Elite</span>
                    </h3>
                    <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
                      Certified Specialized Service
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                   <div className="bg-gray-900 text-white p-4 rounded-2xl">
                      <ShieldCheck className="w-6 h-6" />
                   </div>
                   <div className="text-right">
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Seal No.</div>
                      <div className="font-black text-gray-900 tracking-tighter">USA-H-0{Math.floor(Math.random() * 999)}</div>
                   </div>
                </div>
             </motion.div>
             
             <div className="grid grid-cols-2 gap-4 md:gap-8">
               <div className="p-8 md:p-10 bg-brand-light rounded-3xl md:rounded-[3rem] border border-brand-primary/10 text-center">
                  <div className="text-3xl md:text-5xl font-black text-brand-primary mb-1 md:mb-2">99%</div>
                  <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-gray-500">First-Visit Fix</div>
               </div>
               <div className="p-8 md:p-10 bg-gray-50 rounded-3xl md:rounded-[3rem] border border-gray-100 text-center">
                  <div className="text-3xl md:text-5xl font-black text-gray-900 mb-1 md:mb-2">15k+</div>
                  <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-gray-500">Happy Clients</div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Advanced Trust Markers */}
      <section className="py-24 bg-gray-50 border-y border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center gap-12 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
           {['TRUSTPILOT', 'GOOGLE GUARANTEED', 'HOMEADVISOR', 'BBB ACCREDITED', 'ANGI LIST'].map(brand => (
             <span key={brand} className="text-2xl font-black tracking-tighter text-gray-900">{brand}</span>
           ))}
        </div>
      </section>

      <CallToAction />
    </div>
  );
};

const ProcessSection = () => (
  <section className="py-24 bg-white border-y border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-4xl font-bold mb-16">Our Simplified 3-Step Process</h2>
      <div className="grid md:grid-cols-3 gap-12">
        {[
          { step: '01', title: 'Schedule a Call', desc: 'Contact our 24/7 hotline and describe your emergency.' },
          { step: '02', title: 'Expert Dispatch', desc: 'The nearest certified specialist is sent to your location.' },
          { step: '03', title: 'Quality Repair', desc: 'Work is completed with a full satisfaction guarantee.' },
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="p-10 bg-gray-50 rounded-[3rem] relative"
          >
            <div className="text-5xl font-black text-brand-primary/10 mb-6">{item.step}</div>
            <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const EmergencyFeatures = () => (
  <section className="py-24 bg-brand-primary text-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 items-center gap-16">
      <div className="space-y-8">
        <h2 className="text-5xl font-black tracking-tighter">Emergency Home Help <br /> When You Need It Most.</h2>
        <p className="text-xl text-green-50">Burst pipes, electrical surges, or broken locks—we handle every urgency with precision and speed.</p>
        <div className="flex flex-col gap-4">
          {['Instant Dispatch System', 'Transparent Honest Pricing', 'Verified Safety Protocols'].map(f => (
            <div key={f} className="flex items-center gap-3 text-lg font-bold">
              <div className="bg-white/20 p-1 rounded-full"><CheckCircle2 className="w-5 h-5" /></div>
              {f}
            </div>
          ))}
        </div>
      </div>
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="bg-white/10 rounded-[3rem] p-12 backdrop-blur-xl border border-white/20 text-center"
      >
        <Phone className="w-20 h-20 mx-auto mb-8 animate-pulse text-brand-secondary" />
        <div className="text-4xl font-black mb-4">+1 978 307 7866</div>
        <div className="text-sm font-bold uppercase tracking-widest opacity-60">Emergency Hotline</div>
      </motion.div>
    </div>
  </section>
);

// --- Page Exports ---

export const HomePage = () => (
  <div>
    <Hero />
    <StatsSection />
    <ServiceSection />
    <ProcessSection />
    <WhyUs />
    <EmergencyFeatures />
    <Testimonials />
    <FAQ />
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6 tracking-tight">Nationwide Quality Coverage</h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">No matter where you are in the USA, our network of local experts is ready to serve you. We provide the same high standard of service from coast to coast with verified local technicians.</p>
          <div className="bg-gray-100 h-80 rounded-[3rem] flex flex-col items-center justify-center text-gray-400 gap-4 border-2 border-dashed border-gray-200">
             <MapPin className="w-12 h-12 text-brand-primary/40 animate-bounce" />
             <span className="font-bold tracking-widest text-sm uppercase">Mapping Local Experts...</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
           {['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego'].map(city => (
             <motion.div 
               key={city} 
               whileHover={{ x: 10, backgroundColor: '#f0fdf4' }}
               className="p-6 bg-white border border-gray-100 rounded-2xl font-bold text-gray-700 shadow-sm transition-colors"
             >
               {city}
             </motion.div>
           ))}
        </div>
      </div>
    </section>
    <CallToAction />
  </div>
);


export const AboutPage = () => (
  <div className="pt-20">
    <section className="py-24 bg-brand-light">
      <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
        <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-[0.9] text-gray-900">Dedicated to <br/><span className="text-brand-primary">Home Excellence.</span></h1>
        <p className="text-xl md:text-2xl text-gray-600 font-medium italic max-w-2xl mx-auto leading-relaxed">"Our vision is simple: to make every home in America a safer, more comfortable place, one repair at a time."</p>
      </div>
    </section>
    
    <section className="py-32 bg-white">
       <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
            <div className="rounded-[4rem] overflow-hidden shadow-2xl relative group h-[600px]">
               <img src="https://picsum.photos/seed/asghar-sherazi/1000/1200" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" alt="Asghar Sherazi - Founder" />
               <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />
               <div className="absolute bottom-12 left-12 text-white">
                  <div className="text-brand-primary font-black uppercase tracking-[0.3em] mb-2">Founder & CEO</div>
                  <div className="text-4xl font-black tracking-tighter">Asghar Sherazi</div>
               </div>
            </div>
            
            <div className="bg-gray-50 p-12 rounded-[3.5rem] border border-gray-100 flex items-center justify-between">
               <div>
                  <div className="text-3xl font-black text-gray-900 mb-1">12+ Years</div>
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Industry Leadership</div>
               </div>
               <div className="h-16 w-px bg-gray-200" />
               <div className="text-right">
                  <div className="text-3xl font-black text-gray-900 mb-1">50k+</div>
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Projects Completed</div>
               </div>
            </div>
          </div>

          <div className="space-y-10">
            <h2 className="text-5xl font-black text-gray-900 leading-tight tracking-tighter">The Vision of <br/> Asghar Sherazi</h2>
            <div className="space-y-8 text-xl text-gray-600 leading-relaxed text-justify">
              <p>USA Home Services wasn't built in a day. It was forged from the personal experiences of our founder, **Asghar Sherazi**, who recognized a profound lack of accountability in the domestic repair sector. Having faced the frustration of unreliable contractors himself, Asghar set out to create a platform that prioritizes the homeowner above all else. His philosophy is simple: when someone trusts you with their home, they are trusting you with their sanctuary.</p>
              
              <p>Under Asghar Sherazi's leadership, we have grown from a local pilot program into a nationwide force of elite technicians. We don't just "hire" contractors; we curate a community of masters. Every electrician, plumber, and HVAC specialist in our network undergoes a rigorous vetting process that includes technical skills testing, full background checks, and an alignment with our core values of honesty and transparency.</p>

              <p>Our commitment extends beyond just fixing a leak or restoring power. We believe in empowering homeowners through education. Our technicians take the time to explain the "why" behind every repair, ensuring that you have the knowledge to prevent future issues. This dedication to deep, meaningful service is what sets USA Home Services apart from the competition. We aren't just a service provider; we are your long-term partners in home preservation.</p>

              <p>As we look toward the future, Asghar Sherazi continues to push the boundaries of what is possible in the industry. From implementing AI-driven dispatch algorithms that reduce response times to under 15 minutes, to sustainability initiatives that promote energy-efficient home solutions, our mission remains evergreen. We are here to serve, to protect, and to lead with excellence, ensuring that the legacy of quality started by Asghar Sherazi endures for generations of homeowners to come.</p>
            </div>
            
            <div className="pt-12 grid grid-cols-2 gap-6">
              {['Vetted Pros', '24/7 Dispatch', 'Fair Pricing', 'Quality Guarantee'].map(tag => (
                <div key={tag} className="flex items-center gap-4 bg-brand-light p-6 rounded-3xl border border-brand-primary/10">
                   <CheckCircle2 className="text-brand-primary w-6 h-6" />
                   <span className="font-bold text-gray-900">{tag}</span>
                </div>
              ))}
            </div>
          </div>
       </div>
    </section>

    <section className="py-32 bg-gray-900 text-white overflow-hidden relative">
       <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary/5 blur-[120px]" />
       <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
             <div className="space-y-8">
                <h2 className="text-6xl font-black tracking-tighter leading-none">Built on <br /> <span className="text-brand-primary italic">Ubreakable Trust.</span></h2>
                <p className="text-2xl text-gray-400 font-light leading-relaxed">Our journey started with a single promise from **Asghar Sherazi**: "We will show up, we will do it right, and we will stand by our work." Thousands of successful repairs later, that promise is still the heartbeat of our company infrastructure.</p>
                <div className="flex items-center gap-6 pt-6">
                   <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
                      <Smile className="w-10 h-10 text-brand-primary" />
                   </div>
                   <div>
                      <div className="text-3xl font-black">99.9%</div>
                      <div className="text-sm font-bold uppercase tracking-widest text-gray-500">Customer Satisfaction</div>
                   </div>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Founded', val: '2014' },
                  { label: 'States', val: '50' },
                  { label: 'Team', val: '5k+' },
                  { label: 'Safety', val: 'A+' },
                ].map((stat, i) => (
                  <div key={i} className="p-12 bg-white/5 border border-white/10 rounded-[3rem] text-center backdrop-blur-sm group hover:bg-brand-primary/10 transition-all">
                     <div className="text-5xl font-black mb-2 group-hover:scale-110 transition-transform">{stat.val}</div>
                     <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">{stat.label}</div>
                  </div>
                ))}
             </div>
          </div>
       </div>
    </section>

    <CallToAction />
  </div>
);

export const ContactPage = () => (
  <div className="pt-40 pb-24 bg-brand-light/20">
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16">
      <div className="space-y-12">
        <div className="space-y-6">
          <h1 className="text-6xl font-black tracking-tight text-gray-900">Always On <br/> Call For You.</h1>
          <p className="text-xl text-gray-600 leading-relaxed">Whether it's a midnight lockout or a scheduled AC maintenance, we are ready to help. Our dispatch centers are operational 365 days a year across the United States.</p>
        </div>
        <div className="space-y-10">
          {[
            { icon: <Phone />, label: 'Dispatch Hotline', value: '+1 978 307 7866', sub: 'Available 24/7 for Emergencies' },
            { icon: <Mail />, label: 'Inquiries', value: 'contact@usahome.com', sub: 'Replies within 12 hours' },
            { icon: <MapPin />, label: 'Corporate Office', value: '123 Service Way, USA', sub: 'USA Main Operations' },
          ].map((c, i) => (
             <div key={i} className="flex gap-8 items-center bg-white p-6 rounded-3xl shadow-sm border border-brand-primary/5">
                <div className="w-20 h-20 bg-brand-primary text-white rounded-2xl flex items-center justify-center shadow-lg shadow-brand-primary/20 shrink-0">{c.icon}</div>
                <div>
                   <div className="text-xs font-black uppercase text-brand-primary tracking-widest mb-1">{c.label}</div>
                   <div className="text-2xl font-black text-gray-900 leading-tight">{c.value}</div>
                   <div className="text-sm font-medium text-gray-400 mt-1">{c.sub}</div>
                </div>
             </div>
          ))}
        </div>
      </div>
      
      <div className="bg-white p-12 rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.08)] border border-gray-100 relative group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 blur-[80px] rounded-full" />
        <h2 className="text-3xl font-black mb-8 relative z-10">Send a Message</h2>
        <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">First Name</label>
              <input type="text" placeholder="John" className="w-full p-5 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-brand-primary/20 transition-all font-bold" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Last Name</label>
              <input type="text" placeholder="Doe" className="w-full p-5 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-brand-primary/20 transition-all font-bold" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Email</label>
            <input type="email" placeholder="john@example.com" className="w-full p-5 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-brand-primary/20 transition-all font-bold" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Service Required</label>
            <select className="w-full p-5 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-brand-primary/20 transition-all font-bold appearance-none">
              <option>Electrical Repair</option>
              <option>HVAC / AC Repair</option>
              <option>Emergency Locksmith</option>
              <option>Plumbing Services</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Your Message</label>
            <textarea placeholder="Describe your emergency..." rows={4} className="w-full p-5 rounded-2xl bg-gray-50 border-2 border-transparent outline-none focus:border-brand-primary/20 transition-all font-bold resize-none"></textarea>
          </div>
          <button type="submit" className="btn-primary w-full py-6 text-xl uppercase tracking-widest shadow-2xl shadow-brand-primary/40">Request Instant Dispatch</button>
        </form>
      </div>
    </div>
  </div>
);

export const PrivacyPage = () => (
  <div className="pt-40 max-w-5xl mx-auto px-4 pb-24 prose prose-green prose-lg lg:prose-xl">
    <h1 className="text-7xl md:text-8xl font-black mb-16 tracking-tighter leading-none">Privacy <br/> <span className="text-brand-primary italic">Architected.</span></h1>
    
    <div className="bg-gray-900 p-12 rounded-[4rem] text-white mb-20 not-prose relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-[80px] rounded-full" />
      <div className="relative z-10 flex items-start gap-8">
         <div className="bg-brand-primary p-6 rounded-3xl shadow-2xl">
            <ShieldCheck className="w-10 h-10" />
         </div>
         <div className="space-y-4">
            <h2 className="text-4xl font-black tracking-tighter">Zero-Leak Policy</h2>
            <p className="text-xl text-gray-400 font-medium leading-relaxed uppercase tracking-tighter">Under the mandate of Asghar Sherazi, your personal data is never sold, leased, or compromised. We view data security as a fundamental human right of every customer.</p>
         </div>
      </div>
    </div>
    
    <h2>1. The Foundation of Data Collection</h2>
    <p>At USA Home Services, our data collection practices are rooted in functional necessity. We don't believe in digital hoarding. To provide the premium level of home service expected from the Asghar Sherazi brand, we collect specific information tailored to your immediate needs. This includes your identity markers (name, phone number, email), locational data (geographic co-ordinates and physical address), and technical data (device identifiers and interaction logs with our dispatch agents).</p>
    <p>We collect this information only when you explicitly interact with our platform—whether through our emergency hotline, our web-based request forms, or direct communication with our field technicians. This ensures that every byte of data we hold has a clear, documented purpose for being in our ecosystem.</p>
    
    <h2>2. Advanced Data Utilization Protocols</h2>
    <p>How we use your data is a matter of company pride. Your information serves as the "Digital Blueprint" for your service request. When you notify us of an electrical failure or a plumbing crisis, our automated dispatch engine utilizes your data to calculate the most efficient response route for our nearest certified specialist. This process is optimized for speed, ensuring that the promise made by Asghar Sherazi—rapid, reliable repair—is fulfilled without delay.</p>
    <p>Furthermore, we use aggregated, anonymized data to analyze trends in home systems across Different regions. This allow us to proactively predict high-demand periods for services like HVAC maintenance during heatwaves, ensuring that our resource allocation is always one step ahead of the weather. Your individual identity is never compromised during these analytical processes.</p>
    
    <h2>3. The Sanctuary of Data Security</h2>
    <p>Security is not an afterlife; it's a constant state of vigilance. USA Home Services employs multi-layered encryption protocols for all stored and in-transit data. Our server infrastructure is housed in high-security facilities with enterprise-grade protection, mimicking the same level of security found in global financial institutions. Under the strict supervision of our leadership team, our staff undergoes mandatory quarterly cybersecurity audits to ensure that the human element of our security chain remains as strong as our digital one.</p>
    
    <h2>4. Your Sovereignty Over Information</h2>
    <p>We operate under the principle of **User Sovereignty**. This means you are the ultimate owner of your information. At any point in your journey with us, you have the right to request a "Data Audit"—a complete transparency report of every interaction and record associated with your account. You also hold the "Right to be Forgotten." Upon your request, we will initiate a deep-clean of our databases to remove your records, provided there are no active service warranties or legal obligations that require data retention.</p>
    
    <h2>5. Evolution of Privacy Standards</h2>
    <p>As technology evolves, so does our commitment to protecting your digital sanctuary. USA Home Services regularly reviews and updates these policies to align with emergent global standards, including GDPR, CCPA, and newest regional privacy mandates. We don't just follow the law; we aim to set the benchmark for privacy in the home service industry. If you have any inquiries regarding the philosophical or practical application of these policies, our data protection officer can be reached directly via our corporate dispatch line.</p>
  </div>
);

export const TermsPage = () => (
  <div className="pt-40 max-w-5xl mx-auto px-4 pb-24 prose prose-green prose-lg lg:prose-xl">
    <h1 className="text-7xl md:text-8xl font-black mb-16 tracking-tighter leading-none">Terms of <br/> <span className="text-brand-primary italic">Engagement.</span></h1>
    
    <div className="bg-brand-light p-12 rounded-[4rem] border-2 border-brand-primary/10 mb-20 not-prose">
       <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tighter">The USA Commitment</h2>
       <p className="text-xl text-gray-600 font-medium">By engaging with USA Home Services, you enter into a partnership of mutual respect and high-standard excellence. These terms ensure that both our technicians and our homeowners are protected during the repair cycle.</p>
    </div>
    
    <h2>1. The Dispatch Ecosystem</h2>
    <p>USA Home Services operates as a hyper-efficient dispatching network. We maintain a curated roster of the nation's most elite independent contractors. While we serve as the primary point of contact, dispatching, and quality oversight, the final professional service contract is formed between you (the homeowner) and the independent specialist. We act as the guarantor of quality, ensuring that every technician meets the "Asghar Sherazi Standard" before they even arrive at your door.</p>
    
    <h2>2. Transparent Pricing and Estimation</h2>
    <p>One of the core pillars of USA Home Services is price integrity. We refuse to engage in "hidden fee" cultures. Any estimate provided over the phone is a preliminary assessment based on your description of the emergency. Because every home is unique, our technicians will provide a finalized, line-itemed quote on-site after a comprehensive physical assessment. No work will commence until you have reviewed and electronically signed the on-site estimate. We believe in total financial transparency from the first bolt to the last.</p>
    
    <h2>3. Emergency Response Dynamics</h2>
    <p>We pride ourselves on 15–30 minute arrival times, but home emergencies are often dictated by external variables. Adverse weather conditions, severe traffic, or complex prior repairs may occasionally shift these windows. In such cases, our dispatch center will provide real-time updates via SMS or voice call. Your patience during these rare delays is appreciated as we ensure that neither speed nor safety is compromised for any customer.</p>
    
    <h2>4. The Service Guarantee and Warranty</h2>
    <p>Every repair executed through our platform is backed by our signature warranty. If a repair fails due to workmanship within the specified warranty period (standard 30 days, unless extended in writing), we will redispatch a team to rectify the issue at no cost to you. However, it is the homeowner's responsibility to report any defects immediately. USA Home Services is not responsible for damages resulting from "delayed reporting" or unauthorized third-party attempts to fix a USA-certified repair.</p>
    
    <h2>5. Professional Conduct and Safety</h2>
    <p>A safe home starts with safe interactions. We maintain a strict Zero-Tolerance Policy regarding any form of harassment, verbal abuse, or unsafe working conditions. Our technicians are professionals who deserve a respectful work environment. Likewise, if you ever feel that a technician has behaved in a way that doesn't meet the **Asghar Sherazi Code of Conduct**, we urge you to contact our corporate supervisor immediately. We reserve the right to terminate service relationships at any time if these mutual respect standards are not met.</p>
    
    <h2>6. Final Provisions</h2>
    <p>These terms and conditions are governed by the laws of the jurisdiction in which the service is provided. Any disputes arising from these terms will first be addressed through our internal mediation process, overseen by our corporate quality control board. If you have questions about specific clauses or regional variations, please consult your dispatch specialist at the time of your request.</p>
  </div>
);

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

export const ServiceWrapper = ({ slug }: { slug: string }) => {
  const service = SERVICES[slug];
  if (!service) return <div className="text-center py-40">Service Not Found</div>;
  return <ServiceWrapperContent service={service} />;
};

const ServiceWrapperContent = ({ service }: { service: ServiceInfo }) => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return <ServiceLandingPage service={service} />;
};
