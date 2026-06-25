import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Tag, X, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

const Treatments: React.FC = () => {
  const [treatments, setTreatments] = useState<any[]>([]);
  const [selectedTreatment, setSelectedTreatment] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getTreatments()
      .then(res => {
        setTreatments(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-clinic-primary font-bold mb-4">Our Services & Treatments</h1>
          <p className="text-slate-500 text-sm md:text-base font-semibold max-w-2xl mx-auto">
            Sri Vasavi Dental Clinic offers general, pediatric, and cosmetic dentistry using modern clinical technology.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-3xl h-96 border border-clinic-primary/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treatments.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-clinic-primary/5 hover:border-clinic-gold/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-48 bg-slate-100 overflow-hidden relative">
                    <img 
                      src={t.imageUrl || 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'} 
                      alt={t.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-clinic-dark/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center">
                      <Clock className="w-3 h-3 mr-1 text-clinic-gold" /> {t.durationMins} mins
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-lg font-serif font-bold text-clinic-primary mb-3 leading-tight">{t.name}</h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 font-medium mb-4">{t.description}</p>
                  </div>
                </div>
                
                <div className="p-8 pt-0 border-t border-slate-50 flex flex-col space-y-4">
                  <div className="flex justify-between items-center text-xs font-bold mt-4">
                    <span className="text-slate-400">Price Estimate:</span>
                    <span className="text-clinic-gold">{t.priceRange}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setSelectedTreatment(t)}
                      className="py-2.5 bg-clinic-mint hover:bg-clinic-primary hover:text-white text-clinic-primary text-xs font-bold uppercase tracking-wider rounded-xl transition-all border border-clinic-primary/10"
                    >
                      Read Details
                    </button>
                    <Link
                      to="/book"
                      state={{ treatmentId: t.id }}
                      className="py-2.5 bg-clinic-gold hover:bg-clinic-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl text-center transition-all shadow-sm"
                    >
                      Book Slot
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedTreatment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTreatment(null)}
              className="absolute inset-0 bg-clinic-dark/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl p-6 md:p-8 z-10 border border-clinic-primary/10"
            >
              <button
                onClick={() => setSelectedTreatment(null)}
                className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-clinic-primary hover:bg-clinic-mint transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-2.5 text-clinic-gold font-bold uppercase tracking-widest text-[10px] mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Sri Vasavi Specialization</span>
              </div>
              
              <h2 className="text-2xl font-serif text-clinic-primary font-bold mb-4 pr-8">{selectedTreatment.name}</h2>
              
              <div className="flex items-center space-x-6 text-xs font-bold text-slate-500 mb-6 border-b border-slate-100 pb-4">
                <span className="flex items-center"><Clock className="w-4 h-4 text-clinic-gold mr-1.5" /> Duration: ~{selectedTreatment.durationMins} mins</span>
                <span className="flex items-center"><Tag className="w-4 h-4 text-clinic-gold mr-1.5" /> Price: {selectedTreatment.priceRange}</span>
              </div>

              {/* Rich details content render */}
              <div className="prose prose-slate max-w-none text-xs md:text-sm text-slate-600 font-medium leading-relaxed space-y-4">
                {selectedTreatment.details.split('\n\n').map((paragraph: string, idx: number) => {
                  if (paragraph.startsWith('###')) {
                    return <h3 key={idx} className="text-base font-serif font-bold text-clinic-primary pt-2">{paragraph.replace('###', '').trim()}</h3>;
                  }
                  if (paragraph.startsWith('####')) {
                    return <h4 key={idx} className="text-sm font-bold text-clinic-primary pt-1">{paragraph.replace('####', '').trim()}</h4>;
                  }
                  if (paragraph.startsWith('-')) {
                    return (
                      <ul key={idx} className="list-disc pl-5 space-y-1.5 my-2">
                        {paragraph.split('\n').map((item, i) => (
                          <li key={i}>{item.replace('-', '').trim()}</li>
                        ))}
                      </ul>
                    );
                  }
                  return <p key={idx}>{paragraph}</p>;
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end space-x-4">
                <button
                  onClick={() => setSelectedTreatment(null)}
                  className="px-6 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-500 transition-colors"
                >
                  Close
                </button>
                <Link
                  to="/book"
                  state={{ treatmentId: selectedTreatment.id }}
                  className="px-6 py-2.5 bg-clinic-gold hover:bg-clinic-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                >
                  Book slot now
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Treatments;
