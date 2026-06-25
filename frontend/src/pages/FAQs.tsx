import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, ChevronDown, MessageSquare } from 'lucide-react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

const FAQs: React.FC = () => {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  useEffect(() => {
    api.getFAQs()
      .then(res => {
        setFaqs(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Group FAQs by category
  const categoriesMap = faqs.reduce((acc: any, faq) => {
    const cat = faq.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(faq);
    return acc;
  }, {});

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-clinic-primary font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-slate-500 text-sm md:text-base font-semibold max-w-2xl mx-auto">
            Got questions about timings, bookings, or procedures? Check our compiled answers below.
          </p>
        </motion.div>

        {loading ? (
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-16 border border-clinic-primary/5 animate-pulse" />
            ))}
          </div>
        ) : Object.keys(categoriesMap).length > 0 ? (
          <div className="space-y-10">
            {Object.keys(categoriesMap).map(category => (
              <div key={category} className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-clinic-gold font-bold border-b border-slate-100 pb-2 mb-4">{category} FAQs</h3>
                
                <div className="space-y-3">
                  {categoriesMap[category].map((faq: any) => {
                    const uniqueKey = `${category}-${faq.id}`;
                    const isOpen = openIndex === uniqueKey;
                    return (
                      <div key={faq.id} className="bg-white rounded-2xl border border-clinic-primary/5 shadow-sm overflow-hidden">
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : uniqueKey)}
                          className="w-full px-6 py-4 flex justify-between items-center text-left text-xs md:text-sm font-bold text-clinic-primary hover:text-clinic-gold transition-colors"
                        >
                          <span className="flex items-center"><HelpCircle className="w-4.5 h-4.5 text-clinic-gold mr-2.5 shrink-0" /> {faq.question}</span>
                          <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        
                        <div className={`px-6 overflow-hidden transition-all duration-300 ${isOpen ? 'pb-4 max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                          <p className="text-xs text-slate-500 leading-relaxed font-medium pl-7">{faq.answer}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 text-xs font-bold uppercase tracking-wider">
            No FAQs recorded yet.
          </div>
        )}

        {/* Call CTA */}
        <div className="mt-16 bg-clinic-mint border border-clinic-primary/5 p-8 rounded-3xl text-center">
          <MessageSquare className="w-8 h-8 text-clinic-gold mx-auto mb-4" />
          <h4 className="font-serif font-bold text-clinic-primary text-base mb-2">Still have questions?</h4>
          <p className="text-[11px] text-slate-500 font-medium max-w-sm mx-auto mb-6">Our front desk team will be happy to explain clinic protocols, pricing estimations, or guidelines.</p>
          <Link to="/contact" className="px-6 py-2.5 bg-clinic-primary hover:bg-clinic-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md">Contact Us</Link>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
