import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, FileText, ExternalLink, Filter, Bell, Download } from 'lucide-react';
import { cn } from '../lib/utils';

const categories = ['All', 'Exam', 'Fee', 'Results', 'Events', 'General'];

const noticesData = [
  { id: 1, title: 'End Semester Examination Schedule - Spring 2026', category: 'Exam', date: 'Apr 10, 2026', tag: 'Important', link: '#' },
  { id: 2, title: 'Last Date for Semester Fee Payment Extended', category: 'Fee', date: 'Apr 08, 2026', tag: 'New', link: '#' },
  { id: 3, title: 'Results Declared: B.Tech 5th Semester (Winter 2025)', category: 'Results', date: 'Apr 05, 2026', tag: 'Results', link: '#' },
  { id: 4, title: 'Annual Cultural Fest "Srinath Utsav" Registration', category: 'Events', date: 'Apr 02, 2026', tag: 'Events', link: '#' },
  { id: 5, title: 'Holiday Notice: Ambedkar Jayanti', category: 'General', date: 'Mar 30, 2026', tag: 'Holiday', link: '#' },
  { id: 6, title: 'Workshop on Cyber Security & Ethical Hacking', category: 'Events', date: 'Mar 28, 2026', tag: 'Workshop', link: '#' },
  { id: 7, title: 'Ph.D Course Work Examination Notification', category: 'Exam', date: 'Mar 25, 2026', tag: 'Important', link: '#' },
  { id: 8, title: 'Scholarship Application Form 2026-27', category: 'General', date: 'Mar 22, 2026', tag: 'Scholarship', link: '#' },
];

export default function Notices() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNotices = useMemo(() => {
    return noticesData.filter(notice => {
      const matchesTab = activeTab === 'All' || notice.category === activeTab;
      const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="pt-32 pb-24 bg-ivory dark:bg-navy min-h-screen transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold mb-4 dark:text-white flex items-center justify-center md:justify-start gap-3">
              Notice Board <Bell className="text-primary animate-bounce" size={28} />
            </h1>
            <p className="text-text-muted dark:text-gray-400">
              Stay updated with the latest official announcements and notifications.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search notices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary transition-all dark:text-white"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-bold transition-all",
                activeTab === cat 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "bg-white dark:bg-gray-800 text-text-muted dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Notice List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredNotices.map((notice, i) => (
              <motion.div
                key={notice.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all group flex flex-col md:flex-row items-start md:items-center gap-6"
              >
                {/* Date Badge */}
                <div className="flex flex-col items-center justify-center w-20 h-20 bg-ivory dark:bg-gray-900 rounded-2xl shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                    {notice.date.split(' ')[0]}
                  </span>
                  <span className="text-xl font-black">
                    {notice.date.split(' ')[1].replace(',', '')}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                      notice.tag === 'Important' ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" :
                      notice.tag === 'New' ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" :
                      "bg-primary/10 text-primary dark:bg-primary/20"
                    )}>
                      {notice.tag}
                    </span>
                    <span className="text-xs font-medium text-text-muted dark:text-gray-500 flex items-center gap-1">
                      <Filter size={12} /> {notice.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold dark:text-white group-hover:text-primary transition-colors leading-snug">
                    {notice.title}
                  </h3>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 shrink-0 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-gray-50 dark:border-gray-700">
                  <a 
                    href={notice.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 px-4 py-2 bg-ivory dark:bg-gray-900 text-text-muted dark:text-gray-400 rounded-xl text-sm font-bold hover:bg-primary hover:text-white transition-all"
                  >
                    <Download size={16} /> PDF
                  </a>
                  <button className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredNotices.length === 0 && (
            <div className="text-center py-24">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                <FileText size={32} />
              </div>
              <h3 className="text-xl font-bold dark:text-white mb-2">No notices found</h3>
              <p className="text-text-muted dark:text-gray-400">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>

        {/* Pagination Placeholder */}
        <div className="mt-12 flex justify-center gap-2">
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              className={cn(
                "w-10 h-10 rounded-xl font-bold text-sm transition-all",
                p === 1 ? "bg-primary text-white" : "bg-white dark:bg-gray-800 text-text-muted dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
