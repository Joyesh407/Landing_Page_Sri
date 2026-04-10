import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, Phone, MapPin, Send, 
  Clock, MessageSquare, Globe, 
  Facebook, Twitter, Instagram, Linkedin
} from 'lucide-react';
import { cn } from '../lib/utils';

const contactInfo = [
  { 
    title: 'Visit Us', 
    content: 'Dindli, Adityapur, Jamshedpur, Jharkhand 831013', 
    icon: MapPin,
    color: 'bg-blue-500'
  },
  { 
    title: 'Call Us', 
    content: '+91 9234459983 / 0657-238-3113', 
    icon: Phone,
    color: 'bg-green-500'
  },
  { 
    title: 'Email Us', 
    content: 'info@srinathuniversity.ac.in', 
    icon: Mail,
    color: 'bg-purple-500'
  },
  { 
    title: 'Working Hours', 
    content: 'Mon - Sat: 9:00 AM - 5:00 PM', 
    icon: Clock,
    color: 'bg-orange-500'
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 bg-ivory dark:bg-navy min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 dark:text-white">Get in Touch</h1>
          <p className="text-lg text-text-muted dark:text-gray-400">
            Have questions about admissions, programs, or campus life? Our team is here to help you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-32">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm flex items-start gap-6 group hover:shadow-lg transition-all"
              >
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg", info.color)}>
                  <info.icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold dark:text-white mb-1">{info.title}</h3>
                  <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed">{info.content}</p>
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <div className="bg-primary p-8 rounded-3xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <h3 className="font-bold mb-6 relative z-10">Follow Our Journey</h3>
              <div className="flex gap-4 relative z-10">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <a 
                    key={i} 
                    href="#" 
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-[40px] border border-gray-100 dark:border-gray-700 shadow-sm"
            >
              <h2 className="text-3xl font-bold mb-8 dark:text-white">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-muted dark:text-gray-400 ml-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="w-full px-6 py-4 bg-ivory dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-muted dark:text-gray-400 ml-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      className="w-full px-6 py-4 bg-ivory dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all dark:text-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-muted dark:text-gray-400 ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+91 00000 00000"
                      value={formState.phone}
                      onChange={(e) => setFormState({...formState, phone: e.target.value})}
                      className="w-full px-6 py-4 bg-ivory dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-muted dark:text-gray-400 ml-1">Subject</label>
                    <select 
                      value={formState.subject}
                      onChange={(e) => setFormState({...formState, subject: e.target.value})}
                      className="w-full px-6 py-4 bg-ivory dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all dark:text-white appearance-none"
                    >
                      <option value="">Select Subject</option>
                      <option value="Admissions">Admissions</option>
                      <option value="Programs">Programs</option>
                      <option value="Placements">Placements</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-muted dark:text-gray-400 ml-1">Message</label>
                  <textarea 
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full px-6 py-4 bg-ivory dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all dark:text-white resize-none"
                  />
                </div>
                
                <button 
                  disabled={isSubmitting}
                  className={cn(
                    "w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3",
                    isSuccess 
                      ? "bg-green-500 text-white" 
                      : "bg-primary text-white hover:bg-primary/90 shadow-primary/20"
                  )}
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : isSuccess ? (
                    <>Message Sent! <Send size={20} /></>
                  ) : (
                    <>Send Message <Send size={20} /></>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Map Placeholder */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Find us on Campus</h2>
            <p className="text-text-muted dark:text-gray-400">Visit our beautiful campus in Jamshedpur.</p>
          </div>
          <div className="h-[400px] bg-gray-200 dark:bg-gray-800 rounded-[40px] overflow-hidden relative border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="absolute inset-0 flex items-center justify-center text-text-muted dark:text-gray-500 flex-col gap-4">
              <MapPin size={48} className="text-primary opacity-50" />
              <p className="font-bold">Google Maps Embed Placeholder</p>
              <p className="text-sm">Srinath University, Adityapur, Jamshedpur</p>
            </div>
            {/* Real map would go here */}
            <div className="absolute bottom-8 left-8 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 max-w-xs">
              <h4 className="font-bold dark:text-white mb-2">Main Campus</h4>
              <p className="text-xs text-text-muted dark:text-gray-400 mb-4">Dindli, Adityapur, Jamshedpur, Jharkhand 831013</p>
              <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                Get Directions <Globe size={14} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
