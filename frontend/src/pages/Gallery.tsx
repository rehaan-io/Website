import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, X } from 'lucide-react';
import { api } from '../services/api';

const Gallery: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [filter, setFilter] = useState('ALL');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getGallery()
      .then(res => {
        setItems(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const categories = ['ALL', 'CLINIC', 'EQUIPMENT', 'TEAM', 'TREATMENTS'];

  const filteredItems = filter === 'ALL'
    ? items
    : items.filter(item => item.category.toUpperCase() === filter);

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-clinic-primary font-bold mb-4">Clinic Gallery</h1>
          <p className="text-slate-500 text-sm md:text-base font-semibold max-w-2xl mx-auto">
            Take a virtual tour of our modern operations, sterilizing machinery, and clinic environment in Anantapur.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 font-semibold">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 text-xs rounded-xl border transition-all ${filter === cat ? 'bg-clinic-primary text-white border-clinic-primary shadow-sm' : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-60 border border-clinic-primary/5 animate-pulse" />
            ))}
          </div>
        ) : filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.05 }}
                onClick={() => setSelectedImage(item.imageUrl)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-clinic-primary/5 cursor-pointer relative group"
              >
                <div className="w-full h-56 bg-slate-100 overflow-hidden relative">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-clinic-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-bold uppercase tracking-wider bg-clinic-gold/80 px-4 py-2 rounded-xl">View Large</span>
                  </div>
                </div>
                <div className="p-4 border-t border-slate-50 flex justify-between items-center bg-white relative z-10">
                  <h3 className="text-xs font-bold text-clinic-primary truncate pr-4">{item.title}</h3>
                  <span className="text-[9px] font-bold text-clinic-gold uppercase tracking-wider">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 text-xs font-bold uppercase tracking-wider">
            <Image className="w-8 h-8 mx-auto mb-3 text-slate-300" />
            No photos found in this category.
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-clinic-dark/95 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl max-h-[85vh] z-10 overflow-hidden rounded-2xl shadow-2xl"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-clinic-dark/80 text-white hover:bg-clinic-gold hover:text-clinic-dark transition-colors z-20"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedImage}
                alt="Enlarged gallery view"
                className="max-w-full max-h-[80vh] object-contain rounded-2xl"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
