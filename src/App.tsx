/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { 
  Heart, 
  Calendar, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  ChevronDown,
  Music,
  Sparkles,
  PartyPopper,
  Star,
  Loader2
} from 'lucide-react';

// --- Types ---
interface Event {
  date: string;
  day: string;
  time?: string;
  title: string;
  location: string;
  address: string;
  icon: React.ReactNode;
  mapsUrl: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// --- Constants ---
const WEDDING_DATE = new Date('2026-05-04T09:30:00');

const EVENTS: Event[] = [
  {
    date: '30 April 2026',
    day: 'Thursday',
    time: 'Full Day',
    title: 'Chappra Pooje, Akkishastra & Mehendi',
    location: 'Srinidhi Sadhana',
    address: 'Mahadevayya Badavane, Shiralakoppa',
    icon: <Sparkles className="w-6 h-6" />,
    mapsUrl: 'https://maps.app.goo.gl/pKtwAX29Q6tvqGt97'
  },
  {
    date: '02 May 2026',
    day: 'Saturday',
    time: 'Full Day',
    title: 'Haldi Shaastra & Sangeetha Night',
    location: 'Srinidhi Sadhana',
    address: 'Mahadevayya Badavane, Shiralakoppa',
    icon: <Music className="w-6 h-6" />,
    mapsUrl: 'https://maps.app.goo.gl/pKtwAX29Q6tvqGt97'
  },
  {
    date: '03 May 2026',
    day: 'Sunday',
    time: '7:00 PM Onwards',
    title: 'Reception',
    location: 'Shivashakthi Conventional Hall',
    address: 'Opp. Punith Layout, Near KMF Shikaripura Road, Shiralakoppa, Shimoga District',
    icon: <PartyPopper className="w-6 h-6" />,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shivashakthi+Conventional+Hall+Shiralakoppa'
  },
  {
    date: '04 May 2026',
    day: 'Monday',
    time: '9:30 AM — 11:45 AM',
    title: 'The Big Day (Wedding)',
    location: 'Shivashakthi Conventional Hall',
    address: 'Opp. Punith Layout, Near KMF Shikaripura Road, Shiralakoppa, Shimoga District',
    icon: <Heart className="w-6 h-6" />,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shivashakthi+Conventional+Hall+Shiralakoppa'
  }
];

// --- Components ---

const MagneticLink = ({ children, href, scrolled }: { children: React.ReactNode, href: string, scrolled: boolean, key?: string | number }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`font-sans text-sm font-medium uppercase tracking-widest transition-colors hover:text-rose-500 ${scrolled ? 'text-gray-600' : 'text-white/90'}`}
    >
      {children}
    </motion.a>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Invitation', href: '#invitation' },
    { name: 'Save the Date', href: '#save-the-date' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Events', href: '#events' },
    { name: 'Countdown', href: '#countdown' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#hero" className={`font-serif text-xl md:text-2xl font-bold tracking-tight transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
          Dr. Pavan <span className="text-rose-500">✦</span> Manasa
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <MagneticLink 
              key={link.name} 
              href={link.href} 
              scrolled={scrolled}
            >
              {link.name}
            </MagneticLink>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden p-2 transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-8 flex flex-col items-center space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="font-sans text-lg font-medium text-gray-800 hover:text-rose-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = WEDDING_DATE.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
      {items.map((item) => (
        <motion.div 
          key={item.label} 
          whileHover={{ scale: 1.05, translateY: -5 }}
          className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center group cursor-default transition-colors hover:bg-white/20"
        >
          <div className="text-4xl md:text-6xl font-serif font-bold text-white mb-2 group-hover:text-rose-200 transition-colors">{item.value.toString().padStart(2, '0')}</div>
          <div className="text-xs md:text-sm font-sans uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">{item.label}</div>
        </motion.div>
      ))}
    </div>
  );
};

const ParallaxSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.2]);

  return (
    <section ref={ref} className="relative h-[60vh] md:h-[80vh] overflow-hidden">
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://western-apricot-9sfpzxe5a8.edgeone.app/DSC02555.jpg%20(1).jpeg" 
          alt="Pre-wedding shoot 3" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/20 z-10" />
      <div className="relative z-20 h-full flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-white"
        >
          <p className="font-serif italic text-2xl md:text-4xl mb-4">"Two souls, one heart."</p>
          <div className="h-[1px] w-24 bg-white/50 mx-auto" />
        </motion.div>
      </div>
    </section>
  );
};

