import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, User, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

const Blogs: React.FC = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const itemsPerPage = 9;

  useEffect(() => {
    api.getBlogs()
      .then(res => {
        setBlogs(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredBlogs = blogs.filter(b =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredBlogs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-clinic-primary font-bold mb-4">Educational Articles & Blogs</h1>
          <p className="text-slate-500 text-sm md:text-base font-semibold max-w-2xl mx-auto">
            Stay informed with dental tips, hygiene guides, and cosmetic dentistry articles written by Dr. Satish Kumar.
          </p>
        </motion.div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-16 relative">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // reset to first page on search
            }}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-clinic-primary/10 focus:outline-none focus:ring-2 focus:ring-clinic-gold focus:border-transparent text-sm shadow-sm transition-all"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-3xl h-96 border border-clinic-primary/5 animate-pulse" />
            ))}
          </div>
        ) : currentItems.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {currentItems.map((b, idx) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx % 3) * 0.05 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-clinic-primary/5 hover:border-clinic-gold/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-full h-48 bg-slate-100 overflow-hidden">
                      <img 
                        src={b.imageUrl || 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'} 
                        alt={b.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-8">
                      {/* Meta */}
                      <div className="flex items-center space-x-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                        <span className="flex items-center"><Calendar className="w-3.5 h-3.5 text-clinic-gold mr-1" /> {formatDate(b.createdAt)}</span>
                        <span className="flex items-center"><Clock className="w-3.5 h-3.5 text-clinic-gold mr-1" /> {b.readTime}</span>
                      </div>
                      
                      <h3 className="text-base font-serif font-bold text-clinic-primary mb-3 leading-tight line-clamp-2">{b.title}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 font-medium">{b.summary}</p>
                    </div>
                  </div>

                  <div className="p-8 pt-0 border-t border-slate-50 flex items-center justify-between mt-4">
                    <span className="flex items-center text-[10px] text-slate-400 font-bold uppercase"><User className="w-3.5 h-3.5 text-clinic-gold mr-1" /> {b.author}</span>
                    <Link
                      to={`/blogs/${b.slug}`}
                      className="inline-flex items-center text-xs font-bold text-clinic-gold hover:text-clinic-primary transition-colors group"
                    >
                      Read Post <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center space-x-2.5 mt-16 font-semibold">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-xs border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent text-slate-500 transition-colors"
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 text-xs rounded-xl border transition-all ${currentPage === page ? 'bg-clinic-primary text-white border-clinic-primary shadow-sm' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-xs border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent text-slate-500 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12 text-slate-400 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-8 h-8 mx-auto mb-3 text-slate-300" />
            No articles found matching your query.
          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
