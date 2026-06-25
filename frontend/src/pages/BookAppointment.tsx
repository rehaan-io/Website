import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Search, Info } from 'lucide-react';
import { api } from '../services/api';

const BookAppointment: React.FC = () => {
  const location = useLocation();
  const stateTreatmentId = location.state?.treatmentId || '';

  // Tab State: 'book' | 'status'
  const [activeTab, setActiveTab] = useState<'book' | 'status'>('book');

  // Book Form State
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [problemDescription, setProblemDescription] = useState('');
  const [treatmentId, setTreatmentId] = useState(stateTreatmentId);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('');

  // Loaded metadata
  const [treatments, setTreatments] = useState<any[]>([]);
  const [availableSlots, setAvailableSlots] = useState<any[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [dateClosed, setDateClosed] = useState(false);
  const [closedReason, setClosedReason] = useState('');

  // Status Search State
  const [searchPhone, setSearchPhone] = useState('');
  const [appointmentsStatus, setAppointmentsStatus] = useState<any[]>([]);
  const [searchingStatus, setSearchingStatus] = useState(false);

  // General States
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Load treatments on mount
  useEffect(() => {
    api.getTreatments()
      .then(res => setTreatments(res))
      .catch(err => console.error(err));
  }, []);

  // Fetch slots whenever preferredDate changes
  useEffect(() => {
    if (!preferredDate) return;

    setLoadingSlots(true);
    setDateClosed(false);
    setClosedReason('');
    setAvailableSlots([]);
    setPreferredTimeSlot('');
    setErrorMsg('');

    api.getSlotsAvailability(preferredDate)
      .then(res => {
        if (res.closed) {
          setDateClosed(true);
          setClosedReason(res.reason);
        } else {
          setAvailableSlots(res.slots || []);
        }
        setLoadingSlots(false);
      })
      .catch(err => {
        console.error('Slots fetch error:', err);
        setErrorMsg('Clinic server is offline or database is not connected. Showing default open slots.');
        setAvailableSlots([
          { slot: '08:30-09:30', booked: 0, isFull: false },
          { slot: '09:30-10:30', booked: 0, isFull: false },
          { slot: '10:30-11:30', booked: 0, isFull: false },
          { slot: '11:30-12:30', booked: 0, isFull: false },
          { slot: '02:00-03:00', booked: 0, isFull: false },
          { slot: '03:00-04:00', booked: 0, isFull: false },
          { slot: '04:00-05:00', booked: 0, isFull: false },
          { slot: '05:00-06:00', booked: 0, isFull: false }
        ]);
        setLoadingSlots(false);
      });
  }, [preferredDate]);

  // Handle Booking Submit
  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !age || !phone || !email || !problemDescription || !preferredDate || !preferredTimeSlot) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    // Validate Phone (Indian format)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number (e.g. 9985897927).');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      await api.bookAppointment({
        patientName,
        age: parseInt(age, 10),
        gender,
        phone,
        email,
        problemDescription,
        treatmentId: treatmentId || null,
        preferredDate,
        preferredTimeSlot
      });

      setSuccessMsg(`Appointment booked successfully! You can track the status using your phone number (${phone}) under the "Track Status" tab.`);
      // reset form
      setPatientName('');
      setAge('');
      setPhone('');
      setEmail('');
      setProblemDescription('');
      setTreatmentId('');
      setPreferredDate('');
      setPreferredTimeSlot('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Status Lookup
  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchPhone) return;

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(searchPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSearchingStatus(true);
    setErrorMsg('');
    setAppointmentsStatus([]);

    try {
      const res = await api.checkAppointmentStatus(searchPhone);
      setAppointmentsStatus(res.appointments);
      if (res.appointments.length === 0) {
        setErrorMsg('No appointments found under this phone number.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Lookup failed.');
    } finally {
      setSearchingStatus(false);
    }
  };

  // get min date (today)
  const getMinDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'ACCEPTED': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'REJECTED': return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'COMPLETED': return 'bg-slate-100 text-slate-800 border-slate-200';
      case 'CANCELLED': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Toggle tabs */}
        <div className="flex border-b border-slate-200 mb-10 justify-center">
          <button
            onClick={() => { setActiveTab('book'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`px-8 py-3.5 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${activeTab === 'book' ? 'border-clinic-gold text-clinic-primary font-bold' : 'border-transparent text-slate-400'}`}
          >
            Book Appointment
          </button>
          <button
            onClick={() => { setActiveTab('status'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`px-8 py-3.5 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${activeTab === 'status' ? 'border-clinic-gold text-clinic-primary font-bold' : 'border-transparent text-slate-400'}`}
          >
            Track Status
          </button>
        </div>

        {/* Global Feedback */}
        {successMsg && (
          <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-100 text-xs font-medium leading-relaxed mb-8 flex items-start">
            <ShieldCheck className="w-5 h-5 text-emerald-500 mr-2 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div className="bg-rose-50 text-rose-800 p-4 rounded-xl border border-rose-100 text-xs font-medium mb-8">
            {errorMsg}
          </div>
        )}

        {/* TAB 1: BOOKING FORM */}
        {activeTab === 'book' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 md:p-10 rounded-3xl border border-clinic-primary/5 shadow-sm"
          >
            <h2 className="text-2xl font-serif text-clinic-primary font-bold mb-2">Book a Consult</h2>
            <p className="text-[11px] text-slate-400 font-medium mb-8">Patients do not need to register accounts. Please complete the details below.</p>

            <form onSubmit={handleBooking} className="space-y-6 text-xs font-medium">
              
              {/* Row 1: Name & Age */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Patient Name *</label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl"
                    placeholder="Full patient name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Age *</label>
                  <input
                    type="number"
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl"
                    placeholder="Age"
                    min="0"
                    max="120"
                  />
                </div>
              </div>

              {/* Row 2: Gender, Phone, Email */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Gender *</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl font-bold text-clinic-primary"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl"
                    placeholder="10-digit mobile number"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl"
                    placeholder="e.g. name@example.com"
                  />
                </div>
              </div>

              {/* Row 3: Treatment Selection */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Requested Treatment</label>
                <select
                  value={treatmentId}
                  onChange={(e) => setTreatmentId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl font-bold text-clinic-primary"
                >
                  <option value="">Pediatric Dental Care (Default / General checkup)</option>
                  {treatments.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              {/* Row 4: Problem description */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Symptoms / Problem Description *</label>
                <textarea
                  required
                  rows={3}
                  value={problemDescription}
                  onChange={(e) => setProblemDescription(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl leading-relaxed"
                  placeholder="Describe your toothache, swelling, bleeding gums or aesthetic concerns..."
                />
              </div>

              {/* Row 5: Appointment Date & Time Slots */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-100">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    min={getMinDate()}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl font-bold text-clinic-primary"
                  />
                  <div className="text-[10px] text-slate-400 mt-2 font-medium">Clinic is closed on Sundays and Public Holidays.</div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Preferred Time Slot *</label>
                  {loadingSlots ? (
                    <div className="text-xs text-slate-400 font-bold animate-pulse">Loading slot capacities...</div>
                  ) : preferredDate ? (
                    dateClosed ? (
                      <div className="p-3 bg-rose-50 text-rose-800 rounded-xl text-xs border border-rose-100 font-semibold flex items-center">
                        <Info className="w-4 h-4 mr-2 shrink-0" />
                        <span>Closed: {closedReason}</span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        {availableSlots.map(s => (
                          <button
                            key={s.slot}
                            type="button"
                            disabled={s.isFull}
                            onClick={() => setPreferredTimeSlot(s.slot)}
                            className={`p-2.5 rounded-xl border text-[11px] font-bold transition-all text-center flex flex-col justify-center ${s.isFull ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed' : preferredTimeSlot === s.slot ? 'bg-clinic-primary text-white border-clinic-primary shadow-sm' : 'border-slate-200 text-clinic-primary hover:border-clinic-gold'}`}
                          >
                            <span>{s.slot}</span>
                            <span className="text-[9px] font-normal block opacity-80">
                              {s.isFull ? 'Full' : `${15 - s.booked} left`}
                            </span>
                          </button>
                        ))}
                      </div>
                    )
                  ) : (
                    <div className="text-xs text-slate-400 font-medium">Please select a preferred date first.</div>
                  )}
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={submitting || (preferredDate && dateClosed) || !preferredTimeSlot}
                  className="w-full py-3.5 bg-clinic-gold hover:bg-clinic-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md disabled:bg-slate-400 disabled:shadow-none"
                >
                  {submitting ? 'Submitting request...' : 'Confirm Appointment Request'}
                </button>
              </div>

            </form>
          </motion.div>
        )}

        {/* TAB 2: STATUS LOOKUP */}
        {activeTab === 'status' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Search Card */}
            <div className="bg-white p-8 rounded-3xl border border-clinic-primary/5 shadow-sm">
              <h2 className="text-2xl font-serif text-clinic-primary font-bold mb-2">Track Your Appointments</h2>
              <p className="text-[11px] text-slate-400 font-medium mb-8">Enter your 10-digit mobile number to view appointment status updates.</p>

              <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-4 items-end text-xs font-medium">
                <div className="flex-1 w-full">
                  <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={searchPhone}
                    onChange={(e) => setSearchPhone(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl text-xs font-bold"
                    placeholder="Enter phone number"
                  />
                </div>
                <button
                  type="submit"
                  disabled={searchingStatus}
                  className="w-full sm:w-auto px-8 py-3 bg-clinic-primary hover:bg-clinic-dark disabled:bg-slate-400 text-white font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center shrink-0"
                >
                  <Search className="w-4 h-4 mr-2" /> Search
                </button>
              </form>
            </div>

            {/* Results Grid */}
            {appointmentsStatus.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-xs uppercase tracking-widest text-clinic-gold font-bold border-b border-slate-100 pb-2">Active Bookings</h3>
                
                {appointmentsStatus.map(app => (
                  <motion.div
                    key={app.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-3xl border border-clinic-primary/5 shadow-sm overflow-hidden"
                  >
                    {/* Header bar */}
                    <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex flex-wrap justify-between items-center gap-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-bold text-clinic-primary">Slot: {app.preferredDate} @ {app.preferredTimeSlot}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </div>

                    {/* Details block */}
                    <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-medium text-slate-500">
                      <div className="space-y-2">
                        <p><span className="text-clinic-primary font-bold">Patient Name:</span> {app.patientName}</p>
                        <p><span className="text-clinic-primary font-bold">Age / Gender:</span> {app.age} years / {app.gender}</p>
                        <p><span className="text-clinic-primary font-bold">Treatment Requested:</span> {app.treatment ? app.treatment.name : 'Pediatric Dental Care'}</p>
                        <p className="italic text-slate-400"><span className="text-clinic-primary font-bold not-italic">Symptom Note:</span> "{app.problemDescription}"</p>
                      </div>

                      {/* Admin overrides/notes */}
                      <div className="bg-clinic-mint/50 p-6 rounded-2xl border border-clinic-primary/5 space-y-4">
                        <h4 className="text-[10px] uppercase font-bold text-clinic-primary tracking-wider">Doctor Feedback</h4>
                        
                        {app.status === 'PENDING' && (
                          <p className="text-[11px] text-slate-400 italic">Your request is queued for clinical approval. Dr. Satish will confirm slot arrival details shortly.</p>
                        )}

                        {app.status === 'ACCEPTED' && (
                          <div className="space-y-2">
                            {app.estimatedArrivalTime && (
                              <p className="text-emerald-800"><span className="font-bold">Estimated Arrival:</span> {app.estimatedArrivalTime}</p>
                            )}
                            {app.waitingTime && (
                              <p className="text-emerald-800"><span className="font-bold">Estimated Waiting Time:</span> {app.waitingTime}</p>
                            )}
                            {app.adminMessage && (
                              <p className="text-slate-600 bg-white p-2.5 rounded-xl border border-slate-100 leading-relaxed font-semibold">" {app.adminMessage} "</p>
                            )}
                          </div>
                        )}

                        {app.status === 'REJECTED' && (
                          <div className="space-y-2">
                            <p className="text-rose-800"><span className="font-bold">Reason:</span> {app.rejectionReason}</p>
                            {(app.suggestedDate || app.suggestedTime) && (
                              <div className="pt-2 border-t border-rose-100/50 mt-2 text-slate-600">
                                <p className="font-bold text-[10px] uppercase text-rose-800 mb-1">Suggested Re-schedule Slot:</p>
                                <p>Date: {app.suggestedDate || 'Same Date'}</p>
                                <p>Time Slot: {app.suggestedTime || 'Same Time'}</p>
                              </div>
                            )}
                          </div>
                        )}

                        {app.status === 'CANCELLED' && (
                          <p className="text-[11px] text-slate-400 italic">This appointment has been cancelled.</p>
                        )}
                        
                        {app.status === 'COMPLETED' && (
                          <p className="text-[11px] text-slate-400 italic">This consult has been completed. Thank you!</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BookAppointment;