const HeartConfetti = ({ active }: { active: boolean }) => {
  const particles = Array.from({ length: 8 });
  return (
    <div className="absolute inset-0 pointer-events-none">
      <AnimatePresence>
        {active && particles.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{ 
              opacity: [0, 1, 0], 
              scale: [0, 1, 0.5],
              x: Math.cos((i * 45) * (Math.PI / 180)) * 40,
              y: Math.sin((i * 45) * (Math.PI / 180)) * 40,
              rotate: Math.random() * 360
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <Heart className="w-2 h-2 fill-rose-400 text-rose-400" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

const InteractiveHeart = ({ className = "", iconSize = "w-6 h-6" }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className={`relative cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <HeartConfetti active={isHovered} />
      <motion.div
        animate={isHovered ? { 
          scale: 1.2, 
          rotate: [0, -10, 10, 0],
          filter: "drop-shadow(0 0 15px rgba(244, 63, 94, 0.6))"
        } : { 
          scale: 1, 
          rotate: 0,
          filter: "drop-shadow(0 0 0px rgba(244, 63, 94, 0))"
        }}
        transition={{ 
          scale: { type: "spring", stiffness: 300, damping: 10 },
          rotate: { duration: 0.4, ease: "easeInOut" },
          filter: { duration: 0.3 }
        }}
      >
        <Heart className={`${iconSize} fill-rose-500 text-rose-500`} />
      </motion.div>
    </div>
  );
};

const FloatingHeart = ({ delay = 0, className = "" }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
        rotate: [0, 5, -5, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <HeartConfetti active={isHovered} />
      <Heart className="w-6 h-6 fill-rose-200/30 text-rose-300/30 transition-all duration-500 hover:fill-rose-400/50 hover:scale-125" />
    </motion.div>
  );
};

const TextReveal = ({ text, className = "" }) => {
  const words = text.split(" ");
  return (
    <div className={`overflow-hidden flex flex-wrap justify-center ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: i * 0.1,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className="inline-block mr-[0.25em] pb-[0.1em]"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

const SaveTheDate = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [-5, 0]);

  return (
    <section id="save-the-date" ref={ref} className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            style={{ scale, opacity, rotate }}
            className="relative aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://foreign-aquamarine-nvjb388b0z.edgeone.app/IMG_3975.JPG%20(1).jpeg" 
              alt="Save the Date" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rose-900/40 to-transparent" />
            <div className="absolute bottom-12 left-12 text-white">
              <p className="font-serif italic text-3xl">Save the Date</p>
              <p className="font-sans uppercase tracking-[0.3em] text-sm mt-2">04 . 05 . 2026</p>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Star className="w-8 h-8 text-rose-300 mb-6" />
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                A Celebration of <br />
                <span className="text-rose-500 italic">Eternal Love</span>
              </h2>
              <p className="text-gray-600 text-lg md:text-xl font-serif italic leading-relaxed mt-6">
                "Love is not about how many days, months, or years you have been together. 
                Love is about how much you love each other every single day."
              </p>
              <div className="pt-8 flex items-center space-x-6">
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-gray-900">04</p>
                  <p className="text-xs uppercase tracking-widest text-gray-400">May</p>
                </div>
                <div className="h-12 w-[1px] bg-gray-200" />
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-gray-900">2026</p>
                  <p className="text-xs uppercase tracking-widest text-gray-400">Monday</p>
                </div>
                <div className="h-12 w-[1px] bg-gray-200" />
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-gray-900">9:30</p>
                  <p className="text-xs uppercase tracking-widest text-gray-400">AM</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CustomCursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [trail, setTrail] = useState<{ id: number; x: number; y: number }[]>([]);
  
  const springConfig = { stiffness: 1500, damping: 45, mass: 0.1 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);
  
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    let lastTime = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      mouseX.set(e.clientX - 12);
      mouseY.set(e.clientY - 12);
      
      // Throttle trail creation for performance
      if (now - lastTime > 50) {
        setTrail(prev => [...prev.slice(-12), { id: now, x: e.clientX - 8, y: e.clientY - 8 }]);
        lastTime = now;
      }
      
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') !== null ||
        target.closest('button') !== null
      );
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <>
      <AnimatePresence>
        {trail.map((point) => (
          <motion.div
            key={point.id}
            initial={{ opacity: 0.6, scale: 0.8 }}
            animate={{ opacity: 0, scale: 0, y: -20 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 z-[9998] pointer-events-none"
            style={{ x: point.x, y: point.y }}
          >
            <Heart className="w-4 h-4 fill-rose-300/30 text-rose-300/30" />
          </motion.div>
        ))}
      </AnimatePresence>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: isPointer ? 1.5 : 1,
        }}
      >
        <Heart className={`w-6 h-6 ${isPointer ? 'fill-rose-500 text-rose-500' : 'fill-rose-400/80 text-rose-400/80'}`} />
      </motion.div>
    </>
  );
};

const GalleryImage = ({ src, alt, delay }: { src: string, alt: string, delay: number, key?: string | number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative group"
    >
      <motion.img 
        style={{ y }}
        src={src} 
        alt={alt} 
        className="absolute inset-0 w-full h-[120%] object-cover transition-transform duration-1000 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
    </motion.div>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#faf9f6] text-gray-900 font-sans selection:bg-rose-100 selection:text-rose-900">
      <CustomCursor />
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-rose-500 z-[100] origin-left"
        style={{ scaleX }}
      />
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-start md:items-center justify-center pt-32 md:pt-0 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <FloatingHeart delay={0} className="absolute top-[20%] left-[15%]" />
          <FloatingHeart delay={1} className="absolute top-[60%] left-[10%]" />
          <FloatingHeart delay={2} className="absolute top-[30%] right-[15%]" />
          <FloatingHeart delay={0.5} className="absolute top-[70%] right-[10%]" />
        </div>

        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://average-sapphire-ofawoz4hyi.edgeone.app/IMG_3847.JPG.jpeg" 
            alt="Wedding Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-white/90 font-sans uppercase tracking-[0.3em] text-sm md:text-base mb-6">
              A Sacred Union · 04 May 2026
            </p>
            <h1 className="font-serif text-5xl md:text-8xl text-white font-bold mb-8 tracking-tight">
              <TextReveal text="Dr. Pavan & Manasa" />
            </h1>
            <div className="flex items-center justify-center space-x-4 text-white/80">
              <div className="h-[1px] w-12 bg-white/30" />
              <p className="font-serif italic text-lg md:text-2xl">The Invitation</p>
              <div className="h-[1px] w-12 bg-white/30" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
          >
            <ChevronDown className="w-8 h-8 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* Invitation Section */}
      <section id="invitation" className="py-24 md:py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <Sparkles className="absolute top-10 left-10 text-rose-300 w-12 h-12 animate-pulse" />
          <Sparkles className="absolute bottom-10 right-10 text-rose-300 w-12 h-12 animate-pulse" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-8">
              <InteractiveHeart iconSize="w-10 h-10" />
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-12 text-gray-900">
              <TextReveal text="A Heartfelt Welcome" />
            </h2>
            
            <div className="space-y-8 text-lg md:text-xl text-gray-600 leading-relaxed font-serif italic">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-2xl md:text-3xl text-rose-600 font-bold not-italic mb-8"
              >
                ಓಂ ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mb-12"
              >
                <h3 className="text-3xl md:text-5xl font-serif text-gray-900 font-bold mb-2 not-italic">Dr. Pavan Kumar R</h3>
                <p className="text-2xl md:text-3xl text-rose-400 font-serif mb-2">&</p>
                <h3 className="text-3xl md:text-5xl font-serif text-gray-900 font-bold not-italic">Manasa M Naik</h3>
              </motion.div>

              {[
                "With the blessings of our beloved parents, elders, and well-wishers, we are delighted to announce the joyous union of Dr. Pavan Kumar R and Manasa M Naik. What began as a beautiful journey of love, understanding, and companionship has now blossomed into a lifelong commitment.",
                "As they step into this sacred bond of marriage, we warmly invite you to be a part of this auspicious occasion and grace the celebration with your presence.",
                "The auspicious wedding ceremony will take place on 4th May 2026 at 9:30 AM, at Shivashakthi Conventional Hall, Shiralakoppa, Shimoga. The celebrations begin on 30th April with the Chappra ceremony, 30th April: Chappra Pooje, Akkishastra & Mehendi. 2nd May: Haldi Shaastra & Sangeetha Night. 3rd May: Reception (7:00 PM onwards). The day will be filled with traditional rituals, heartfelt moments, and joyous celebrations.",
                "Your presence, love, and blessings will make this special day even more memorable. We eagerly look forward to celebrating this beautiful occasion with you and creating cherished memories that will last a lifetime."
              ].map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (i * 0.2) }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
              className="mt-20 pt-12 border-t border-rose-100"
            >
              <p className="text-rose-500 font-serif text-2xl italic mb-12">With love & blessings from</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center">
                <div className="space-y-4">
                  <h4 className="font-sans font-bold uppercase tracking-widest text-gray-400 text-sm">Bride's Parents</h4>
                  <div className="space-y-1">
                    <p className="text-xl font-serif font-bold text-gray-900">Late Maruthi Naik T</p>
                    <p className="text-gray-500 text-sm italic">Govt. Head Master</p>
                    <p className="text-lg font-serif text-gray-700">&</p>
                    <p className="text-xl font-serif font-bold text-gray-900">Saraswathi Bai</p>
                    <p className="text-gray-500 text-sm italic">Asst. Govt. Teacher</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-sans font-bold uppercase tracking-widest text-gray-400 text-sm">Groom's Parents</h4>
                  <div className="space-y-1">
                    <p className="text-xl font-serif font-bold text-gray-900">Ravikumar</p>
                    <p className="text-gray-500 text-sm italic">Retired Deputy Commissioner</p>
                    <p className="text-lg font-serif text-gray-700">&</p>
                    <p className="text-xl font-serif font-bold text-gray-900">Annapurna</p>
                  </div>
                </div>
              </div>

              <div className="mt-16">
                <p className="font-serif text-2xl text-gray-900 font-bold">Dr. Pavan and Manasa M Naik</p>
              </div>
            </motion.div>
            
            <div className="mt-16 inline-block">
              <div className="flex items-center space-x-4 text-rose-500 font-serif text-2xl italic">
                <div className="h-[1px] w-8 bg-rose-200" />
                <span>Forever Begins Here</span>
                <div className="h-[1px] w-8 bg-rose-200" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Save the Date Section */}
      <SaveTheDate />

      {/* Parallax Image Section */}
      <ParallaxSection />

      {/* Gallery Section */}
      <section id="gallery" className="py-24 md:py-32 px-6 bg-[#faf9f6]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-rose-500 font-sans uppercase tracking-[0.2em] text-sm mb-4">Moments Captured</p>
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-gray-900">Our Journey</h2>
          </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { src: "https://average-sapphire-ofawoz4hyi.edgeone.app/IMG_3847.JPG.jpeg", delay: 0 },
              { src: "https://interested-tan-gwxaponvw8.edgeone.app/IMG_3971.JPG.jpeg", delay: 0.1 },
              { src: "https://foreign-aquamarine-nvjb388b0z.edgeone.app/IMG_3975.JPG%20(1).jpeg", delay: 0.2 },
              { src: "https://western-apricot-9sfpzxe5a8.edgeone.app/DSC02555.jpg%20(1).jpeg", delay: 0.3 }
            ].map((img, idx) => (
              <GalleryImage 
                key={idx}
                src={img.src}
                alt={`Pre-wedding shoot ${idx + 1}`}
                delay={img.delay}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="events" className="py-24 md:py-32 relative px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://western-apricot-9sfpzxe5a8.edgeone.app/DSC02555.jpg%20(1).jpeg" 
            alt="Schedule Background" 
            className="w-full h-full object-cover opacity-10 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#faf9f6] via-transparent to-[#faf9f6]" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-rose-500 font-sans uppercase tracking-[0.2em] text-sm mb-4"
            >
              Schedule of Celebrations
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-6xl font-bold text-gray-900"
            >
              The Celebrations
            </motion.h2>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {EVENTS.map((event, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
                className="group bg-[#faf9f6] rounded-3xl p-8 border border-gray-100 hover:border-rose-100 hover:shadow-xl hover:shadow-rose-500/5 transition-all duration-500"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-rose-500 shadow-sm mb-8 group-hover:scale-110 group-hover:bg-rose-50 group-hover:rotate-6 transition-all duration-500">
                  {event.icon}
                </div>
                
                <div className="mb-6">
                  <p className="text-rose-500 font-sans font-bold text-sm uppercase tracking-widest mb-1 group-hover:translate-x-1 transition-transform duration-500">{event.day}</p>
                  <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors duration-500">{event.date}</h3>
                  {event.time && (
                    <div className="flex items-center text-gray-500 text-sm group-hover:text-gray-700 transition-colors duration-500">
                      <Clock className="w-4 h-4 mr-2 group-hover:animate-spin-slow" />
                      <span>{event.time}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-serif text-xl text-rose-600 font-semibold leading-tight group-hover:translate-x-1 transition-transform duration-500">{event.title}</h4>
                  <div className="space-y-4">
                    <div className="flex items-start text-gray-600 group-hover:text-gray-800 transition-colors duration-500">
                      <MapPin className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-gray-400 group-hover:text-rose-400 group-hover:animate-bounce" />
                      <div>
                        <p className="font-bold text-gray-900">{event.location}</p>
                        <p className="text-sm leading-relaxed mb-4">{event.address}</p>
                        <a 
                          href={event.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-rose-500 text-sm font-bold uppercase tracking-widest hover:text-rose-600 transition-colors group/link"
                        >
                          <span>View on Maps</span>
                          <ChevronDown className="w-4 h-4 ml-1 -rotate-90 group-hover/link:translate-x-1 transition-transform" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Countdown Section */}
      <section id="countdown" className="relative py-32 md:py-48 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://interested-tan-gwxaponvw8.edgeone.app/IMG_3971.JPG.jpeg" 
            alt="Countdown Background" 
            className="w-full h-full object-cover grayscale opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-rose-900/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">Counting Down</h2>
            <p className="text-white/70 font-sans uppercase tracking-[0.3em] text-sm mb-16">To Our Big Day</p>
            
            <Countdown />

            <div className="mt-20 text-white/90 font-serif text-xl md:text-2xl italic">
              <p>04th May · 2026</p>
              <p className="mt-2 text-white/60 text-sm not-italic uppercase tracking-widest">Shiralakoppa, Shivamoga</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-white border-t border-gray-100 text-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">Dr. Pavan & Manasa</h3>
          <p className="text-rose-500 font-serif italic text-lg mb-8">Forever Begins Here</p>
          
          <div className="flex justify-center space-x-6 mb-12">
            <div className="h-[1px] w-12 bg-gray-200 self-center" />
            <Heart className="w-6 h-6 text-rose-200 fill-rose-200" />
            <div className="h-[1px] w-12 bg-gray-200 self-center" />
          </div>

          <div className="space-y-2 text-gray-400 text-xs uppercase tracking-[0.2em]">
            <p>Made with love</p>
            <p>for a lifetime of togetherness</p>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
