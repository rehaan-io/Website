import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Calendar, Phone, Clock } from 'lucide-react';
import { api } from '../services/api';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [clinicStatus, setClinicStatus] = useState<'OPEN' | 'CLOSED' | 'HOLIDAY' | 'EMERGENCY_CLOSED' | 'LOADING'>('LOADING');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check scroll state
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Fetch clinic status
    api.getClinicSettings()
      .then(settings => {
        if (settings && settings.clinic_status) {
          setClinicStatus(settings.clinic_status);
        } else {
          setClinicStatus('OPEN');
        }
      })
      .catch(() => setClinicStatus('OPEN'));

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close drawer on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const getStatusBadge = () => {
    switch (clinicStatus) {
      case 'OPEN':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 animate-pulse-soft">● Clinic Open</span>;
      case 'CLOSED':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">● Clinic Closed</span>;
      case 'HOLIDAY':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">● Closed (Holiday)</span>;
      case 'EMERGENCY_CLOSED':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-200">● Emergency Closed</span>;
      default:
        return null;
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Treatments', path: '/treatments' },
    { name: 'Dental Problems', path: '/problems' },
    { name: 'Articles', path: '/blogs' },
  ];

  const dropdownLinks = [
    { name: 'About Clinic', path: '/about' },
    { name: 'Meet Dr. Satish', path: '/doctor' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHomePage = location.pathname === '/';
  const headerBgClass = isHomePage || scrolled ? 'glass-panel shadow-glass' : 'bg-transparent';

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${headerBgClass} ${scrolled ? 'py-3' : 'py-5'}`}>
      {/* Top Banner (Hours/Phone) */}
      <div className={`border-b border-slate-100/10 pb-2 mb-2 hidden md:flex justify-between text-xs max-w-7xl mx-auto px-6 text-slate-500 font-medium ${scrolled ? 'hidden' : ''}`}>
        <div className="flex items-center space-x-4">
          <span className="flex items-center"><Clock className="w-3.5 h-3.5 text-clinic-gold mr-1.5" /> Mon-Sat: 08:30 AM - 12:30 PM & 02:00 PM - 06:00 PM</span>
          <span className="flex items-center"><Phone className="w-3.5 h-3.5 text-clinic-gold mr-1.5" /> +91 99858 97927</span>
        </div>
        <div>
          {getStatusBadge()}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-clinic-primary to-clinic-light flex items-center justify-center text-white shadow-md">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path>
            </svg>
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold font-serif text-clinic-primary tracking-tight leading-tight">Sri Vasavi</h1>
            <p className="text-[10px] text-clinic-gold tracking-widest uppercase font-semibold font-sans">Dental Clinic</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold tracking-wide hover:text-clinic-gold transition-colors ${location.pathname === link.path ? 'text-clinic-gold' : 'text-clinic-primary'}`}
            >
              {link.name}
            </Link>
          ))}

          {/* More dropdown */}
          <div className="relative group py-2">
            <button className="flex items-center text-sm font-semibold tracking-wide text-clinic-primary hover:text-clinic-gold transition-colors">
              More Info <ChevronDown className="w-4 h-4 ml-1 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute right-0 mt-2 w-48 glass-panel shadow-glassStrong rounded-xl overflow-hidden py-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              {dropdownLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block px-4 py-2.5 text-xs font-semibold text-clinic-primary hover:bg-clinic-mint hover:text-clinic-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/book"
            className="flex items-center px-5 py-2.5 bg-clinic-gold hover:bg-clinic-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
          >
            <Calendar className="w-4 h-4 mr-2" /> Book Appointment
          </Link>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center space-x-4 lg:hidden">
          <div className="md:hidden">
            {getStatusBadge()}
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl text-clinic-primary bg-clinic-mint border border-clinic-primary/10 shadow-sm"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 top-[60px] bg-clinic-dark/40 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)} />
      <div className={`fixed right-0 top-[60px] h-[calc(100vh-60px)] w-72 glass-panel shadow-glassStrong z-50 p-6 flex flex-col justify-between transition-transform duration-300 ease-out transform lg:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="space-y-6">
          <nav className="flex flex-col space-y-4">
            <h3 className="text-[10px] text-clinic-gold uppercase tracking-widest font-semibold border-b border-clinic-primary/10 pb-2">Main Menu</h3>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold tracking-wide hover:text-clinic-gold transition-colors ${location.pathname === link.path ? 'text-clinic-gold' : 'text-clinic-primary'}`}
              >
                {link.name}
              </Link>
            ))}

            <h3 className="text-[10px] text-clinic-gold uppercase tracking-widest font-semibold border-b border-clinic-primary/10 pt-4 pb-2">Clinic Information</h3>
            {dropdownLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold tracking-wide hover:text-clinic-gold transition-colors ${location.pathname === link.path ? 'text-clinic-gold' : 'text-clinic-primary'}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <Link
            to="/book"
            className="w-full flex items-center justify-center py-3 bg-clinic-gold hover:bg-clinic-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md mb-4"
          >
            <Calendar className="w-4 h-4 mr-2" /> Book Appointment
          </Link>
          <div className="text-[10px] text-slate-400 text-center font-medium">
            Emergency Call: +91 99858 97927
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
