import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, Heart } from 'lucide-react';
import { api } from '../services/api';

const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [patientName, setPatientName] = useState('');
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = () => {
    api.getTestimonials()
      .then(res => {
        setTestimonials(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !review.trim()) {
      setErrorMsg('Please fill in both your name and review.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      await api.submitTestimonial({
        patientName,
        review,
        rating,
        source: 'Website'
      });
      setSuccessMsg('Thank you! Your review has been submitted for moderation and will appear once approved by Dr. Satish Kumar.');
      setPatientName('');
      setReview('');
      setRating(5);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-clinic-primary font-bold mb-4">Patient Reviews & Testimonials</h1>
          <p className="text-slate-500 text-sm md:text-base font-semibold max-w-2xl mx-auto">
            Read what patients say about their clinical experience under Dr. Satish Kumar's professional care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-6">
            {loading ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl h-44 border border-clinic-primary/5 animate-pulse" />
              ))
            ) : testimonials.length > 0 ? (
              testimonials.map((t, idx) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx % 3) * 0.05 }}
                  className="bg-white p-8 rounded-3xl border border-clinic-primary/5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex space-x-1 mb-3">
                      {Array(t.rating).fill(0).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-clinic-gold text-clinic-gold" />
                      ))}
                    </div>
                    <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium italic mb-6">
                      "{t.review}"
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <span className="flex items-center"><Heart className="w-3.5 h-3.5 text-clinic-gold mr-1" /> {t.patientName}</span>
                    <span className="text-clinic-goldLight">{t.source} review</span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs font-bold uppercase tracking-wider bg-white rounded-3xl border border-clinic-primary/5">
                <MessageSquare className="w-8 h-8 mx-auto mb-3 text-slate-300" />
                No reviews yet. Be the first to share your experience!
              </div>
            )}
          </div>

          {/* Review Submission Form */}
          <div className="lg:col-span-1 bg-white p-8 rounded-3xl shadow-sm border border-clinic-primary/5 sticky top-24">
            <h3 className="text-lg font-serif text-clinic-primary font-bold mb-2">Share Your Feedback</h3>
            <p className="text-[11px] text-slate-400 font-medium mb-6">Your feedback helps us maintain high quality standards.</p>

            {successMsg && (
              <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-100 text-xs font-medium leading-relaxed mb-6">
                {successMsg}
              </div>
            )}

            {errorMsg && (
              <div className="bg-rose-50 text-rose-800 p-4 rounded-xl border border-rose-100 text-xs font-medium mb-6">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl text-xs font-medium"
                  placeholder="e.g. Ramesh Naidu"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Rating</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(parseInt(e.target.value, 10))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl text-xs font-bold text-clinic-primary"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 - Excellent)</option>
                  <option value={4}>⭐⭐⭐⭐ (4 - Very Good)</option>
                  <option value={3}>⭐⭐⭐ (3 - Good)</option>
                  <option value={2}>⭐⭐ (2 - Average)</option>
                  <option value={1}>⭐ (1 - Poor)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Your Review</label>
                <textarea
                  required
                  rows={4}
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl text-xs font-medium leading-relaxed"
                  placeholder="Describe your treatment and clinical experience..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-clinic-primary hover:bg-clinic-dark disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
