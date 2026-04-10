import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, BookOpen, Clock, GraduationCap, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const schools = [
  'All Schools',
  'Engineering',
  'Commerce & Management',
  'Information Technology',
  'Science',
  'Health & Allied Science',
  'Pharmacy',
  'Fine Arts',
  'Education'
];

const levels = ['All Levels', 'UG', 'PG', 'PhD', 'Diploma'];

const programsData = [
  { id: 1, name: 'B.Tech Computer Science', school: 'Engineering', level: 'UG', duration: '4 Years', description: 'Comprehensive study of computer systems and software engineering.' },
  { id: 2, name: 'BCA (Gen AI)', school: 'Information Technology', level: 'UG', duration: '3 Years', description: 'Specialized program focusing on Generative AI and modern web technologies.' },
  { id: 3, name: 'MBA', school: 'Commerce & Management', level: 'PG', duration: '2 Years', description: 'Master of Business Administration with various specializations.' },
  { id: 4, name: 'BBA Digital Marketing', school: 'Commerce & Management', level: 'UG', duration: '3 Years', description: 'Modern business management with a focus on digital growth strategies.' },
  { id: 5, name: 'B.Pharm', school: 'Pharmacy', level: 'UG', duration: '4 Years', description: 'Foundational degree in pharmaceutical sciences and healthcare.' },
  { id: 6, name: 'BFA', school: 'Fine Arts', level: 'UG', duration: '4 Years', description: 'Bachelor of Fine Arts for creative minds in visual arts.' },
  { id: 7, name: 'B.Sc Agriculture', school: 'Science', level: 'UG', duration: '4 Years', description: 'Scientific study of agricultural practices and sustainability.' },
  { id: 8, name: 'MCA', school: 'Information Technology', level: 'PG', duration: '2 Years', description: 'Advanced computer applications and software development.' },
  { id: 9, name: 'M.Tech Data Science & AI', school: 'Engineering', level: 'PG', duration: '2 Years', description: 'Specialized postgraduate degree in data analytics and AI.' },
  { id: 10, name: 'Ph.D in Management', school: 'Commerce & Management', level: 'PhD', duration: '3-5 Years', description: 'Doctoral research in various management disciplines.' },
  { id: 11, name: 'Diploma in Pharmacy', school: 'Pharmacy', level: 'Diploma', duration: '2 Years', description: 'Professional diploma in pharmaceutical practices.' },
  { id: 12, name: 'B.Sc Biotechnology', school: 'Science', level: 'UG', duration: '3 Years', description: 'Study of biological systems and technological applications.' },
];

export default function Programs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSchool, setSelectedSchool] = useState('All Schools');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');

  const filteredPrograms = useMemo(() => {
    return programsData.filter(program => {
      const matchesSearch = program.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSchool = selectedSchool === 'All Schools' || program.school === selectedSchool;
      const matchesLevel = selectedLevel === 'All Levels' || program.level === selectedLevel;
      return matchesSearch && matchesSchool && matchesLevel;
    });
  }, [searchQuery, selectedSchool, selectedLevel]);

  return (
    <div className="pt-32 pb-24 bg-ivory dark:bg-navy min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 dark:text-white">Program Explorer</h1>
          <p className="text-text-muted dark:text-gray-400 max-w-2xl">
            Discover our wide range of undergraduate, postgraduate, and doctoral programs designed to shape your professional future.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search programs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-ivory dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all dark:text-white"
              />
            </div>

            {/* School Filter */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <select 
                value={selectedSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-ivory dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all dark:text-white appearance-none cursor-pointer"
              >
                {schools.map(school => (
                  <option key={school} value={school}>{school}</option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div className="relative">
              <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <select 
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-ivory dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-primary transition-all dark:text-white appearance-none cursor-pointer"
              >
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-end md:justify-start lg:justify-end px-4">
              <span className="text-sm font-medium text-text-muted dark:text-gray-400">
                Showing {filteredPrograms.length} programs
              </span>
            </div>
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program) => (
              <motion.div
                key={program.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all group flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full border border-primary/20">
                    {program.level}
                  </span>
                  <div className="flex items-center gap-1.5 text-text-muted dark:text-gray-500 text-xs font-medium">
                    <Clock size={14} /> {program.duration}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3 dark:text-white group-hover:text-primary transition-colors">
                  {program.name}
                </h3>
                <p className="text-sm text-text-muted dark:text-gray-400 mb-6 flex-grow">
                  {program.description}
                </p>
                
                <div className="pt-6 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-text-muted dark:text-gray-500">
                    <BookOpen size={14} /> {program.school}
                  </div>
                  <button className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPrograms.length === 0 && (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-bold dark:text-white mb-2">No programs found</h3>
            <p className="text-text-muted dark:text-gray-400">Try adjusting your filters or search query.</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedSchool('All Schools');
                setSelectedLevel('All Levels');
              }}
              className="mt-6 text-primary font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
