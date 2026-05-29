import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Compass, 
  Leaf, 
  Sparkles, 
  Heart, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  CheckCircle2, 
  MessageCircle, 
  ArrowRight,
  Award,
  Users,
  Activity,
  ShieldCheck
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Smooth Scroll Helper
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  // Animation Variants
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-stone-800 font-sans antialiased selection:bg-emerald-200 selection:text-emerald-900 overflow-x-hidden">
      
      {/* --- FLOATING WHATSAPP BUTTON --- */}
      <a 
        href="https://wa.me/919544695903" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out font-medium whitespace-nowrap text-sm">
          Chat with us
        </span>
      </a>

      {/* --- HEADER & NAVIGATION --- */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/80 backdrop-blur-md border-b border-stone-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <Leaf className="h-7 w-7 text-emerald-700" />
            <div>
              <span className="text-xl font-serif font-bold tracking-wide text-stone-900 block leading-tight">SANTHI YOGA</span>
              <span className="text-xs uppercase tracking-widest text-emerald-800 font-semibold block">Nature Living Centre</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-stone-600">
            {['About', 'Services', 'Why Us', 'Gallery', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                className="hover:text-emerald-700 transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-emerald-600 after:transition-all after:duration-300"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-emerald-800 text-white px-5 py-2.5 rounded-full hover:bg-emerald-900 transition-colors duration-300 shadow-md text-sm font-semibold"
            >
              Book Consultation
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-stone-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="md:hidden bg-[#FAF9F5] border-b border-stone-200 px-4 pt-2 pb-6 space-y-3 shadow-lg"
          >
            {['About', 'Services', 'Why Us', 'Gallery', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                className="block w-full text-left py-2 text-stone-600 font-medium hover:text-emerald-700"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-center bg-emerald-800 text-white py-3 rounded-xl font-semibold"
            >
              Book Consultation
            </button>
          </motion.div>
        )}
      </header>

      {/* --- HERO SECTION --- */}
      <section id="hero" className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center bg-stone-900 overflow-hidden">
        {/* Hero Background with Rich Kerala Imagery */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=2000&q=80" 
            alt="Kerala Wellness Retreat Nature" 
            className="w-full h-full object-cover opacity-45 scale-105 animate-[pulse_8s_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-stone-950 via-stone-900/70 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10 text-center md:text-left w-full">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-8 lg:col-span-7 space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 bg-emerald-500/10 backdrop-blur-md border border-emerald-500/30 px-4 py-1.5 rounded-full text-emerald-300 text-sm font-medium"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>An Authentic Sanctuary in Wayanad, Kerala</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-serif text-stone-100 font-bold leading-[1.15]"
              >
                Discover Inner Peace Through <span className="text-emerald-400 italic font-normal">Yoga & Natural Healing</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg text-stone-300 max-w-2xl font-light leading-relaxed"
              >
                Experience authentic yoga training, traditional naturopathy treatments, and holistic wellness programs nestled amidst the pristine, mist-clad hills of Wayanad.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4"
              >
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-emerald-600/20 transition-all duration-300 flex items-center justify-center space-x-2 group"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-full backdrop-blur-md border border-white/20 transition-all duration-300"
                >
                  Explore Programs
                </button>
              </motion.div>
            </div>

            {/* Floating Stats Side */}
            <div className="md:col-span-4 lg:col-span-5 flex flex-col gap-4 sm:flex-row md:flex-col justify-center items-center">
              {[
                { title: 'Yoga Training', desc: 'Authentic Vedic Lineages', icon: Compass, color: 'text-amber-400' },
                { title: 'Natural Healing', desc: 'Pure Naturopathy Care', icon: Leaf, color: 'text-emerald-400' },
                { title: 'Wellness Retreats', desc: 'Immersive Mindful Living', icon: Heart, color: 'text-rose-400' }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 + (i * 0.1) }}
                  className="w-full max-w-xs bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex items-center space-x-4 shadow-xl hover:bg-white/15 transition-colors duration-300"
                >
                  <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-white font-semibold tracking-wide text-base">{stat.title}</h3>
                    <p className="text-stone-300 text-xs font-light">{stat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={fadeIn} className="relative group">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-emerald-100 rounded-full blur-3xl opacity-60 mix-blend-multiply pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-amber-100 rounded-full blur-3xl opacity-60 mix-blend-multiply pointer-events-none" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80" 
                alt="Meditation & Yoga Retreat Kerala" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </motion.div>

          <motion.div variants={fadeIn} className="space-y-6">
            <div className="space-y-2">
              <span className="text-emerald-700 font-semibold tracking-widest text-xs uppercase block">The Sanctuary</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 font-bold leading-tight">
                Welcome to Santhi Yoga & <br/>Nature Living Centre
              </h2>
            </div>
            
            <p className="text-stone-600 font-light leading-relaxed text-base">
              Rooted in the eternal wisdom of authentic Indian traditions, our center is dedicated to promoting physical vitality, mental clarity, and spiritual elevation. We bridge ancient Vedic paths with nature-based modern systems to cultivate holistic healing.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {[
                'Yoga Training Programs',
                'Naturopathy Treatments',
                'Meditation & Mindfulness',
                'Nature-Based Healing'
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm border border-stone-200/60">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-stone-700 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button 
                onClick={() => scrollToSection('contact')} 
                className="inline-flex items-center space-x-2 text-emerald-800 font-semibold hover:text-emerald-900 group text-sm"
              >
                <span>Discover our philosophy</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="bg-[#F2EFE9] py-24 border-y border-stone-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-emerald-700 font-semibold tracking-widest text-xs uppercase block">Our Pathways</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 font-bold">Holistic Therapeutic Programs</h2>
            <p className="text-stone-600 font-light text-sm sm:text-base">
              Custom-tailored pathways, overseen by experienced practitioners, structured to rejuvenate your entire lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Yoga Training',
                icon: Compass,
                bg: 'bg-emerald-50 text-emerald-800',
                items: ['Beginner Yoga', 'Advanced Yoga', 'Teacher Training', 'Therapeutic Yoga']
              },
              {
                title: 'Naturopathy',
                icon: Leaf,
                bg: 'bg-amber-50 text-amber-800',
                items: ['Detox Programs', 'Hydrotherapy', 'Mud Therapy', 'Diet & Lifestyle Counseling']
              },
              {
                title: 'Meditation Programs',
                icon: Heart,
                bg: 'bg-rose-50 text-rose-800',
                items: ['Guided Meditation', 'Stress Management', 'Mindfulness Practice']
              },
              {
                title: 'Wellness Retreats',
                icon: Sparkles,
                bg: 'bg-stone-50 text-stone-800',
                items: ['Weekend Retreats', 'Residential Programs', 'Nature Living Experiences']
              }
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md border border-stone-200/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className={`p-3.5 rounded-xl inline-block mb-5 ${service.bg}`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-stone-900 mb-4">{service.title}</h3>
                  <ul className="space-y-2.5">
                    {service.items.map((sub, idx) => (
                      <li key={idx} className="text-stone-600 text-sm font-light flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stone-300 group-hover:bg-emerald-500 transition-colors" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 border-t border-stone-100 mt-6">
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="text-xs uppercase tracking-wider font-semibold text-emerald-800 group-hover:text-emerald-600 transition-colors flex items-center space-x-1"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* --- WHY CHOOSE US SECTION --- */}
      <section id="why-us" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-emerald-700 font-semibold tracking-widest text-xs uppercase block">The Santhi Advantage</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 font-bold">Why Begin Your Journey With Us</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Certified Yoga Trainers', desc: 'Learn under authentic instructors dedicated to preserving traditional practices.', icon: Award },
            { title: 'Personalized Treatment Plans', desc: 'No generic formulas. Every treatment and diet path is built specifically around your body profile.', icon: Activity },
            { title: 'Natural Healing Methods', desc: 'Pure, scientifically sound naturopathy principles completely devoid of synthetic substances.', icon: Leaf },
            { title: 'Peaceful Kerala Environment', desc: 'Immerse deep into calm, pollution-free settings looking over natural highlands in Wayanad.', icon: Compass },
            { title: 'Holistic Wellness Approach', desc: 'We align physical healing alongside energetic and mindfulness coaching for deep structural harmony.', icon: ShieldCheck },
            { title: 'Affordable Programs', desc: 'Premium, comfortable, and accessible residential options without standard clinical markups.', icon: Users },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white border border-stone-200/60 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700 mb-4">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-stone-900 text-lg mb-2">{item.title}</h3>
              <p className="text-stone-600 text-sm font-light leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section id="gallery" className="bg-[#F2EFE9] py-24 border-y border-stone-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-emerald-700 font-semibold tracking-widest text-xs uppercase block">Visual Tour</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 font-bold">Glimpses of Our Sanctuary</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80', tag: 'Asana Practice' },
              { src: 'https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?auto=format&fit=crop&w=800&q=80', tag: 'Naturopathy Care' },
              { src: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=800&q=80', tag: 'Zen Meditation' },
              { src: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80', tag: 'Wayanad Nature' },
            ].map((img, index) => (
              <div key={index} className="relative rounded-2xl overflow-hidden h-72 shadow-md group cursor-pointer">
                <img 
                  src={img.src} 
                  alt={img.tag} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4" />
                <span className="absolute bottom-4 left-4 text-white font-medium text-sm translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-emerald-900/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                  {img.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS SECTION --- */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-emerald-700 font-semibold tracking-widest text-xs uppercase block">Shared Journeys</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 font-bold">Voices of Transformation</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              text: "“Santhi Yoga entirely realigned my relationship with my bodily health. Staying in Wayanad combined with pristine detoxification protocols relieved chronic stresses I carried for over a decade.”",
              name: "Anjali Menon",
              role: "IT Professional, Kochi"
            },
            {
              text: "“The authentic focus here is distinct. Teachers deep dive into precise therapeutic elements of Hatha and Vinyasa systems rather than treating it merely as fitness gym sessions.”",
              name: "David Werner",
              role: "Yoga Instructor, Germany"
            },
            {
              text: "“The hydrotherapy and tailored natural diet programs revitalized my overall energy levels. It’s an authentic, budget-friendly luxury sanctuary in God’s Own Country.”",
              name: "Rajesh K. Nair",
              role: "Retired Executive, Bengaluru"
            }
          ].map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-stone-200/60 shadow-sm flex flex-col justify-between">
              <p className="text-stone-600 font-light italic leading-relaxed text-sm sm:text-base mb-6">{t.text}</p>
              <div>
                <h4 className="font-serif font-bold text-stone-900 text-base">{t.name}</h4>
                <p className="text-emerald-700 text-xs font-medium">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CALL TO ACTION BANNER --- */}
      <section className="mx-4 sm:mx-6 lg:mx-8 max-w-7xl xl:mx-auto bg-gradient-to-br from-emerald-900 to-stone-900 text-white rounded-3xl overflow-hidden relative shadow-xl">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-12 sm:p-16 text-center max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold">Start Your Journey Towards Better Health & Inner Peace</h2>
          <p className="text-stone-300 font-light text-sm sm:text-base max-w-xl mx-auto">
            Get in touch with our wellness consultants today to receive custom guidance aligned with your lifestyle aspirations.
          </p>
          <div className="pt-2">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-8 py-4 rounded-full shadow-lg transition-colors duration-300"
            >
              Contact Us Today
            </button>
          </div>
        </div>
      </section>

      {/* --- CONTACT & LOCATION SECTION --- */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <span className="text-emerald-700 font-semibold tracking-widest text-xs uppercase block">Get In Touch</span>
              <h2 className="text-3xl font-serif text-stone-900 font-bold">Begin Healing</h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white border border-stone-200 shadow-sm rounded-xl text-emerald-700">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-base">Santhi Yoga & Nature Living Centre</h4>
                  <p className="text-stone-600 font-light text-sm mt-0.5">Wayanad, Kerala, India</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white border border-stone-200 shadow-sm rounded-xl text-emerald-700">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-base">Call / WhatsApp</h4>
                  <p className="text-stone-600 font-light text-sm mt-0.5">+91 95446 95903</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white border border-stone-200 shadow-sm rounded-xl text-emerald-700">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-base">Email Correspondence</h4>
                  <p className="text-stone-600 font-light text-sm mt-0.5">santhiyogainternational@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Google Maps Responsive Frame */}
            <div className="rounded-2xl overflow-hidden shadow-md border border-stone-200 h-64 bg-stone-100">
              <iframe 
                title="Santhi Yoga Center Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.2847050302484!2d76.13012!3d11.72456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba60c2395555555%3A0x6b772c9fd5b19fa2!2sWayanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                className="w-full h-full border-0" 
                allowFullScreen="" 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Consultation Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-stone-200/80 shadow-md">
            <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6">Request Premium Consultation</h3>
            
            {formSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-950 space-y-2 text-center"
              >
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-bold">Thank You for Connecting</h4>
                <p className="text-sm font-light text-emerald-800">Our wellness coordinators will contact you via Phone/WhatsApp within the next 24 business hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider font-semibold text-stone-600">Full Name</label>
                    <input required type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-600 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider font-semibold text-stone-600">Contact Number</label>
                    <input required type="tel" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-600 transition-colors" placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-semibold text-stone-600">Email Address</label>
                  <input required type="email" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-600 transition-colors" placeholder="johndoe@example.com" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-semibold text-stone-600">Primary Wellness Interest</label>
                  <select className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-600 transition-colors text-stone-600">
                    <option>Yoga Training Programs</option>
                    <option>Naturopathy & Detox Treatments</option>
                    <option>Residential Wellness Retreats</option>
                    <option>General Lifestyle Counseling</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-semibold text-stone-600">Health Objectives / Message</label>
                  <textarea rows="4" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-600 transition-colors resize-none" placeholder="Briefly write about any ailments or wellness goals..."></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-semibold py-4 rounded-xl transition-colors duration-300 text-sm tracking-wide shadow"
                >
                  Submit Details
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-stone-900 text-stone-400 pt-16 pb-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-stone-800">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2 text-white">
              <Leaf className="h-6 w-6 text-emerald-500" />
              <span className="text-lg font-serif font-bold tracking-wide">SANTHI YOGA</span>
            </div>
            <p className="text-sm font-light leading-relaxed text-stone-400 max-w-sm">
              An authentic natural living sanctuary offering deep wellness transformations amidst the tranquil ecosystem of Wayanad, Kerala.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-serif font-bold text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2 text-sm font-light">
              {['About', 'Services', 'Why Us', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <button onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))} className="hover:text-emerald-400 transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white font-serif font-bold text-sm tracking-wider uppercase">Contact Details</h4>
            <p className="text-sm font-light">📍 Wayanad, Kerala, India</p>
            <p className="text-sm font-light">📞 +91 95446 95903</p>
            <p className="text-sm font-light">✉ santhiyogainternational@gmail.com</p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light tracking-wide">
          <p>© 2026 Santhi Yoga & Nature Living Centre. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}