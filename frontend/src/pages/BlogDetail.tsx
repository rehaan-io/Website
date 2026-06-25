import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ChevronRight, ShieldAlert } from 'lucide-react';
import { api } from '../services/api';

const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [blog, setBlog] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      setLoading(true);
      api.getBlogBySlug(slug)
        .then(res => {
          setBlog(res);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto space-y-6">
        <div className="h-6 bg-slate-200 rounded-xl w-1/4 animate-pulse" />
        <div className="h-12 bg-slate-200 rounded-xl w-3/4 animate-pulse" />
        <div className="h-96 bg-slate-200 rounded-3xl animate-pulse" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="pt-32 pb-20 px-6 text-center max-w-md mx-auto">
        <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h2 className="text-xl font-serif font-bold text-clinic-primary mb-2">Article Not Found</h2>
        <p className="text-xs text-slate-500 font-medium mb-6">The educational article you are trying to view does not exist.</p>
        <Link to="/blogs" className="px-5 py-2.5 bg-clinic-primary hover:bg-clinic-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider">Back to Blogs</Link>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 mb-8 border-b border-slate-100 pb-4">
          <Link to="/" className="hover:text-clinic-gold transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/blogs" className="hover:text-clinic-gold transition-colors">Articles</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-clinic-primary truncate max-w-xs">{blog.title}</span>
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-serif text-clinic-primary font-bold mb-6 leading-tight">{blog.title}</h1>
          
          <div className="flex flex-wrap gap-y-2 gap-x-6 items-center text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider border-y border-slate-100 py-3">
            <span className="flex items-center"><User className="w-4 h-4 text-clinic-gold mr-1.5" /> Published by: {blog.author}</span>
            <span className="flex items-center"><Calendar className="w-4 h-4 text-clinic-gold mr-1.5" /> Date: {formatDate(blog.createdAt)}</span>
            <span className="flex items-center"><Clock className="w-4 h-4 text-clinic-gold mr-1.5" /> Read Time: {blog.readTime}</span>
          </div>
        </motion.div>

        {/* Cover Image */}
        <div className="w-full h-80 md:h-[400px] rounded-3xl overflow-hidden shadow-sm mb-10">
          <img 
            src={blog.imageUrl || 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'} 
            alt={blog.title} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Summary Card */}
        <div className="bg-clinic-mint border-l-4 border-clinic-gold p-6 rounded-r-2xl mb-10 text-xs md:text-sm text-clinic-primary font-semibold leading-relaxed">
          {blog.summary}
        </div>

        {/* Blog Content */}
        <div className="prose prose-slate max-w-none text-xs md:text-sm text-slate-600 font-medium leading-relaxed space-y-6">
          {blog.content.split('\n\n').map((paragraph: string, idx: number) => {
            if (paragraph.startsWith('###')) {
              return <h3 key={idx} className="text-lg md:text-xl font-serif font-bold text-clinic-primary pt-4">{paragraph.replace('###', '').trim()}</h3>;
            }
            if (paragraph.startsWith('####')) {
              return <h4 key={idx} className="text-base font-bold text-clinic-primary pt-2">{paragraph.replace('####', '').trim()}</h4>;
            }
            if (paragraph.startsWith('1.') || paragraph.startsWith('-')) {
              const listItems = paragraph.split('\n');
              return (
                <ul key={idx} className="list-disc pl-5 space-y-2.5 my-3">
                  {listItems.map((item, i) => (
                    <li key={i}>{item.replace(/^(-|\d+\.)/, '').trim()}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{paragraph}</p>;
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center bg-white p-8 rounded-3xl shadow-sm border border-clinic-primary/5">
          <div className="mb-4 sm:mb-0 text-center sm:text-left">
            <h4 className="font-serif font-bold text-clinic-primary text-base">Have dental concerns?</h4>
            <p className="text-[11px] text-slate-500 font-medium mt-1">Book an appointment directly with Dr. Satish Kumar.</p>
          </div>
          <Link
            to="/book"
            className="px-6 py-3 bg-clinic-gold hover:bg-clinic-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md"
          >
            Schedule Appointment
          </Link>
        </div>

      </div>
    </div>
  );
};

export default BlogDetail;
