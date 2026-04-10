import { motion } from 'motion/react';
import { 
  Library, Wifi, Coffee, Dumbbell, 
  Bus, ShieldCheck, HeartPulse, Users2,
  Monitor, Microscope, Music, Camera
} from 'lucide-react';
import { cn } from '../lib/utils';

const facilities = [
  { name: 'Central Library', icon: Library, desc: 'Over 50,000 books and digital resources with a quiet study environment.' },
  { name: 'Smart Classrooms', icon: Monitor, desc: 'Equipped with interactive boards and high-speed internet for modern learning.' },
  { name: 'Advanced Labs', icon: Microscope, desc: 'State-of-the-art laboratories for Engineering, Pharmacy, and Science.' },
  { name: 'Wi-Fi Campus', icon: Wifi, desc: 'High-speed connectivity across the entire campus for students and faculty.' },
  { name: 'Cafeteria', icon: Coffee, desc: 'Hygienic and diverse food options providing a perfect place for relaxation.' },
  { name: 'Gymnasium', icon: Dumbbell, desc: 'Modern fitness equipment to promote physical well-being among students.' },
  { name: 'Transport', icon: Bus, desc: 'Fleet of buses connecting all major parts of Jamshedpur to the campus.' },
  { name: 'Security', icon: ShieldCheck, desc: '24/7 CCTV surveillance and professional security personnel for safety.' },
];

const studentGroups = [
  { name: 'NCC (National Cadet Corps)', icon: ShieldCheck, color: 'bg-green-500', desc: 'Developing character, discipline, and leadership among students.' },
  { name: 'NSS (National Service Scheme)', icon: HeartPulse, color: 'bg-red-500', desc: 'Fostering social responsibility through community service.' },
  { name: 'Cultural Club', icon: Music, color: 'bg-purple-500', desc: 'Platform for music, dance, and drama enthusiasts.' },
  { name: 'Photography Club', icon: Camera, color: 'bg-blue-500', desc: 'Capturing campus life through the lens.' },
];

export default function Campus() {
  return (
    <div className="pt-32 pb-24 bg-ivory dark:bg-navy min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 dark:text-white">Campus Life</h1>
          <p className="text-lg text-text-muted dark:text-gray-400">
            A vibrant environment designed for holistic development. Explore the world-class infrastructure and diverse student activities at Srinath University.
          </p>
        </div>

        {/* Infrastructure Grid */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold dark:text-white">World-Class Infrastructure</h2>
            <div className="h-px bg-gray-200 dark:bg-gray-800 flex-grow" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-[32px] border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <f.icon size={24} />
                </div>
                <h3 className="text-lg font-bold mb-3 dark:text-white">{f.name}</h3>
                <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Image Section */}
        <section className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-[40px] overflow-hidden shadow-2xl aspect-video"
          >
            <img 
              src="https://picsum.photos/seed/campus-main/1200/800" 
              alt="Campus Main Building" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="space-y-8">
            <h2 className="text-4xl font-bold dark:text-white">A Home Away From Home</h2>
            <p className="text-lg text-text-muted dark:text-gray-400 leading-relaxed">
              Our campus is more than just buildings; it's a community where students from diverse backgrounds come together to learn, grow, and create lasting memories.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                <p className="text-primary font-bold text-2xl mb-1">25+</p>
                <p className="text-xs text-text-muted dark:text-gray-500 uppercase tracking-wider">Acre Campus</p>
              </div>
              <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                <p className="text-primary font-bold text-2xl mb-1">100%</p>
                <p className="text-xs text-text-muted dark:text-gray-500 uppercase tracking-wider">Safe Environment</p>
              </div>
            </div>
          </div>
        </section>

        {/* Student Groups */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Student Organizations</h2>
            <p className="text-text-muted dark:text-gray-400">Engage in activities that build leadership and character.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {studentGroups.map((group, i) => (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-8 rounded-[32px] border border-gray-100 dark:border-gray-700 flex items-center gap-8 group hover:shadow-lg transition-all"
              >
                <div className={cn("w-20 h-20 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg", group.color)}>
                  <group.icon size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">{group.name}</h3>
                  <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed">
                    {group.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Health & Support */}
        <section className="bg-primary rounded-[40px] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <h2 className="text-4xl font-bold text-white mb-8">Health & Student Support</h2>
              <p className="text-lg text-white/80 mb-10">
                The well-being of our students is our top priority. We provide comprehensive support services to ensure a healthy and balanced campus life.
              </p>
              <div className="space-y-4">
                {[
                  '24/7 Medical Assistance & Ambulance',
                  'Professional Counseling Services',
                  'Anti-Ragging Helpline',
                  'Women Grievance Cell'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-white font-medium">
                    <CheckCircle2 size={18} className="text-white/60" /> {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="aspect-square bg-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col items-center justify-center text-center">
                <HeartPulse size={40} className="text-white mb-4" />
                <p className="text-white font-bold">Medical Center</p>
              </div>
              <div className="aspect-square bg-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col items-center justify-center text-center">
                <Users2 size={40} className="text-white mb-4" />
                <p className="text-white font-bold">Counseling</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function CheckCircle2({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
  );
}
