import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Phone, ArrowRight, ShieldCheck, Heart, Sparkles, Star, MessageSquare, Clock } from 'lucide-react';
import { api } from '../services/api';

const Home: React.FC = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [treatments, setTreatments] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);

  useEffect(() => {
    // Fetch latest blogs (take 3)
    api.getBlogs()
      .then(res => setBlogs(res.slice(0, 3)))
      .catch(err => console.error(err));

    // Fetch treatments (take 4 for home)
    api.getTreatments()
      .then(res => setTreatments(res.slice(0, 4)))
      .catch(err => console.error(err));

    // Fetch testimonials (take 3)
    api.getTestimonials()
      .then(res => setTestimonials(res.slice(0, 3)))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="pt-20">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-clinic-dark via-[#06332c] to-clinic-primary text-white overflow-hidden py-20 px-6">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-clinic-gold filter blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-clinic-light filter blur-3xl animate-pulse" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-clinic-gold/10 text-clinic-goldLight border border-clinic-gold/20 text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="w-4.5 h-4.5" />
              <span>Anantapur's Trusted Dental Care</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif leading-tight mb-6">
              A Healthy Smile <br />
              <span className="text-gold-gradient">Begins with Trust</span>
            </h1>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
              Experience customized dental treatments from **Dr. Satish Kumar** at Sri Vasavi Dental Clinic. From pain-free root canals to premium pediatric dental care, we make sure your visit is comfortable and sterile.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/book"
                className="flex items-center justify-center px-8 py-3.5 bg-clinic-gold hover:bg-clinic-goldLight text-clinic-dark text-sm font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-goldGlow"
              >
                <Calendar className="w-4 h-4 mr-2" /> Book Online Slot
              </Link>
              <a
                href="tel:+919985897927"
                className="flex items-center justify-center px-8 py-3.5 border border-white/20 hover:bg-white/10 text-white text-sm font-bold uppercase tracking-wider rounded-xl transition-all"
              >
                <Phone className="w-4 h-4 mr-2 text-clinic-gold" /> Call Clinic
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-white/10 mt-12">
              <div>
                <h4 className="text-2xl md:text-3xl font-bold text-clinic-gold font-serif">10+</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Years Practice</p>
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-bold text-clinic-gold font-serif">15,000+</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Smiles Restored</p>
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-bold text-clinic-gold font-serif">100%</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Sterilized Tools</p>
              </div>
            </div>
          </motion.div>

          {/* Hero visual card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                alt="Sri Vasavi Dental Clinic Consultation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-clinic-dark via-transparent to-transparent" />
              
              {/* Doctor float card */}
              <div className="absolute bottom-6 left-6 right-6 glass-panel-dark p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <h3 className="text-white font-serif text-lg font-bold">Dr. Satish Kumar, BDS</h3>
                  <p className="text-clinic-goldLight text-xs font-semibold">Chief Dental Surgeon & Orthodontist</p>
                </div>
                <Link to="/doctor" className="w-10 h-10 rounded-full bg-clinic-gold flex items-center justify-center text-clinic-dark hover:bg-white transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Doctor Spotlight Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="w-full h-[400px] md:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-clinic-primary/10">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800" 
              alt="Dr. Satish Kumar" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-clinic-gold text-clinic-dark p-6 rounded-xl shadow-lg max-w-[260px] hidden md:block">
            <p className="font-serif italic text-sm leading-relaxed">
              "We prioritize gentle care. My goal is to make dental visits a positive experience for children and adults alike."
            </p>
            <h5 className="font-bold text-xs uppercase tracking-wider mt-4">- Dr. Satish Kumar</h5>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="text-xs uppercase tracking-widest text-clinic-gold font-bold mb-3">Meet the Doctor</h4>
          <h2 className="text-3xl md:text-4xl font-serif text-clinic-primary font-bold mb-6">Dr. Satish Kumar</h2>
          <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
            Dr. Satish Kumar is the founder and chief dental surgeon at Sri Vasavi Dental Clinic. He is committed to providing excellent, personalized dental care to the residents of Anantapur. 
          </p>
          <p className="text-slate-600 text-sm leading-relaxed mb-8 font-medium">
            Our clinic specializes in **Pediatric Dental Care**, ensuring young patients develop healthy oral habits and enjoy stress-free clinical visits. We perform all procedures with strict safety standards.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center space-x-3">
              <ShieldCheck className="w-5 h-5 text-clinic-gold" />
              <span className="text-xs font-bold text-clinic-primary">BDS Degree Qualification</span>
            </div>
            <div className="flex items-center space-x-3">
              <Heart className="w-5 h-5 text-clinic-gold" />
              <span className="text-xs font-bold text-clinic-primary">Pediatric Specialist</span>
            </div>
          </div>

          <Link
            to="/doctor"
            className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-clinic-gold hover:text-clinic-primary transition-colors group"
          >
            Read Professional Profile <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="py-20 bg-clinic-mint px-6 border-y border-clinic-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h4 className="text-xs uppercase tracking-widest text-clinic-gold font-bold mb-3">Core Pillars</h4>
            <h2 className="text-3xl md:text-4xl font-serif text-clinic-primary font-bold">Why Patients Trust Sri Vasavi</h2>
            <p className="text-slate-500 text-xs md:text-sm mt-3 font-semibold">We strive to create a warm, fully sanitized clinical environment for complete family dental care.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Rigorous Sterilization', desc: 'We execute multi-stage autoclave sterilization on all instruments before treatment.', icon: ShieldCheck },
              { title: 'Pediatric Care Specialist', desc: 'Gentle, friendly treatment environments custom-designed for children.', icon: Heart },
              { title: 'Modern Facilities', desc: 'Equipped with digital diagnostic tools and comfortable dental chairs.', icon: Sparkles },
              { title: 'NFC & UPI Payments', desc: 'Secure contact-free mobile payments, Google Pay, and cards accepted.', icon: Star },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-clinic-primary/5 interactive-card"
              >
                <div className="w-12 h-12 rounded-xl bg-clinic-mint flex items-center justify-center text-clinic-primary mb-6">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold font-serif text-clinic-primary mb-3">{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Treatments Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-clinic-gold font-bold mb-3">Our Services</h4>
            <h2 className="text-3xl md:text-4xl font-serif text-clinic-primary font-bold">Expert Treatments We Offer</h2>
          </div>
          <Link
            to="/treatments"
            className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-clinic-gold hover:text-clinic-primary transition-colors mt-4 md:mt-0 group"
          >
            View All Services <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {treatments.length > 0 ? (
            treatments.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-clinic-primary/5 hover:border-clinic-gold/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-40 bg-slate-100 overflow-hidden relative">
                    <img src={t.imageUrl || 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-sm font-bold font-serif text-clinic-primary mb-2 line-clamp-1">{t.name}</h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 font-medium">{t.description}</p>
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-slate-50 flex items-center justify-between mt-4">
                  <span className="text-[10px] font-bold text-clinic-gold">{t.priceRange}</span>
                  <Link to="/treatments" className="text-xs font-bold text-clinic-primary hover:text-clinic-gold transition-colors">Details</Link>
                </div>
              </motion.div>
            ))
          ) : (
            // skeletons
            Array(4).fill(0).map((_, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-clinic-primary/5 h-80 animate-pulse" />
            ))
          )}
        </div>
      </section>

      {/* 5. Testimonial Section */}
      <section className="py-20 bg-clinic-dark text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h4 className="text-xs uppercase tracking-widest text-clinic-gold font-bold mb-3">Patient Stories</h4>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">What Our Patients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.length > 0 ? (
              testimonials.map((t, idx) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel-dark p-8 rounded-2xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex space-x-1 mb-4">
                      {Array(t.rating).fill(0).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-clinic-gold text-clinic-gold" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-medium italic mb-6">
                      "{t.review}"
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <span>{t.patientName}</span>
                    <span className="text-clinic-goldLight">{t.source} Review</span>
                  </div>
                </motion.div>
              ))
            ) : (
              // skeletons
              Array(3).fill(0).map((_, idx) => (
                <div key={idx} className="bg-slate-900/50 rounded-2xl h-56 animate-pulse" />
              ))
            )}
          </div>
        </div>
      </section>

      {/* 5.5. Latest Blogs Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-clinic-gold font-bold mb-3">Dental Insights</h4>
            <h2 className="text-3xl md:text-4xl font-serif text-clinic-primary font-bold">Latest Articles & Tips</h2>
          </div>
          <Link
            to="/blogs"
            className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-clinic-gold hover:text-clinic-primary transition-colors mt-4 md:mt-0 group"
          >
            View All Articles <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.length > 0 ? (
            blogs.map((b, idx) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-clinic-primary/5 hover:border-clinic-gold/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-48 bg-slate-100 overflow-hidden">
                    <img src={b.imageUrl || 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'} alt={b.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center space-x-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                      <span className="flex items-center"><Clock className="w-3.5 h-3.5 text-clinic-gold mr-1" /> {b.readTime}</span>
                    </div>
                    <h3 className="text-sm font-bold font-serif text-clinic-primary mb-2 line-clamp-2">{b.title}</h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 font-medium">{b.summary}</p>
                  </div>
                </div>
                <div className="p-8 pt-0 border-t border-slate-50 flex items-center justify-between mt-4">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">By {b.author}</span>
                  <Link to={`/blogs/${b.slug}`} className="text-xs font-bold text-clinic-gold hover:text-clinic-primary transition-colors">Read Post</Link>
                </div>
              </motion.div>
            ))
          ) : (
            Array(3).fill(0).map((_, idx) => (
              <div key={idx} className="bg-white rounded-3xl h-80 border border-clinic-primary/5 animate-pulse" />
            ))
          )}
        </div>
      </section>

      {/* 6. Live Location & Timings Widget */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-clinic-primary/5 flex flex-col justify-between"
        >
          <div>
            <h4 className="text-xs uppercase tracking-widest text-clinic-gold font-bold mb-3">Address & Direction</h4>
            <h2 className="text-2xl md:text-3xl font-serif text-clinic-primary font-bold mb-6">Visit Our Clinic</h2>
            
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-6 font-medium">
              Sri Vasavi Dental Clinic is located at the center of Anantapur city, beside the Vasavi Temple in the Vittal Complex. 
            </p>

            <div className="space-y-4 text-xs text-slate-600 font-semibold mb-8">
              <p className="flex items-start">
                <span className="w-5 text-clinic-gold mr-3">📍</span>
                <span>
                  Beside Vasavi Temple, Vittal Complex, Gulzarpet,<br />
                  Clock Tower Centre 1st Cross, Subash Road,<br />
                  Anantapur, Andhra Pradesh – 515001
                </span>
              </p>
              <p className="flex items-center">
                <span className="w-5 text-clinic-gold mr-3">📞</span>
                <span>+91 99858 97927</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <a
              href="https://maps.google.com/?q=Sri+Vasavi+Dental+Clinic+Anantapur"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-6 py-3 bg-clinic-primary hover:bg-clinic-dark text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md"
            >
              Get Directions
            </a>
            <Link
              to="/contact"
              className="flex items-center justify-center px-6 py-3 border border-clinic-primary/20 hover:bg-clinic-mint text-clinic-primary text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
            >
              View Full Contacts
            </Link>
          </div>
        </motion.div>

        {/* Embedded Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full h-[350px] md:h-[400px] rounded-3xl overflow-hidden shadow-md border border-clinic-primary/5"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3856.2870425515764!2d77.6006!3d14.6819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQwJzU0LjgiTiA3N8KwMzYnMDIuMiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
            title="Sri Vasavi Dental Clinic Google Map"
          ></iframe>
        </motion.div>
      </section>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
        {/* WhatsApp Chat Button */}
        <a
          href="https://wa.me/919985897927?text=Hello%20Dr.%20Satish%2C%20I%20would%20like%20to%20inquire%20about%20dental%20treatments."
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 transform duration-200"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
        
        {/* Urgent Call Button */}
        <a
          href="tel:+919985897927"
          className="w-12 h-12 bg-clinic-gold hover:bg-clinic-goldLight text-clinic-dark rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 transform duration-200"
          title="Call Doctor"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
};

export default Home;
