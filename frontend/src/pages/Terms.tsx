import React from 'react';
import { motion } from 'framer-motion';

const Terms: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-3xl border border-clinic-primary/5 shadow-sm space-y-6 text-xs md:text-sm text-slate-600 font-medium leading-relaxed"
      >
        <h1 className="text-3xl font-serif text-clinic-primary font-bold border-b border-slate-100 pb-4">Terms of Service</h1>
        <p className="text-slate-400 font-semibold">Last Updated: June 25, 2026</p>

        <p>
          Welcome to the Sri Vasavi Dental Clinic website. By accessing this website or using our online booking features, you agree to comply with and be bound by the following terms and conditions of use.
        </p>

        <h3 className="text-base font-serif font-bold text-clinic-primary pt-2">1. Booking Agreement</h3>
        <p>
          Online appointment requests submitted through this website are subject to review. A booking request does not constitute a guaranteed clinical slot until it has been processed and accepted by our clinic administrator or Dr. Satish Kumar. You can check the real-time status of your request on our status page.
        </p>
        <p>
          To keep slot allocations fair, patients are requested to reschedule or cancel bookings at least **2 hours** prior to their selected time slot in case they cannot arrive.
        </p>

        <h3 className="text-base font-serif font-bold text-clinic-primary pt-2">2. Accuracy of Information</h3>
        <p>
          You agree to provide true, accurate, and complete details (name, age, gender, phone number, email address) when filling out booking forms. Providing false contact details may lead to automatic cancellation of your slots.
        </p>

        <h3 className="text-base font-serif font-bold text-clinic-primary pt-2">3. Medical Disclaimer</h3>
        <p>
          The educational articles, blogs, and dental problem guides on this website are compiled by Dr. Satish Kumar for informational purposes only. They do **not** constitute direct medical advice or a clinical diagnosis. Always seek the advice of a qualified dental professional for any concerns regarding your oral health.
        </p>

        <h3 className="text-base font-serif font-bold text-clinic-primary pt-2">4. Modifications to Timings</h3>
        <p>
          Clinic timings, business hours, weekly offs, and fees are subject to change without prior notice. Manual overrides (emergency closures) may occur, during which all slot reservations for that duration will be canceled or postponed, with due notice sent to patients.
        </p>
      </motion.div>
    </div>
  );
};

export default Terms;
