import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, UserPlus, FileText, CreditCard, 
  ChevronDown, ChevronUp, AlertCircle, ArrowRight,
  Download, HelpCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

const steps = [
  { id: 1, title: 'Registration', icon: UserPlus, description: 'Create your account on the admission portal.' },
  { id: 2, title: 'Form Filling', icon: FileText, description: 'Fill in your academic and personal details.' },
  { id: 3, title: 'Document Upload', icon: Download, description: 'Upload scanned copies of required documents.' },
  { id: 4, title: 'Fee Payment', icon: CreditCard, description: 'Pay the application fee online.' },
  { id: 5, title: 'Verification', icon: CheckCircle2, description: 'Wait for document verification and offer letter.' },
];

const fees = [
  { school: 'Engineering (B.Tech)', tuition: '₹45,000', exam: '₹2,500', total: '₹47,500' },
  { school: 'Management (MBA)', tuition: '₹60,000', exam: '₹3,000', total: '₹63,000' },
  { school: 'IT (BCA/MCA)', tuition: '₹35,000', exam: '₹2,000', total: '₹37,000' },
  { school: 'Pharmacy (B.Pharm)', tuition: '₹50,000', exam: '₹2,500', total: '₹52,500' },
  { school: 'Fine Arts (BFA)', tuition: '₹25,000', exam: '₹1,500', total: '₹26,500' },
];

const faqs = [
  { q: 'What is the last date for application?', a: 'The last date for the first round of admissions is June 30th, 2026.' },
  { q: 'Is there an entrance exam?', a: 'Yes, for B.Tech and MBA programs, we conduct the Srinath University Entrance Test (SUET).' },
  { q: 'Are scholarships available?', a: 'We offer merit-based scholarships up to 50% on tuition fees for deserving candidates.' },
  { q: 'Can I apply offline?', a: 'Yes, you can visit our campus in Adityapur to collect and submit the application form manually.' },
];

export default function Admissions() {
  const [activeStep, setActiveStep] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-24 bg-ivory dark:bg-navy min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 dark:text-white">Admissions 2026</h1>
          <p className="text-lg text-text-muted dark:text-gray-400">
            Join a community of innovators and leaders. Follow our simple 5-step process to secure your seat at Srinath University.
          </p>
        </div>

        {/* Stepper */}
        <section className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-12">
            {steps.map((step) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={cn(
                  "relative p-6 rounded-3xl border transition-all text-left group",
                  activeStep === step.id 
                    ? "bg-white dark:bg-gray-800 border-primary shadow-xl shadow-primary/10" 
                    : "bg-white/50 dark:bg-gray-800/30 border-gray-100 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors",
                  activeStep === step.id ? "bg-primary text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-400 group-hover:text-primary"
                )}>
                  <step.icon size={24} />
                </div>
                <h3 className={cn(
                  "font-bold mb-1 transition-colors",
                  activeStep === step.id ? "text-primary" : "text-text-primary dark:text-white"
                )}>
                  {step.title}
                </h3>
                <p className="text-xs text-text-muted dark:text-gray-500 line-clamp-2">{step.description}</p>
                
                {activeStep === step.id && (
                  <motion.div 
                    layoutId="stepIndicator"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rotate-45"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-[40px] shadow-sm border border-gray-100 dark:border-gray-700">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
              >
                <div>
                  <h2 className="text-3xl font-bold mb-6 dark:text-white">
                    Step {activeStep}: {steps[activeStep-1].title}
                  </h2>
                  <p className="text-text-muted dark:text-gray-400 mb-8 text-lg leading-relaxed">
                    {steps[activeStep-1].description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                  <ul className="space-y-4 mb-10">
                    {['Requirement 1', 'Requirement 2', 'Requirement 3'].map((req, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-medium dark:text-gray-300">
                        <CheckCircle2 size={18} className="text-primary" /> {req}
                      </li>
                    ))}
                  </ul>
                  <button className="px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2">
                    Proceed to {steps[activeStep-1].title} <ArrowRight size={18} />
                  </button>
                </div>
                <div className="aspect-video bg-ivory dark:bg-gray-900 rounded-3xl overflow-hidden relative group">
                  <img 
                    src={`https://picsum.photos/seed/step${activeStep}/800/600`} 
                    alt="Step Illustration" 
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                    <p className="text-white font-medium italic">"The application process was seamless and the support team was very helpful."</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Fee Structure */}
        <section className="mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-4 dark:text-white">Fee Structure</h2>
              <p className="text-text-muted dark:text-gray-400">Transparent pricing for all our academic programs (Per Semester).</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-2xl font-bold hover:bg-primary hover:text-white transition-all">
              <Download size={18} /> Download Full Fee PDF
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-[40px] overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-900/50">
                    <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider dark:text-white">School / Program</th>
                    <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider dark:text-white">Tuition Fee</th>
                    <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider dark:text-white">Exam Fee</th>
                    <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider dark:text-white">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {fees.map((fee, i) => (
                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors">
                      <td className="px-8 py-6 font-bold dark:text-gray-300">{fee.school}</td>
                      <td className="px-8 py-6 text-text-muted dark:text-gray-400">{fee.tuition}</td>
                      <td className="px-8 py-6 text-text-muted dark:text-gray-400">{fee.exam}</td>
                      <td className="px-8 py-6 font-bold text-primary">{fee.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-text-muted dark:text-gray-500">
            <AlertCircle size={16} />
            Note: One-time admission fee of ₹10,000 is applicable for all new students.
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Frequently Asked Questions</h2>
            <p className="text-text-muted dark:text-gray-400">Everything you need to know about the admission process.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div 
                key={i}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden"
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left group"
                >
                  <span className="font-bold dark:text-white group-hover:text-primary transition-colors">{faq.q}</span>
                  {openFaq === i ? <ChevronUp size={20} className="text-primary" /> : <ChevronDown size={20} className="text-gray-400" />}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-6 text-text-muted dark:text-gray-400 text-sm leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-primary/5 rounded-3xl border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <HelpCircle size={24} />
              </div>
              <div className="text-left">
                <h4 className="font-bold dark:text-white">Still have questions?</h4>
                <p className="text-sm text-text-muted dark:text-gray-400">Our admission counselors are here to help you.</p>
              </div>
            </div>
            <button className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all">
              Chat with Us
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
