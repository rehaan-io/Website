import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate contact submission
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1200);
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
          <h1 className="text-4xl md:text-5xl font-serif text-clinic-primary font-bold mb-4">Contact Us</h1>
          <p className="text-slate-500 text-sm md:text-base font-semibold max-w-2xl mx-auto">
            Have a question? Reach out to Sri Vasavi Dental Clinic. We are here to help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-16">
          {/* Contacts & Hours */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-10 rounded-3xl border border-clinic-primary/5 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h2 className="text-2xl font-serif text-clinic-primary font-bold mb-6">Clinic Information</h2>
              <div className="space-y-6 text-xs md:text-sm text-slate-600 font-medium">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-clinic-gold mr-4 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-clinic-primary mb-1">Our Location</h4>
                    <p className="leading-relaxed">
                      Beside Vasavi Temple, Vittal Complex, Gulzarpet,<br />
                      Clock Tower Centre 1st Cross, Subash Road,<br />
                      Anantapur, Andhra Pradesh – 515001
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-clinic-gold mr-4 shrink-0" />
                  <div>
                    <h4 className="font-bold text-clinic-primary mb-0.5">Call Us</h4>
                    <a href="tel:+919985897927" className="hover:text-clinic-gold transition-colors font-semibold">+91 99858 97927</a>
                  </div>
                </div>

                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-clinic-gold mr-4 shrink-0" />
                  <div>
                    <h4 className="font-bold text-clinic-primary mb-0.5">Email Us</h4>
                    <a href="mailto:info@srivasavidental.com" className="hover:text-clinic-gold transition-colors font-semibold">info@srivasavidental.com</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-clinic-gold mr-4 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-clinic-primary mb-1">Working Hours</h4>
                    <p className="leading-relaxed">
                      Monday - Saturday: 08:30 AM - 12:30 PM & 02:00 PM - 06:00 PM<br />
                      Sunday: Weekly Off (Closed)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <a
                href="https://wa.me/919985897927?text=Hello%20Dr.%20Satish%2C%20I%20have%20an%20enquiry%20regarding%20dental%20appointments."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-10 rounded-3xl border border-clinic-primary/5 shadow-sm flex flex-col justify-center"
          >
            <h2 className="text-2xl font-serif text-clinic-primary font-bold mb-2">Send an Enquiry</h2>
            <p className="text-[11px] text-slate-400 font-medium mb-6">Drop us a line and we will get back to you shortly.</p>

            {success ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-lg font-serif text-clinic-primary font-bold mb-2">Message Sent!</h3>
                <p className="text-xs text-slate-500 font-medium mb-6">We have received your enquiry and will reply via email soon.</p>
                <button
                  onClick={() => setSuccess(false)}
                  className="px-5 py-2.5 bg-clinic-mint hover:bg-clinic-primary hover:text-white text-clinic-primary text-xs font-bold uppercase tracking-wider rounded-xl transition-colors border border-clinic-primary/10"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl text-xs font-medium"
                    placeholder="e.g. Sreedhar Reddy"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl text-xs font-medium"
                    placeholder="e.g. sreedhar@example.com"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl text-xs font-medium leading-relaxed"
                    placeholder="Type your message or query here..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-clinic-primary hover:bg-clinic-dark disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center justify-center"
                >
                  {submitting ? 'Sending...' : <><Send className="w-4 h-4 mr-2" /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Embedded Map */}
        <div className="w-full h-96 rounded-3xl overflow-hidden shadow-sm border border-clinic-primary/5">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3856.2870425515764!2d77.6006!3d14.6819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQwJzU0LjgiTiA3N8KwMzYnMDIuMiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
            title="Sri Vasavi Dental Clinic Address Map Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
