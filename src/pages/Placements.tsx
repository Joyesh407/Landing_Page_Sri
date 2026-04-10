import { motion } from 'motion/react';
import { 
  TrendingUp, Award, Briefcase, Users, 
  CheckCircle2, Quote, ArrowUpRight, Building2
} from 'lucide-react';
import { cn } from '../lib/utils';

const stats = [
  { label: 'Placement Rate', value: '95%', icon: CheckCircle2, sub: 'Consistently high' },
  { label: 'Highest Package', value: '₹18 LPA', icon: TrendingUp, sub: 'In 2025' },
  { label: 'Avg. Package', value: '₹6.5 LPA', icon: Briefcase, sub: 'Across all schools' },
  { label: 'Recruiters', value: '40+', icon: Building2, sub: 'Global & Local' },
];

const chartData = [
  { year: '2021', value: 75 },
  { year: '2022', value: 82 },
  { year: '2023', value: 88 },
  { year: '2024', value: 92 },
  { year: '2025', value: 95 },
];

const partners = [
  'Wipro', 'TCS', 'HDFC', 'Axis Bank', 'ICICI', 'Bajaj', 'Genpact', 'Apollo', 'BMW', 'Pantaloons', 'ITC', 'Hitachi',
  'Shoppers Stop', 'Collabera', 'Motherson', 'Amazon', 'Google', 'Microsoft', 'Infosys', 'Cognizant', 'Capgemini', 'Deloitte', 'KPMG', 'EY'
];

const testimonials = [
  {
    name: 'Rahul Sharma',
    company: 'Wipro',
    role: 'Software Engineer',
    image: 'https://picsum.photos/seed/student1/200/200',
    quote: 'The placement cell at Srinath University provided me with the right training and opportunities to land my dream job at Wipro.'
  },
  {
    name: 'Priya Kumari',
    company: 'HDFC Bank',
    role: 'Relationship Manager',
    image: 'https://picsum.photos/seed/student2/200/200',
    quote: 'The mock interviews and personality development sessions were crucial in building my confidence for the corporate world.'
  },
  {
    name: 'Amit Singh',
    company: 'TCS',
    role: 'System Analyst',
    image: 'https://picsum.photos/seed/student3/200/200',
    quote: 'I am grateful for the industry-aligned curriculum that made me job-ready from day one.'
  }
];

export default function Placements() {
  return (
    <div className="pt-32 pb-24 bg-ivory dark:bg-navy min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 dark:text-white">Placements & Careers</h1>
          <p className="text-lg text-text-muted dark:text-gray-400">
            Bridging the gap between academia and industry. Our dedicated placement cell ensures that every student is equipped for a successful career.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-[32px] border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <stat.icon size={24} />
              </div>
              <p className="text-sm font-bold text-text-muted dark:text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-3xl font-black dark:text-white mb-2">{stat.value}</h3>
              <p className="text-xs text-primary font-semibold">{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Chart Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 dark:text-white">Consistent Growth</h2>
            <p className="text-text-muted dark:text-gray-400 mb-8 text-lg leading-relaxed">
              Our placement records show a steady upward trend, reflecting the increasing trust of top recruiters in our academic quality and student capabilities.
            </p>
            <div className="space-y-6">
              {[
                'Industry-aligned curriculum updated annually',
                'Dedicated 24/7 placement support cell',
                'Regular guest lectures from industry leaders',
                'Soft skills and personality development workshops'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-sm font-medium dark:text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-10 rounded-[40px] border border-gray-100 dark:border-gray-700 shadow-sm"
          >
            <h4 className="font-bold mb-10 dark:text-white flex items-center gap-2">
              Placement Rate (%) <ArrowUpRight size={18} className="text-primary" />
            </h4>
            <div className="flex items-end justify-between h-64 gap-4">
              {chartData.map((data, i) => (
                <div key={data.year} className="flex-1 flex flex-col items-center gap-4 group">
                  <div className="w-full relative flex flex-col justify-end h-full">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${data.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="w-full bg-primary/20 group-hover:bg-primary/40 rounded-t-xl transition-colors relative"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        {data.value}%
                      </div>
                    </motion.div>
                  </div>
                  <span className="text-xs font-bold text-text-muted dark:text-gray-500">{data.year}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Recruiter Wall */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Our Top Recruiters</h2>
            <p className="text-text-muted dark:text-gray-400">Join the ranks of our alumni working at world-class organizations.</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {partners.map((partner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05 }}
                className="bg-white dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer group"
              >
                <span className="text-lg font-black text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors tracking-tighter uppercase">
                  {partner}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Student Success Stories</h2>
            <p className="text-text-muted dark:text-gray-400">Hear from our graduates who are making their mark in the industry.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-[32px] border border-gray-100 dark:border-gray-700 shadow-sm relative"
              >
                <Quote size={40} className="text-primary/10 absolute top-8 right-8" />
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold dark:text-white">{t.name}</h4>
                    <p className="text-xs text-primary font-semibold">{t.role} @ {t.company}</p>
                  </div>
                </div>
                <p className="text-sm text-text-muted dark:text-gray-400 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
