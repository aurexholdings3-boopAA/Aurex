import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  TrendingUp, 
  Globe, 
  GraduationCap, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft,
  Star,
  Quote
} from 'lucide-react';

// --- Types ---
interface Property {
  id: number;
  name: string;
  location: string;
  price: string;
  image: string;
}

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

// --- Data ---
const PROPERTIES: Property[] = [
  { id: 1, name: "Primebrook Estate", location: "Stadium Road", price: "₦75M", image: "input_file_11.png" },
  { id: 2, name: "Villa Alora 4-Bedroom Terrace", location: "Mini-Orlu", price: "From ₦90M", image: "input_file_13.png" },
  { id: 3, name: "Army Range Estate", location: "Igwruta-Eneka", price: "₦15M", image: "input_file_10.png" },
  { id: 4, name: "Oakridge City Estate", location: "Omagwa-Isiokpo", price: "₦5M", image: "input_file_9.png" },
  { id: 5, name: "Beulah Layout", location: "Abara-Etche", price: "₦1.5M", image: "input_file_8.png" },
  { id: 6, name: "Olive Estate", location: "Elele", price: "₦1.5M", image: "input_file_12.png" },
];

const SERVICES: Service[] = [
  {
    title: "Real Estate Consultancy",
    description: "Expert property advisory, market insights, and portfolio structuring for premium acquisitions and long-term value.",
    icon: <Building2 className="w-8 h-8 text-gold" />
  },
  {
    title: "Business & Financial Consulting",
    description: "Strategic business advisory, comprehensive financial planning, and growth support tailored for modern enterprises.",
    icon: <TrendingUp className="w-8 h-8 text-gold" />
  },
  {
    title: "Digital & Affiliate Marketing",
    description: "Innovative online marketing strategies and affiliate growth consulting to expand your digital footprint and revenue.",
    icon: <Globe className="w-8 h-8 text-gold" />
  },
  {
    title: "Education & Knowledge Services",
    description: "Professional training and educational content designed to empower investors with informed decision-making capabilities.",
    icon: <GraduationCap className="w-8 h-8 text-gold" />
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Dr. Emeka Nwosu",
    role: "Real Estate Investor",
    content: "Stephen's insights into the Port Harcourt property market are unparalleled. Aurex Capital helped me secure a high-yield investment with absolute transparency.",
    rating: 5
  },
  {
    name: "Sarah Adebayo",
    role: "Business Owner",
    content: "The financial advisory services provided by Aurex Capital transformed our growth strategy. Their professional approach and ethical standards are truly refreshing.",
    rating: 5
  },
  {
    name: "Engr. Tunde Williams",
    role: "Portfolio Manager",
    content: "Aurex Capital is my go-to for real estate consulting. Their knowledge-driven approach ensures that every recommendation is backed by solid market data.",
    rating: 5
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div 
        className="fixed top-0 left-0 h-1 bg-gold z-[60] transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
      />
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative overflow-hidden">
              <img src="input_file_1.png" alt="Aurex Logo" className="h-10 md:h-12 transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            </div>
            <div className={`hidden md:block transition-colors duration-500 ${isScrolled ? 'text-navy' : 'text-white'}`}>
              <span className="font-serif text-xl font-bold tracking-tighter block leading-none">AUREX</span>
              <p className="text-[9px] uppercase tracking-[0.3em] font-montserrat opacity-70">Capital Consulting</p>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {['About', 'Services', 'Properties', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`nav-link relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${isScrolled ? 'text-navy' : 'text-white'}`}
              >
                {item}
              </a>
            ))}
            <a href="#contact" className="btn-primary py-2.5 px-8 text-[11px]">Consultation</a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-gold p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 w-full bg-navy border-t border-white/10 py-10 flex flex-col items-center gap-8 md:hidden overflow-hidden"
            >
              {['About', 'Services', 'Properties', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="font-montserrat text-white text-xl uppercase tracking-widest hover:text-gold transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a href="#contact" className="btn-primary" onClick={() => setIsMenuOpen(false)}>Consultation</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-navy/75 z-10" />
      <div className="absolute inset-0 z-15 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }} />
      <motion.img 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
        alt="Hero Background" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
    
    <div className="relative z-20 text-center max-w-4xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <span className="text-gold font-montserrat font-bold uppercase tracking-[0.4em] text-xs mb-6 block">Excellence in Advisory</span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-[1.1] font-serif">
          Strategic <span className="text-gold italic">Real Estate</span> <br className="hidden md:block" /> & Financial Consulting
        </h1>
        <p className="text-lg md:text-xl text-white/70 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
          Empowering your portfolio through structured advisory, premium property acquisitions, and long-term growth strategies in Nigeria and beyond.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a href="#properties" className="btn-primary min-w-[200px]">Explore Portfolio</a>
          <a href="#contact" className="btn-outline !text-white !border-white hover:!bg-white hover:!text-navy min-w-[200px]">Book a Consultation</a>
        </div>
      </motion.div>
    </div>
    
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2"
    >
      <div className="flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/30 uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </motion.div>
  </section>
);

const About = () => (
  <section id="about" className="section-padding bg-white">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold z-0" />
        <div className="relative z-10 p-2 bg-white shadow-2xl">
          <img 
            src="input_file_4.png" 
            alt="Stephen Olugbani" 
            className="w-full grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-6 -right-6 bg-navy p-8 text-white hidden md:block">
          <p className="font-serif text-2xl italic">"Ethical. Knowledge-Driven. Client-Focused."</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-gold font-montserrat font-bold uppercase tracking-widest text-sm mb-4 block">About Us</span>
        <h2 className="text-4xl md:text-5xl text-navy mb-8">The Vision Behind Aurex Capital</h2>
        <p className="text-slate/80 text-lg mb-6 leading-relaxed">
          Aurex Capital Consulting Ltd is a professional services firm focused on real estate consultancy, business and financial advisory, digital and affiliate marketing, and educational support services.
        </p>
        <div className="mb-10">
          <h3 className="text-2xl text-navy mb-2">Stephen Olugbani</h3>
          <p className="text-gold font-montserrat font-semibold text-sm uppercase tracking-wider mb-4">Founder, Financial Analyst & Real Estate Consultant</p>
          <p className="text-slate/70 italic leading-relaxed">
            Stephen is an industry expert dedicated to ethical business practices and client-focused solutions. With a deep background in financial analysis and real estate, he bridges the gap between complex market data and actionable investment strategies for the modern investor.
          </p>
        </div>
        <a href="#contact" className="flex items-center gap-2 text-navy font-bold hover:text-gold transition-colors group">
          Learn More About Our Journey <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </div>
  </section>
);

const Services = () => (
  <section id="services" className="section-padding bg-slate/5">
    <div className="max-w-7xl mx-auto text-center mb-16">
      <span className="text-gold font-montserrat font-bold uppercase tracking-widest text-sm mb-4 block">Our Expertise</span>
      <h2 className="text-4xl md:text-5xl text-navy">Premium Consulting Services</h2>
    </div>
    
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {SERVICES.map((service, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="bg-white p-10 shadow-lg hover:shadow-2xl transition-all duration-300 border-b-4 border-transparent hover:border-gold group"
        >
          <div className="mb-6 p-4 bg-navy/5 rounded-full w-fit group-hover:bg-gold/10 transition-colors">
            {service.icon}
          </div>
          <h3 className="text-xl text-navy mb-4 font-bold">{service.title}</h3>
          <p className="text-slate/70 text-sm leading-relaxed">
            {service.description}
          </p>
        </motion.div>
      ))}
    </div>
  </section>
);

const Properties = () => {
  return (
    <section id="properties" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <span className="text-gold font-montserrat font-bold uppercase tracking-widest text-sm mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl text-navy">Exclusive Investment Opportunities</h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROPERTIES.map((prop) => (
            <motion.div 
              key={prop.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                <img 
                  src={prop.image} 
                  alt={prop.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-gold text-white px-4 py-1 text-sm font-bold">
                  {prop.price}
                </div>
                <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="btn-primary py-2 px-6">View Details</span>
                </div>
              </div>
              <h3 className="text-xl text-navy font-bold mb-1">{prop.name}</h3>
              <p className="text-slate/60 flex items-center gap-1 text-sm">
                <MapPin className="w-4 h-4 text-gold" /> {prop.location}
              </p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="btn-outline">Request Full Property Brochure</button>
        </div>
      </div>
    </section>
  );
};

const Partners = () => (
  <section className="py-16 bg-navy text-white">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="text-2xl font-serif italic mb-12 text-gold/80">Our Strategic Partners</h2>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-70 hover:opacity-100 transition-opacity">
        <a href="https://doluproperties.com/" target="_blank" rel="noopener noreferrer" className="group">
          <div className="flex flex-col items-center gap-2">
            <img src="input_file_1.png" alt="Dolu Properties" className="h-16 md:h-20 grayscale brightness-200 group-hover:grayscale-0 group-hover:brightness-100 transition-all" referrerPolicy="no-referrer" />
            <span className="text-[10px] uppercase tracking-widest font-montserrat">Dolu Properties</span>
          </div>
        </a>
        <div className="text-xl font-serif italic opacity-30">Verified Opportunities</div>
      </div>
      <p className="mt-12 text-white/50 text-sm max-w-xl mx-auto">
        We collaborate with industry leaders to bring you verified, high-value opportunities in the Nigerian real estate landscape.
      </p>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="section-padding bg-slate/5">
    <div className="max-w-7xl mx-auto text-center mb-16">
      <span className="text-gold font-montserrat font-bold uppercase tracking-widest text-sm mb-4 block">Social Proof</span>
      <h2 className="text-4xl md:text-5xl text-navy">What Our Clients Say</h2>
    </div>

    <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
      {TESTIMONIALS.map((t, idx) => (
        <div key={idx} className="bg-white p-10 shadow-lg relative">
          <Quote className="absolute top-6 right-6 w-12 h-12 text-gold/10" />
          <div className="flex gap-1 mb-6">
            {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold text-gold" />)}
          </div>
          <p className="text-slate/80 italic mb-8 leading-relaxed">"{t.content}"</p>
          <div>
            <h4 className="font-bold text-navy">{t.name}</h4>
            <p className="text-gold text-xs uppercase tracking-wider">{t.role}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Real Estate',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', interest: 'Real Estate', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error sending your message. Please try again later.');
      setStatus('idle');
    }
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
        <div>
          <span className="text-gold font-montserrat font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl text-navy mb-8">Secure Your Financial Future Today</h2>
          <p className="text-slate/70 mb-12 text-lg">
            Ready to elevate your investment portfolio? Contact our expert team for a personalized consultation.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="p-4 bg-gold/10 rounded-full text-gold">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-navy mb-1">Phone / WhatsApp</h4>
                <p className="text-slate/70">+234 9036157776</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="p-4 bg-gold/10 rounded-full text-gold">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-navy mb-1">Email Address</h4>
                <p className="text-slate/70">info@aurexcapitalconsulting.com</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="p-4 bg-gold/10 rounded-full text-gold">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-navy mb-1">Office Location</h4>
                <p className="text-slate/70">Port-Harcourt, Rivers State, Nigeria.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-navy p-10 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 -mr-16 -mt-16 rounded-full" />
          
          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center text-white"
            >
              <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mb-6">
                <Star className="w-10 h-10 text-navy fill-navy" />
              </div>
              <h3 className="text-2xl mb-2">Message Received</h3>
              <p className="text-white/70">Our consultants will contact you within 24 hours.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/60 text-xs uppercase tracking-widest font-bold">Full Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white/60 text-xs uppercase tracking-widest font-bold">Email Address</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/60 text-xs uppercase tracking-widest font-bold">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white/60 text-xs uppercase tracking-widest font-bold">Area of Interest</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors appearance-none"
                    value={formData.interest}
                    onChange={e => setFormData({...formData, interest: e.target.value})}
                  >
                    <option className="bg-navy">Real Estate</option>
                    <option className="bg-navy">Financial Advisory</option>
                    <option className="bg-navy">Digital Marketing</option>
                    <option className="bg-navy">Other</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-white/60 text-xs uppercase tracking-widest font-bold">Message</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors resize-none"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                />
              </div>
              <button 
                disabled={status === 'submitting'}
                className="btn-primary w-full py-4 disabled:opacity-50"
              >
                {status === 'submitting' ? 'Processing...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-navy text-white pt-20 pb-10 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <img src="input_file_1.png" alt="Aurex Logo" className="h-16 mb-8 brightness-200" referrerPolicy="no-referrer" />
          <p className="text-white/50 max-w-md leading-relaxed">
            Aurex Capital Consulting Ltd is a professional services firm focused on real estate consultancy, business and financial advisory, and knowledge-driven consulting services in Port Harcourt and beyond.
          </p>
        </div>
        <div>
          <h4 className="text-gold font-montserrat font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
          <ul className="space-y-4 text-white/70">
            <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-gold transition-colors">Our Services</a></li>
            <li><a href="#properties" className="hover:text-gold transition-colors">Property Listings</a></li>
            <li><a href="#contact" className="hover:text-gold transition-colors">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gold font-montserrat font-bold uppercase tracking-widest text-sm mb-6">Legal</h4>
          <ul className="space-y-4 text-white/70">
            <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-10 border-t border-white/10 text-center">
        <p className="text-white/30 text-[10px] uppercase tracking-[0.3em] mb-6">
          © {new Date().getFullYear()} Aurex Capital Consulting Ltd. All Rights Reserved.
        </p>
        <div className="bg-white/5 p-6 rounded-sm">
          <p className="text-gold/60 text-xs font-serif italic leading-relaxed">
            Disclaimer: Aurex Capital Consulting Ltd provides advisory, consulting, and educational services. We do not provide fund custody, investment management, or guaranteed financial returns. All real estate investments carry inherent risks.
          </p>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Properties />
        <Partners />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
