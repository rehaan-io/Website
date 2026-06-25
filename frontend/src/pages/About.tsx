import React from 'react';
import { motion } from 'framer-motion';
import { Heart, BadgeCheck, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-clinic-primary font-bold mb-4">About Sri Vasavi Dental Clinic</h1>
          <p className="text-slate-500 text-sm md:text-base font-semibold max-w-2xl mx-auto">
            Discover our clinic's journey, values, and why we are Anantapur's choice for dental wellness.
          </p>
        </motion.div>

        {/* Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-clinic-primary/5 mb-12"
        >
          <h2 className="text-2xl font-serif text-clinic-primary font-bold mb-6">Our Journey & Philosophy</h2>
          <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-6 font-medium">
            Sri Vasavi Dental Clinic, located in the historic Clock Tower Centre region (Gulzarpet) of Anantapur, was founded by **Dr. Satish Kumar** with a simple mission: to deliver premium, ethical, and painless oral treatments. We believe that everyone deserves a healthy, radiant smile without having to travel to major metro cities for advanced care.
          </p>
          <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-6 font-medium">
            Our clinic is designed to put patients at ease. From children entering our doors for their first dental clean to seniors receiving dental implants, we offer customized treatment paths. We never compromise on hygiene, utilizing state-of-the-art autoclave sterilization systems.
          </p>
          <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
            We follow transparent policies—ensuring patients are fully educated about their dental health issues, causes, treatments, and associated prices before starting any procedure.
          </p>
        </motion.div>

        {/* Core values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-clinic-mint p-6 rounded-2xl border border-clinic-primary/5 text-center">
            <Heart className="w-8 h-8 text-clinic-primary mx-auto mb-4" />
            <h4 className="font-serif font-bold text-clinic-primary mb-2">Patient First</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">We design treatments around patient comfort, budget constraints, and long-term health benefits.</p>
          </div>
          <div className="bg-clinic-mint p-6 rounded-2xl border border-clinic-primary/5 text-center">
            <ShieldCheck className="w-8 h-8 text-clinic-primary mx-auto mb-4" />
            <h4 className="font-serif font-bold text-clinic-primary mb-2">Absolute Sterility</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">All surgical tools are strictly processed inside high-pressure autoclaves to guarantee 100% safety.</p>
          </div>
          <div className="bg-clinic-mint p-6 rounded-2xl border border-clinic-primary/5 text-center">
            <BadgeCheck className="w-8 h-8 text-clinic-primary mx-auto mb-4" />
            <h4 className="font-serif font-bold text-clinic-primary mb-2">Ethical Dentistry</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">We recommend only what is necessary, preserving natural tooth structure whenever possible.</p>
          </div>
        </div>

        {/* Operational info */}
        <div className="bg-clinic-dark text-white p-8 md:p-12 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-clinic-gold/10 rounded-full filter blur-2xl" />
          <h3 className="text-xl font-serif text-clinic-goldLight font-bold mb-6">Accepted Payment & Planning Modes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-medium items-center">
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-3">Accepted Payments</h4>
              <ul className="space-y-2 text-slate-300">
                <li>● Google Pay (UPI) / PhonePe</li>
                <li>● NFC Mobile Payments (Tap & Pay)</li>
                <li>● Credit / Debit Cards</li>
                <li>● Cash Payments</li>
              </ul>
            </div>
            <div className="flex justify-center my-4 md:my-0">
              <div className="p-3 bg-white/5 rounded-2xl border border-white/10 shadow-inner">
                <img src="/payments.png" alt="Google Pay & NFC Payments" className="w-full max-w-[180px] h-auto rounded-xl object-contain" />
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-3">Appointment Guidelines</h4>
              <ul className="space-y-2 text-slate-300">
                <li>● Appointment Recommended in Advance</li>
                <li>● Online Slot Booking available 24/7</li>
                <li>● Emergency cases prioritized immediately</li>
                <li>● Free cancellation or reschedule up to 2 hours before</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
