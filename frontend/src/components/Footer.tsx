import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, Clock, ShieldCheck } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-clinic-dark text-slate-300 pt-16 pb-8 border-t border-clinic-primary/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        
        {/* Clinic Identity */}
        <div>
          <div className="flex items-center space-x-2.5 mb-6">
            <div className="w-9 h-9 rounded-lg bg-clinic-gold flex items-center justify-center text-clinic-dark">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path>
              </svg>
            </div>
            <div>
              <h4 className="text-md font-bold font-serif text-white tracking-tight leading-tight">Sri Vasavi</h4>
              <p className="text-[9px] text-clinic-goldLight tracking-widest uppercase font-semibold font-sans">Dental Clinic</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-6 font-medium">
            Dedicated to providing handcrafted, world-class dental care under the expert leadership of Dr. Satish Kumar in Anantapur, Andhra Pradesh.
          </p>
          <div className="flex space-x-4">
            <a 
              href="https://www.facebook.com/srivasavidentalclinic/photos" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-clinic-gold hover:text-clinic-dark flex items-center justify-center transition-colors text-white text-xs font-semibold"
            >
              FB
            </a>
          </div>
        </div>

        {/* Timings */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-6 font-serif">Clinic Hours</h4>
          <ul className="space-y-3.5 text-xs text-slate-400 font-medium">
            <li className="flex justify-between border-b border-slate-800 pb-2">
              <span>Monday - Saturday</span>
              <span className="text-white">08:30 AM - 12:30 PM</span>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-2">
              <span>Afternoon Session</span>
              <span className="text-white">02:00 PM - 06:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-2">
              <span>Sundays</span>
              <span className="text-rose-400">Weekly Off (Closed)</span>
            </li>
            <li className="flex items-center text-[10px] text-clinic-goldLight mt-2">
              <Clock className="w-3.5 h-3.5 mr-1.5" />
              <span>Appointments are Recommended</span>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-6 font-serif">Get in Touch</h4>
          <ul className="space-y-4 text-xs text-slate-400 font-medium">
            <li className="flex items-start">
              <MapPin className="w-4 h-4 text-clinic-gold mr-3 shrink-0 mt-0.5" />
              <span>
                Beside Vasavi Temple, Vittal Complex, Gulzarpet,<br />
                Clock Tower Centre 1st Cross, Subash Road,<br />
                Anantapur, AP – 515001
              </span>
            </li>
            <li className="flex items-center">
              <Phone className="w-4 h-4 text-clinic-gold mr-3 shrink-0" />
              <a href="tel:+919985897927" className="hover:text-white transition-colors">+91 99858 97927</a>
            </li>
            <li className="flex items-center">
              <Mail className="w-4 h-4 text-clinic-gold mr-3 shrink-0" />
              <a href="mailto:info@srivasavidental.com" className="hover:text-white transition-colors">info@srivasavidental.com</a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-6 font-serif">Quick Navigation</h4>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-semibold">
            <Link to="/about" className="hover:text-clinic-gold transition-colors py-1">About</Link>
            <Link to="/doctor" className="hover:text-clinic-gold transition-colors py-1">Dr. Satish</Link>
            <Link to="/treatments" className="hover:text-clinic-gold transition-colors py-1">Treatments</Link>
            <Link to="/problems" className="hover:text-clinic-gold transition-colors py-1">Problems</Link>
            <Link to="/blogs" className="hover:text-clinic-gold transition-colors py-1">Articles</Link>
            <Link to="/gallery" className="hover:text-clinic-gold transition-colors py-1">Gallery</Link>
            <Link to="/testimonials" className="hover:text-clinic-gold transition-colors py-1">Reviews</Link>
            <Link to="/faqs" className="hover:text-clinic-gold transition-colors py-1">FAQs</Link>
          </div>
        </div>

      </div>

      {/* Sub Footer */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 font-medium">
        <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 mb-4 md:mb-0">
          <span>&copy; {currentYear} Sri Vasavi Dental Clinic. All Rights Reserved.</span>
          <div className="flex space-x-4">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-[10px] bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
            <ShieldCheck className="w-3.5 h-3.5 text-clinic-gold mr-1.5" />
            <Link to="/admin/login" className="hover:text-white transition-colors font-bold uppercase tracking-wider text-[9px]">Admin Portal</Link>
          </span>
          <div className="flex items-center space-x-1.5">
            <span>Payments:</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 rounded text-white">Google Pay</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 rounded text-white">NFC</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
