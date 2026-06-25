import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Doctor: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-clinic-primary font-bold mb-4">Meet Dr. Satish Kumar</h1>
          <p className="text-slate-500 text-sm md:text-base font-semibold max-w-2xl mx-auto">
            Founder & Chief Dental Surgeon of Sri Vasavi Dental Clinic.
          </p>
        </motion.div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1"
          >
            <div className="rounded-2xl overflow-hidden shadow-md border border-clinic-primary/5">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800" 
                alt="Dr. Satish Kumar" 
                className="w-full object-cover"
              />
            </div>
            <div className="bg-clinic-mint border border-clinic-primary/5 rounded-xl p-4 mt-6 text-center">
              <p className="text-[10px] text-clinic-gold uppercase tracking-widest font-bold">Consultation Hours</p>
              <p className="text-xs text-clinic-primary font-bold mt-1">Mon - Sat: 08:30 AM - 06:00 PM</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 space-y-6 text-xs md:text-sm text-slate-600 font-medium leading-relaxed"
          >
            <h2 className="text-2xl font-serif text-clinic-primary font-bold">Dr. Satish Kumar, BDS</h2>
            <p className="text-clinic-goldLight font-bold">Chief Endodontist, Orthodontist & Pediatric Specialist</p>
            
            <p>
              Dr. Satish Kumar has over a decade of clinical experience in advanced dentistry. He earned his **BDS (Bachelor of Dental Surgery)** degree and has undergone specialized trainings in root canal procedures, implant restorations, and cosmetic smile designs.
            </p>
            <p>
              His true passion lies in **Pediatric Dental Care**. Knowing that early dental visits shape a child's lifetime perception of oral health, Dr. Satish implements a gentle, reassuring, and playful treatment style that takes away the anxiety associated with clinical check-ups.
            </p>

            {/* Academic highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
              <div className="flex items-start space-x-3.5">
                <GraduationCap className="w-5 h-5 text-clinic-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-bold text-clinic-primary text-xs">Academic Degree</h4>
                  <p className="text-[11px] text-slate-500">BDS (Bachelor of Dental Surgery)</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <Award className="w-5 h-5 text-clinic-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-bold text-clinic-primary text-xs">Specialization</h4>
                  <p className="text-[11px] text-slate-500">Root Canal & Child Dentistry Expert</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <Clock className="w-5 h-5 text-clinic-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-bold text-clinic-primary text-xs">Experience</h4>
                  <p className="text-[11px] text-slate-500">10+ Years of Clinical Practice</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <BookOpen className="w-5 h-5 text-clinic-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-bold text-clinic-primary text-xs">Affiliation</h4>
                  <p className="text-[11px] text-slate-500">Registered with Indian Dental Association</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Link 
                to="/book" 
                className="inline-flex items-center px-6 py-3 bg-clinic-gold hover:bg-clinic-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md"
              >
                Schedule Consult with Dr. Satish
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Doctor;
