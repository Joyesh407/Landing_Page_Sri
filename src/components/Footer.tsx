import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const footerLinks = [
  {
    title: 'Quick Links',
    links: [
      { name: 'About Us', path: '/' },
      { name: 'Programs', path: '/programs' },
      { name: 'Admissions', path: '/admissions' },
      { name: 'Placements', path: '/placements' },
      { name: 'Notice Board', path: '/notices' },
    ],
  },
  {
    title: 'Schools',
    links: [
      { name: 'Engineering', path: '/programs' },
      { name: 'Management', path: '/programs' },
      { name: 'Information Technology', path: '/programs' },
      { name: 'Pharmacy', path: '/programs' },
      { name: 'Fine Arts', path: '/programs' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Student Portal', path: '#' },
      { name: 'Library', path: '#' },
      { name: 'E-Learning', path: '#' },
      { name: 'Anti-Ragging', path: '#' },
      { name: 'Grievance Redressal', path: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-navy border-t border-gray-200 dark:border-gray-800 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
                S
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none dark:text-white">SRINATH</span>
                <span className="text-[10px] font-medium tracking-widest uppercase opacity-80 dark:text-gray-400">University</span>
              </div>
            </Link>
            <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
              Ranked among the Top Universities in Jharkhand. Committed to excellence in education, research, and innovation.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-text-muted dark:text-gray-400 hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-6 dark:text-white">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-text-muted dark:text-gray-400 hover:text-primary dark:hover:text-primary text-sm transition-colors flex items-center gap-1 group"
                    >
                      {link.name}
                      {link.path === '#' && <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-y border-gray-100 dark:border-gray-800 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-text-muted dark:text-gray-500">Address</p>
              <p className="text-sm font-medium dark:text-gray-300">Adityapur, Jamshedpur, Jharkhand</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-text-muted dark:text-gray-500">Phone</p>
              <p className="text-sm font-medium dark:text-gray-300">+91 9234459983</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-text-muted dark:text-gray-500">Email</p>
              <p className="text-sm font-medium dark:text-gray-300">info@srinathuniversity.ac.in</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-muted dark:text-gray-500">
            © {new Date().getFullYear()} Srinath University. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-text-muted dark:text-gray-500">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
