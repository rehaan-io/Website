import React from 'react';
import { motion } from 'framer-motion';

const Privacy: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-3xl border border-clinic-primary/5 shadow-sm space-y-6 text-xs md:text-sm text-slate-600 font-medium leading-relaxed"
      >
        <h1 className="text-3xl font-serif text-clinic-primary font-bold border-b border-slate-100 pb-4">Privacy Policy</h1>
        <p className="text-slate-400 font-semibold">Last Updated: June 25, 2026</p>

        <p>
          At Sri Vasavi Dental Clinic, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by our clinic website and how we use it.
        </p>

        <h3 className="text-base font-serif font-bold text-clinic-primary pt-2">1. Personal Information Collection</h3>
        <p>
          When you book an appointment or submit feedback on our website, we ask for your personal details. This includes your name, age, gender, phone number, email address, and a brief description of your dental concerns. 
        </p>
        <p>
          We do **not** require patients to register or create login accounts on our website. All booking actions are designed to be open and frictionless, keeping your personal details secure.
        </p>

        <h3 className="text-base font-serif font-bold text-clinic-primary pt-2">2. How We Use Your Information</h3>
        <p>
          We use the collected information to:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Register and manage your dental appointments.</li>
          <li>Validate slots availability and prevent duplicate/spam bookings.</li>
          <li>Send status updates regarding your booking requests.</li>
          <li>Facilitate clinical contact (calls or SMS) in case of emergencies or clinic timing shifts.</li>
        </ul>

        <h3 className="text-base font-serif font-bold text-clinic-primary pt-2">3. Data Security</h3>
        <p>
          We employ strict security practices to safeguard your details. Your appointment submissions are sent over SSL/TLS encrypted lines and stored in a private database. Only authorized staff led by Dr. Satish Kumar can view patient details on our secure administrative panel. We never sell, rent, or lease patient data to third parties.
        </p>

        <h3 className="text-base font-serif font-bold text-clinic-primary pt-2">4. Contact Information</h3>
        <p>
          If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at **info@srivasavidental.com** or call **+91 99858 97927**.
        </p>
      </motion.div>
    </div>
  );
};

export default Privacy;
