import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Moon, Sun, Search, ChevronRight } from 'lucide-react';
import { useDarkMode } from '../App';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Programs', path: '/programs' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Placements', path: '/placements' },
  { name: 'Campus Life', path: '/campus' },
  { name: 'Notice Board', path: '/notices' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark, toggleDark } = useDarkMode();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
        isScrolled 
          ? 'bg-white/80 dark:bg-navy/80 backdrop-blur-md border-gray-200 dark:border-gray-800 py-3' 
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
              S
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "font-bold text-xl leading-none transition-colors",
                isScrolled || isDark ? "text-text-primary dark:text-white" : "text-white"
              )}>
                SRINATH
              </span>
              <span className={cn(
                "text-[10px] font-medium tracking-widest uppercase opacity-80",
                isScrolled || isDark ? "text-text-muted dark:text-gray-400" : "text-gray-200"
              )}>
                University
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary relative group',
                  location.pathname === link.path 
                    ? 'text-primary' 
                    : isScrolled || isDark ? 'text-text-primary dark:text-gray-300' : 'text-white/90'
                )}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleDark}
              className={cn(
                "p-2 rounded-full transition-colors",
                isScrolled || isDark ? "hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary dark:text-white" : "hover:bg-white/10 text-white"
              )}
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <button
              className={cn(
                "hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all",
                isScrolled || isDark 
                  ? "bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/20" 
                  : "bg-white text-primary hover:bg-white/90"
              )}
            >
              Apply Now
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "lg:hidden p-2 rounded-full transition-colors",
                isScrolled || isDark ? "text-text-primary dark:text-white" : "text-white"
              )}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 25 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-white dark:bg-navy z-50 lg:hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 flex justify-between items-center border-b border-gray-100 dark:border-gray-800">
                <span className="font-bold text-lg dark:text-white">Menu</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full dark:text-white"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-grow overflow-y-auto py-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      "flex items-center justify-between px-6 py-4 text-base font-medium transition-colors",
                      location.pathname === link.path 
                        ? "bg-primary/10 text-primary" 
                        : "text-text-primary dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    )}
                  >
                    {link.name}
                    <ChevronRight size={16} className="opacity-50" />
                  </Link>
                ))}
              </div>

              <div className="p-6 border-t border-gray-100 dark:border-gray-800">
                <button className="w-full bg-primary text-white py-3 rounded-xl font-bold shadow-lg shadow-primary/20">
                  Apply Now
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
