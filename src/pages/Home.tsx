import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { 
  Users, BookOpen, Handshake, ArrowRight, 
  GraduationCap, Briefcase, Globe, Award,
  Calendar, ChevronLeft, ChevronRight, PlayCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

// --- Components ---

function StatCounter({ target, label, suffix = "", icon: Icon }: { target: number, label: string, suffix?: string, icon: any }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 1600;
      const startTime = performance.now();

      const update = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Cubic ease-out: 1 - (1 - progress)^3
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.floor(easeOut * target);
        
        setCount(currentCount);

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
        <Icon size={24} />
      </div>
      <span className="text-3xl font-bold dark:text-white mb-1">
        {count}{suffix}
      </span>
      <span className="text-sm text-text-muted dark:text-gray-400 font-medium uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

const schools = [
  { name: 'Engineering', icon: GraduationCap, count: 12 },
  { name: 'Commerce & Management', icon: Briefcase, count: 8 },
  { name: 'Information Technology', icon: Globe, count: 6 },
  { name: 'Science', icon: BookOpen, count: 5 },
  { name: 'Health & Allied Science', icon: Award, count: 4 },
  { name: 'Pharmacy', icon: Award, count: 3 },
  { name: 'Fine Arts', icon: Award, count: 4 },
  { name: 'Education', icon: Award, count: 2 },
];

const partners = [
  'Wipro', 'TCS', 'HDFC', 'Axis Bank', 'ICICI', 'Bajaj', 'Genpact', 'Apollo', 'BMW', 'Pantaloons', 'ITC', 'Hitachi'
];

const programs = [
  'B.Tech Computer Science', 'BCA (Gen AI)', 'MBA', 'BBA Digital Marketing', 'B.Pharm', 'BFA', 'B.Sc Agriculture', 'MCA', 'M.Tech Data Science', 'Ph.D'
];

// --- Main Page ---

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle Network Effect
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 55;
    const connectionDistance = 90;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor(w: number, h: number) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.size = Math.random() * 2 + 1;
      }

      update(w: number, h: number) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(129, 140, 248, 0.6)';
        ctx.fill();
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas.width, canvas.height));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.update(canvas.width, canvas.height);
        p.draw(ctx);

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${0.4 * (1 - dist / connectionDistance)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center bg-navy overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 z-0 pointer-events-none opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy/80 z-0" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6 border border-primary/20">
                Admissions Open 2026-27
              </span>
              <h1 className="hero-title text-white mb-6">
                Shape Your Future at <span className="text-primary">Srinath University</span>
              </h1>
              <p className="text-lg text-gray-300 mb-10 leading-relaxed">
                Empowering minds through innovation, research, and excellence. Join Jharkhand's premier educational destination and build a career that matters.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/admissions" className="px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/30 hover:bg-primary/90 hover:-translate-y-1 transition-all flex items-center gap-2">
                  Apply Now <ArrowRight size={18} />
                </Link>
                <Link to="/programs" className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-2xl font-bold backdrop-blur-md hover:bg-white/20 transition-all">
                  Explore Programs
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="grid grid-cols-3 gap-8 mt-16 border-t border-white/10 pt-12"
            >
              <div className="text-white">
                <p className="text-3xl font-bold mb-1">4200+</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Students</p>
              </div>
              <div className="text-white">
                <p className="text-3xl font-bold mb-1">50+</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Programs</p>
              </div>
              <div className="text-white">
                <p className="text-3xl font-bold mb-1">40+</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Partners</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Marquee Strip */}
      <div className="bg-primary py-4 overflow-hidden relative z-20">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...programs, ...programs].map((prog, i) => (
            <span key={i} className="text-white font-bold text-sm uppercase tracking-widest mx-12 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
              {prog}
            </span>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section className="py-24 bg-ivory dark:bg-navy transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/university/800/1000" 
                  alt="University Campus" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl max-w-[240px] border border-gray-100 dark:border-gray-700">
                <p className="text-primary font-bold text-4xl mb-1">10+</p>
                <p className="text-sm font-semibold dark:text-white">Years of Academic Excellence</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-bold text-sm uppercase tracking-widest mb-4 block">About Srinath</span>
              <h2 className="text-4xl font-bold mb-8 dark:text-white">A Legacy of Learning and Innovation</h2>
              <p className="text-text-muted dark:text-gray-400 mb-6 text-lg leading-relaxed">
                Srinath University is a premier institution dedicated to providing high-quality education and fostering an environment of intellectual growth. Located in the heart of Jamshedpur, we offer a diverse range of programs designed to meet the demands of the modern world.
              </p>
              <p className="text-text-muted dark:text-gray-400 mb-10 text-lg leading-relaxed">
                Our campus is equipped with state-of-the-art facilities, and our faculty members are experts in their respective fields, committed to mentoring the next generation of leaders.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold dark:text-white mb-1">UGC Recognized</h4>
                    <p className="text-xs text-text-muted dark:text-gray-500">Accredited by the highest educational standards.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <PlayCircle size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold dark:text-white mb-1">Modern Labs</h4>
                    <p className="text-xs text-text-muted dark:text-gray-500">Advanced infrastructure for hands-on learning.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Schools Grid */}
      <section className="py-24 bg-white dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Our Schools</h2>
            <p className="text-text-muted dark:text-gray-400">Diverse academic disciplines tailored to your career aspirations.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {schools.map((school, i) => (
              <motion.div
                key={school.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="p-8 bg-ivory dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 group cursor-pointer"
              >
                <div className="w-14 h-14 bg-white dark:bg-gray-700 rounded-2xl flex items-center justify-center text-primary mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                  <school.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2 dark:text-white group-hover:text-primary transition-colors">{school.name}</h3>
                <p className="text-sm text-text-muted dark:text-gray-400 mb-6">{school.count}+ Programs Offered</p>
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  Learn More <ChevronRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-ivory dark:bg-navy transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCounter target={4200} label="Students" suffix="+" icon={Users} />
            <StatCounter target={50} label="Programs" suffix="+" icon={BookOpen} />
            <StatCounter target={40} label="Partners" suffix="+" icon={Handshake} />
            <StatCounter target={95} label="Placement" suffix="%" icon={Award} />
          </div>
        </div>
      </section>

      {/* Placement Partners */}
      <section className="py-24 bg-white dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Our Placement Partners</h2>
            <p className="text-text-muted dark:text-gray-400">Leading companies that trust our graduates.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {partners.map((partner) => (
              <div key={partner} className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all cursor-pointer">
                <span className="text-xl font-black text-gray-400 dark:text-gray-600 tracking-tighter uppercase">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Strip */}
      <section className="py-24 bg-ivory dark:bg-navy transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4 dark:text-white">Upcoming Events</h2>
              <p className="text-text-muted dark:text-gray-400">Stay updated with the latest happenings on campus.</p>
            </div>
            <Link to="/notices" className="text-primary font-bold flex items-center gap-2 hover:underline">
              View All Events <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm group"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/event${i}/600/400`} 
                    alt="Event" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white dark:bg-gray-900 px-3 py-1 rounded-xl shadow-lg flex flex-col items-center">
                    <span className="text-xs font-bold text-primary uppercase">Apr</span>
                    <span className="text-xl font-black dark:text-white">{15 + i}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest mb-3">
                    <Calendar size={14} /> Workshop
                  </div>
                  <h3 className="text-xl font-bold mb-4 dark:text-white group-hover:text-primary transition-colors">
                    {i === 1 ? 'AI & Machine Learning Workshop' : i === 2 ? 'Annual Cultural Fest 2026' : 'National Tech Symposium'}
                  </h3>
                  <p className="text-sm text-text-muted dark:text-gray-400 mb-6 line-clamp-2">
                    Join us for an immersive experience with industry experts and hands-on learning sessions.
                  </p>
                  <button className="text-sm font-bold flex items-center gap-2 dark:text-white">
                    Read More <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-white dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Campus Gallery</h2>
            <p className="text-text-muted dark:text-gray-400">A glimpse into life at Srinath University.</p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="break-inside-avoid rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group"
              >
                <img 
                  src={`https://picsum.photos/seed/gallery${i}/${i % 2 === 0 ? '600/800' : '600/400'}`} 
                  alt="Gallery" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to Start Your Journey?</h2>
          <p className="text-xl text-white/80 mb-12">
            Join thousands of students who are building their future at Srinath University. Applications are now open for the 2026 academic year.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/admissions" className="px-10 py-5 bg-white text-primary rounded-2xl font-bold text-lg shadow-2xl hover:-translate-y-1 transition-all">
              Apply Now
            </Link>
            <Link to="/contact" className="px-10 py-5 bg-primary border-2 border-white/30 text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
