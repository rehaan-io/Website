import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, ShieldAlert } from 'lucide-react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

const DentalProblems: React.FC = () => {
  const [problems, setProblems] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProblems()
      .then(res => {
        setProblems(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredProblems = problems.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.overview.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-clinic-primary font-bold mb-4">Dental Problems & Conditions</h1>
          <p className="text-slate-500 text-sm md:text-base font-semibold max-w-2xl mx-auto">
            Learn about common dental symptoms, causes, diagnoses, and preventative guidelines provided by Dr. Satish Kumar.
          </p>
        </motion.div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-16 relative">
          <input
            type="text"
            placeholder="Search symptoms (e.g. Tooth Pain, Cavities)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-clinic-primary/10 focus:outline-none focus:ring-2 focus:ring-clinic-gold focus:border-transparent text-sm shadow-sm transition-all"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-48 border border-clinic-primary/5 animate-pulse" />
            ))}
          </div>
        ) : filteredProblems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProblems.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-clinic-primary/5 shadow-sm hover:shadow-md hover:border-clinic-gold/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold font-serif text-clinic-primary mb-2.5">{p.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 font-medium mb-4">{p.overview}</p>
                </div>
                <Link
                  to={`/problems/${p.slug}`}
                  className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider text-clinic-gold hover:text-clinic-primary transition-colors group mt-2"
                >
                  Clinical Guide <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-8 h-8 mx-auto mb-3 text-slate-300" />
            No dental conditions found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default DentalProblems;
