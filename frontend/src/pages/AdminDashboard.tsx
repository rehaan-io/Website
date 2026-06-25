import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Clock, Trash2, Check, X, Download, Search, Plus, LogOut, Layout 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const AdminDashboard: React.FC = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  // Tab State: 'appointments' | 'hours' | 'content'
  const [activeTab, setActiveTab] = useState<'appointments' | 'hours' | 'content'>('appointments');
  const [contentSubTab, setContentSubTab] = useState<'blogs' | 'treatments' | 'testimonials' | 'faqs' | 'assistants'>('blogs');

  // Assistants List State
  const [assistants, setAssistants] = useState<any[]>([]);

  // Appointments States
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loadingAppts, setLoadingAppts] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Status Action Modals
  const [activeModalAppt, setActiveModalAppt] = useState<any | null>(null);
  const [actionType, setActionType] = useState<'ACCEPT' | 'REJECT' | null>(null);
  
  // Accept fields
  const [estArrival, setEstArrival] = useState('');
  const [waitingTime, setWaitingTime] = useState('');
  const [adminMsg, setAdminMsg] = useState('');
  
  // Reject fields
  const [rejReason, setRejReason] = useState('');
  const [sugDate, setSugDate] = useState('');
  const [sugTime, setSugTime] = useState('');

  // Business Hours & Overrides
  const [bizHours, setBizHours] = useState<any[]>([]);
  const [holidays, setHolidays] = useState<any[]>([]);
  const [clinicStatus, setClinicStatus] = useState('OPEN');
  const [newHolidayDate, setNewHolidayDate] = useState('');
  const [newHolidayName, setNewHolidayName] = useState('');

  // Content Lists
  const [blogs, setBlogs] = useState<any[]>([]);
  const [treatments, setTreatments] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);

  // CRUD Forms (simplified in-dashboard creators)
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogSummary, setBlogSummary] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogImage, setBlogImage] = useState('');
  const [blogPublished, setBlogPublished] = useState(true);

  // FAQ Form States
  const [showFAQForm, setShowFAQForm] = useState(false);
  const [editingFAQId, setEditingFAQId] = useState<string | null>(null);
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [faqCategory, setFaqCategory] = useState('General');

  // Treatment Form States
  const [showTreatmentForm, setShowTreatmentForm] = useState(false);
  const [editingTreatmentId, setEditingTreatmentId] = useState<string | null>(null);
  const [treatmentName, setTreatmentName] = useState('');
  const [treatmentDesc, setTreatmentDesc] = useState('');
  const [treatmentDetails, setTreatmentDetails] = useState('');
  const [treatmentDuration, setTreatmentDuration] = useState('30');
  const [treatmentPrice, setTreatmentPrice] = useState('');
  const [treatmentImage, setTreatmentImage] = useState('');

  // Assistant Form States
  const [showAssistantForm, setShowAssistantForm] = useState(false);
  const [editingAssistantId, setEditingAssistantId] = useState<string | null>(null);
  const [assistantName, setAssistantName] = useState('');
  const [assistantWork, setAssistantWork] = useState('');

  // Redirect if not logged in
  useEffect(() => {
    if (!admin) {
      navigate('/admin/login');
    }
  }, [admin, navigate]);

  useEffect(() => {
    if (activeTab === 'appointments') {
      fetchAppointments();
    } else if (activeTab === 'hours') {
      fetchHoursAndHolidays();
    } else if (activeTab === 'content') {
      fetchContent();
    }
  }, [activeTab, search, statusFilter, dateFilter, page, contentSubTab]);

  const fetchAppointments = async () => {
    setLoadingAppts(true);
    try {
      const res = await api.getAdminAppointments({
        search,
        status: statusFilter,
        date: dateFilter,
        page,
        limit: 10
      });
      setAppointments(res.appointments);
      setTotalPages(res.pagination.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAppts(false);
    }
  };

  const fetchHoursAndHolidays = async () => {
    try {
      const hours = await api.getBusinessHours();
      setBizHours(hours);
      const hols = await api.getHolidays();
      setHolidays(hols);
      const settings = await api.getClinicSettings();
      setClinicStatus(settings.clinic_status || 'OPEN');
    } catch (err) {
      console.error(err);
    }
  };

  const fetchContent = async () => {
    try {
      if (contentSubTab === 'blogs') {
        const res = await api.getBlogs(); // fetches all for admin
        setBlogs(res);
      } else if (contentSubTab === 'treatments') {
        const res = await api.getTreatments();
        setTreatments(res);
      } else if (contentSubTab === 'testimonials') {
        const res = await api.getTestimonials(); // includes unapproved
        setTestimonials(res);
      } else if (contentSubTab === 'faqs') {
        const res = await api.getFAQs();
        setFaqs(res);
      } else if (contentSubTab === 'assistants') {
        const res = await api.getAssistants();
        setAssistants(res);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Status Handlers
  const handleOpenActionModal = (appt: any, type: 'ACCEPT' | 'REJECT') => {
    setActiveModalAppt(appt);
    setActionType(type);
    setEstArrival('');
    setWaitingTime('');
    setAdminMsg('');
    setRejReason('');
    setSugDate('');
    setSugTime('');
  };

  const handleStatusSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalAppt || !actionType) return;

    try {
      const payload: any = {
        status: actionType === 'ACCEPT' ? 'ACCEPTED' : 'REJECTED'
      };

      if (actionType === 'ACCEPT') {
        payload.estimatedArrivalTime = estArrival || null;
        payload.waitingTime = waitingTime || null;
        payload.adminMessage = adminMsg || null;
      } else {
        payload.rejectionReason = rejReason;
        payload.suggestedDate = sugDate || null;
        payload.suggestedTime = sugTime || null;
      }

      await api.updateAppointmentStatus(activeModalAppt.id, payload);
      setActiveModalAppt(null);
      setActionType(null);
      fetchAppointments();
    } catch (err: any) {
      alert(err.message || 'Failed to update status.');
    }
  };

  const handleSimpleStatusUpdate = async (id: string, status: 'COMPLETED' | 'CANCELLED') => {
    if (!window.confirm(`Are you sure you want to mark this appointment as ${status}?`)) return;
    try {
      await api.updateAppointmentStatus(id, { status });
      fetchAppointments();
    } catch (err: any) {
      alert(err.message || 'Failed to update status.');
    }
  };

  const handleDeleteAppointment = async (id: string) => {
    if (!window.confirm('Delete this appointment permanently? This action is irreversible.')) return;
    try {
      await api.deleteAppointment(id);
      fetchAppointments();
    } catch (err: any) {
      alert(err.message || 'Failed to delete.');
    }
  };

  // Export CSV
  const handleCSVExport = async () => {
    try {
      const blob = await api.downloadExportCSV();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sri_vasavi_appointments.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err: any) {
      alert(err.message || 'CSV Export failed.');
    }
  };

  // Business Hours and Holidays Handlers
  const handleClinicStatusToggle = async (status: string) => {
    try {
      await api.updateClinicSetting('clinic_status', status);
      setClinicStatus(status);
    } catch (err: any) {
      alert(err.message || 'Failed to toggle status.');
    }
  };

  const handleHourToggle = async (id: string, isClosed: boolean) => {
    const updated = bizHours.map(h => h.id === id ? { ...h, isClosed } : h);
    setBizHours(updated);
    try {
      await api.updateBusinessHours(updated);
    } catch (err: any) {
      alert(err.message || 'Failed to update hours.');
      fetchHoursAndHolidays();
    }
  };

  const handleAddHoliday = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHolidayDate || !newHolidayName) return;
    try {
      await api.createHoliday({ date: newHolidayDate, name: newHolidayName });
      setNewHolidayDate('');
      setNewHolidayName('');
      fetchHoursAndHolidays();
    } catch (err: any) {
      alert(err.message || 'Failed to record holiday.');
    }
  };

  const handleDeleteHoliday = async (id: string) => {
    if (!window.confirm('Remove this holiday?')) return;
    try {
      await api.deleteHoliday(id);
      fetchHoursAndHolidays();
    } catch (err: any) {
      alert(err.message || 'Failed to remove holiday.');
    }
  };

  // Content Managers
  const handleTestimonialApprove = async (id: string, currentStatus: boolean) => {
    try {
      await api.approveTestimonial(id, !currentStatus);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Approval state change failed.');
    }
  };

  const handleTestimonialDelete = async (id: string) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await api.deleteTestimonial(id);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Failed to delete.');
    }
  };

  const handleBlogCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle || !blogSummary || !blogContent) return;
    try {
      const payload = {
        title: blogTitle,
        summary: blogSummary,
        content: blogContent,
        published: blogPublished,
        imageUrl: blogImage || 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'
      };

      if (editingBlogId) {
        await api.updateBlog(editingBlogId, payload);
      } else {
        await api.createBlog(payload);
      }

      setShowBlogForm(false);
      setEditingBlogId(null);
      setBlogTitle('');
      setBlogSummary('');
      setBlogContent('');
      setBlogImage('');
      setBlogPublished(true);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Failed to save blog post.');
    }
  };

  const handleEditBlogClick = (b: any) => {
    setEditingBlogId(b.id);
    setBlogTitle(b.title);
    setBlogSummary(b.summary);
    setBlogContent(b.content);
    setBlogImage(b.imageUrl || '');
    setBlogPublished(b.published);
    setShowBlogForm(true);
  };

  const handleBlogDelete = async (id: string) => {
    if (!window.confirm('Delete this blog post permanently?')) return;
    try {
      await api.deleteBlog(id);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Delete failed.');
    }
  };

  // Treatments CRUD Handlers
  const handleTreatmentCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!treatmentName || !treatmentDesc || !treatmentDetails) return;
    try {
      const payload = {
        name: treatmentName,
        description: treatmentDesc,
        details: treatmentDetails,
        durationMins: parseInt(treatmentDuration, 10),
        priceRange: treatmentPrice,
        imageUrl: treatmentImage || 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'
      };

      if (editingTreatmentId) {
        await api.updateTreatment(editingTreatmentId, payload);
      } else {
        await api.createTreatment(payload);
      }

      setShowTreatmentForm(false);
      setEditingTreatmentId(null);
      setTreatmentName('');
      setTreatmentDesc('');
      setTreatmentDetails('');
      setTreatmentDuration('30');
      setTreatmentPrice('');
      setTreatmentImage('');
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Failed to save treatment.');
    }
  };

  const handleEditTreatmentClick = (t: any) => {
    setEditingTreatmentId(t.id);
    setTreatmentName(t.name);
    setTreatmentDesc(t.description);
    setTreatmentDetails(t.details);
    setTreatmentDuration(String(t.durationMins));
    setTreatmentPrice(t.priceRange || '');
    setTreatmentImage(t.imageUrl || '');
    setShowTreatmentForm(true);
  };

  const handleTreatmentDelete = async (id: string) => {
    if (!window.confirm('Delete this treatment permanently?')) return;
    try {
      await api.deleteTreatment(id);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Failed to delete treatment.');
    }
  };

  // Assistants CRUD Handlers
  const handleAssistantCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assistantName || !assistantWork) return;
    try {
      const payload = {
        name: assistantName,
        work: assistantWork
      };

      if (editingAssistantId) {
        await api.updateAssistant(editingAssistantId, payload);
      } else {
        await api.createAssistant(payload);
      }

      setShowAssistantForm(false);
      setEditingAssistantId(null);
      setAssistantName('');
      setAssistantWork('');
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Failed to save assistant.');
    }
  };

  const handleEditAssistantClick = (asst: any) => {
    setEditingAssistantId(asst.id);
    setAssistantName(asst.name);
    setAssistantWork(asst.work);
    setShowAssistantForm(true);
  };

  const handleAssistantDelete = async (id: string) => {
    if (!window.confirm('Remove this assistant?')) return;
    try {
      await api.deleteAssistant(id);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Failed to remove assistant.');
    }
  };

  // FAQs CRUD Handlers
  const handleFAQCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion || !faqAnswer) return;
    try {
      const payload = {
        question: faqQuestion,
        answer: faqAnswer,
        category: faqCategory
      };

      if (editingFAQId) {
        await api.updateFAQ(editingFAQId, payload);
      } else {
        await api.createFAQ(payload);
      }

      setShowFAQForm(false);
      setEditingFAQId(null);
      setFaqQuestion('');
      setFaqAnswer('');
      setFaqCategory('General');
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Failed to save FAQ.');
    }
  };

  const handleEditFAQClick = (f: any) => {
    setEditingFAQId(f.id);
    setFaqQuestion(f.question);
    setFaqAnswer(f.answer);
    setFaqCategory(f.category);
    setShowFAQForm(true);
  };

  const handleFAQDelete = async (id: string) => {
    if (!window.confirm('Delete this FAQ permanently?')) return;
    try {
      await api.deleteFAQ(id);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Failed to delete FAQ.');
    }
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
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      
      {/* Dashboard Top Heading */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-serif text-clinic-primary font-bold">Admin Workspace</h1>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Logged in: {admin?.name || 'Dr. Satish Kumar'}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider rounded-xl mt-4 md:mt-0 transition-colors"
        >
          <LogOut className="w-4 h-4 mr-2" /> Sign Out
        </button>
      </div>

      {/* Main Tab Controls */}
      <div className="flex space-x-2.5 border-b border-slate-200 mb-8 font-semibold">
        <button
          onClick={() => setActiveTab('appointments')}
          className={`px-5 py-3 text-xs uppercase tracking-wider transition-all border-b-2 flex items-center ${activeTab === 'appointments' ? 'border-clinic-gold text-clinic-primary font-bold' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <Calendar className="w-4 h-4 mr-2" /> Appointments
        </button>
        <button
          onClick={() => setActiveTab('hours')}
          className={`px-5 py-3 text-xs uppercase tracking-wider transition-all border-b-2 flex items-center ${activeTab === 'hours' ? 'border-clinic-gold text-clinic-primary font-bold' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <Clock className="w-4 h-4 mr-2" /> Timing Controls
        </button>
        <button
          onClick={() => setActiveTab('content')}
          className={`px-5 py-3 text-xs uppercase tracking-wider transition-all border-b-2 flex items-center ${activeTab === 'content' ? 'border-clinic-gold text-clinic-primary font-bold' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <Layout className="w-4 h-4 mr-2" /> Content CRUD
        </button>
      </div>

      {/* ========================================================== */}
      {/* TAB 1: APPOINTMENTS PANEL */}
      {/* ========================================================== */}
      {activeTab === 'appointments' && (
        <div className="space-y-6">
          {/* Filters card */}
          <div className="bg-white p-6 rounded-3xl border border-clinic-primary/5 shadow-sm flex flex-wrap gap-4 items-end text-xs font-semibold">
            {/* Search */}
            <div className="flex-1 min-w-[200px] relative">
              <label className="block text-[9px] uppercase tracking-wider text-clinic-primary font-bold mb-1.5">Search Patient</label>
              <input
                type="text"
                placeholder="Search name, phone, email..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none rounded-xl"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-8" />
            </div>

            {/* Status Filter */}
            <div className="w-40">
              <label className="block text-[9px] uppercase tracking-wider text-clinic-primary font-bold mb-1.5">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none rounded-xl font-bold text-clinic-primary"
              >
                <option value="ALL">All Bookings</option>
                <option value="PENDING">Pending Approval</option>
                <option value="ACCEPTED">Accepted</option>
                <option value="REJECTED">Rejected</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>

            {/* Date Filter */}
            <div className="w-40">
              <label className="block text-[9px] uppercase tracking-wider text-clinic-primary font-bold mb-1.5">Date</label>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => { setDateFilter(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none rounded-xl font-bold text-clinic-primary"
              />
            </div>

            {/* Export */}
            <button
              onClick={handleCSVExport}
              className="flex items-center px-4 py-2.5 bg-clinic-gold hover:bg-clinic-goldLight text-clinic-dark font-bold uppercase tracking-wider rounded-xl transition-all shadow-md shrink-0 mb-0.5"
            >
              <Download className="w-4 h-4 mr-2" /> Export CSV
            </button>
          </div>

          {/* Table list */}
          {loadingAppts ? (
            <div className="bg-white rounded-3xl h-96 animate-pulse border border-clinic-primary/5" />
          ) : appointments.length > 0 ? (
            <div className="bg-white rounded-3xl border border-clinic-primary/5 shadow-sm overflow-hidden text-xs font-semibold">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-clinic-primary font-bold border-b border-slate-100">
                      <th className="p-4">Patient Info</th>
                      <th className="p-4">Requested Slot</th>
                      <th className="p-4">Treatment</th>
                      <th className="p-4 text-center">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-500 font-medium">
                    {appointments.map(app => (
                      <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4">
                          <p className="font-bold text-clinic-primary">{app.patientName}</p>
                          <p className="text-[10px] text-slate-400">{app.age} yrs • {app.gender}</p>
                          <p className="text-[10px] text-slate-400">📞 {app.phone}</p>
                        </td>
                        <td className="p-4">
                          <p className="font-bold text-clinic-primary">{app.preferredDate}</p>
                          <p className="text-[10px] text-slate-400">{app.preferredTimeSlot}</p>
                        </td>
                        <td className="p-4">
                          <p className="font-bold text-clinic-primary">{app.treatment ? app.treatment.name : 'Pediatric Dental Care'}</p>
                          <p className="text-[10px] text-slate-400 leading-normal line-clamp-1 max-w-[200px]" title={app.problemDescription}>"{app.problemDescription}"</p>
                        </td>
                        <td className="p-4 text-center">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase border ${getStatusColor(app.status)}`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                          {app.status === 'PENDING' && (
                            <>
                              <button
                                onClick={() => handleOpenActionModal(app, 'ACCEPT')}
                                className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                                title="Accept"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleOpenActionModal(app, 'REJECT')}
                                className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                                title="Reject"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          {app.status === 'ACCEPTED' && (
                            <button
                              onClick={() => handleSimpleStatusUpdate(app.id, 'COMPLETED')}
                              className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-clinic-primary hover:text-white transition-all text-[10px] font-bold uppercase tracking-wider"
                            >
                              Complete
                            </button>
                          )}
                          {app.status !== 'CANCELLED' && app.status !== 'COMPLETED' && (
                            <button
                              onClick={() => handleSimpleStatusUpdate(app.id, 'CANCELLED')}
                              className="px-2 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-all text-[10px] font-bold uppercase tracking-wider"
                            >
                              Cancel
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteAppointment(app.id)}
                            className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end space-x-2 font-semibold">
                  <button
                    onClick={() => setPage(p => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent"
                  >
                    Prev
                  </button>
                  <span className="px-3 py-1.5 text-slate-500 font-bold">Page {page} of {totalPages}</span>
                  <button
                    onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                    disabled={page === totalPages}
                    className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-16 bg-white border border-clinic-primary/5 rounded-3xl text-slate-400 text-xs font-bold uppercase tracking-wider">
              No appointments found.
            </div>
          )}
        </div>
      )}

      {/* ========================================================== */}
      {/* TAB 2: BUSINESS HOURS & TIMINGS */}
      {/* ========================================================== */}
      {activeTab === 'hours' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Timings Toggle Table */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-clinic-primary/5 shadow-sm">
            <h3 className="text-lg font-serif text-clinic-primary font-bold mb-6">Business Days Config</h3>
            
            <div className="space-y-4 text-xs font-semibold text-slate-600">
              {bizHours.map(hour => (
                <div key={hour.id} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-b-0">
                  <span className="font-bold text-clinic-primary w-24">{hour.dayName}</span>
                  <span className="text-slate-400">{hour.isClosed ? 'Closed' : `${hour.openingTime} - ${hour.closingTime}`}</span>
                  
                  <div className="flex items-center space-x-3">
                    <label className="text-[10px] text-slate-400 font-bold uppercase">Weekly Off</label>
                    <input
                      type="checkbox"
                      checked={hour.isClosed}
                      onChange={(e) => handleHourToggle(hour.id, e.target.checked)}
                      className="w-4.5 h-4.5 text-clinic-primary bg-slate-50 border-slate-200 focus:ring-clinic-primary rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Overrides and Holidays */}
          <div className="lg:col-span-1 space-y-6">
            {/* Status overrides */}
            <div className="bg-white p-6 rounded-3xl border border-clinic-primary/5 shadow-sm">
              <h3 className="text-xs uppercase tracking-widest text-clinic-gold font-bold mb-4">Manual Override</h3>
              <div className="space-y-2 text-xs font-bold text-clinic-primary">
                {[
                  { value: 'OPEN', label: '🟢 Clinic Open' },
                  { value: 'CLOSED', label: '🔴 Clinic Closed' },
                  { value: 'HOLIDAY', label: '🟡 Holiday mode' },
                  { value: 'EMERGENCY_CLOSED', label: '🚨 Emergency Closed' }
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => handleClinicStatusToggle(opt.value)}
                    className={`w-full py-2.5 px-4 rounded-xl text-left border transition-all ${clinicStatus === opt.value ? 'bg-clinic-primary text-white border-clinic-primary shadow-sm' : 'bg-slate-50 border-slate-200 hover:border-clinic-gold'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Holidays Adder */}
            <div className="bg-white p-6 rounded-3xl border border-clinic-primary/5 shadow-sm">
              <h3 className="text-xs uppercase tracking-widest text-clinic-gold font-bold mb-4">Clinic Holidays</h3>
              
              <form onSubmit={handleAddHoliday} className="space-y-3 mb-6 text-xs font-semibold">
                <div>
                  <input
                    type="date"
                    required
                    value={newHolidayDate}
                    onChange={(e) => setNewHolidayDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Holiday Name (e.g. Diwali)"
                    value={newHolidayName}
                    onChange={(e) => setNewHolidayName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-clinic-primary hover:bg-clinic-dark text-white rounded-lg font-bold uppercase tracking-wider text-[10px]"
                >
                  Add Holiday
                </button>
              </form>

              {/* List */}
              <div className="space-y-2 text-xs font-medium text-slate-500 max-h-48 overflow-y-auto pr-1">
                {holidays.map(h => (
                  <div key={h.id} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <div>
                      <p className="font-bold text-clinic-primary">{h.name}</p>
                      <p className="text-[10px] text-slate-400">{h.date}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteHoliday(h.id)}
                      className="text-slate-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* TAB 3: CONTENT CRUD */}
      {/* ========================================================== */}
      {activeTab === 'content' && (
        <div className="space-y-8">
          
          {/* Sub tab selectors */}
          <div className="flex space-x-2 border-b border-slate-200 pb-2 text-xs font-bold text-slate-400">
            <button onClick={() => setContentSubTab('blogs')} className={`px-4 py-2 rounded-lg ${contentSubTab === 'blogs' ? 'bg-clinic-mint text-clinic-primary font-bold' : ''}`}>Blogs CRUD</button>
            <button onClick={() => setContentSubTab('treatments')} className={`px-4 py-2 rounded-lg ${contentSubTab === 'treatments' ? 'bg-clinic-mint text-clinic-primary font-bold' : ''}`}>Treatments</button>
            <button onClick={() => setContentSubTab('assistants')} className={`px-4 py-2 rounded-lg ${contentSubTab === 'assistants' ? 'bg-clinic-mint text-clinic-primary font-bold' : ''}`}>Assistants</button>
            <button onClick={() => setContentSubTab('testimonials')} className={`px-4 py-2 rounded-lg ${contentSubTab === 'testimonials' ? 'bg-clinic-mint text-clinic-primary font-bold' : ''}`}>Reviews moderation</button>
            <button onClick={() => setContentSubTab('faqs')} className={`px-4 py-2 rounded-lg ${contentSubTab === 'faqs' ? 'bg-clinic-mint text-clinic-primary font-bold' : ''}`}>FAQs</button>
          </div>

          {/* Blogs Sub Panel */}
          {contentSubTab === 'blogs' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-serif font-bold text-clinic-primary">Manage Educational Articles</h3>
                <button
                  onClick={() => {
                    setEditingBlogId(null);
                    setBlogTitle('');
                    setBlogSummary('');
                    setBlogContent('');
                    setBlogImage('');
                    setBlogPublished(true);
                    setShowBlogForm(!showBlogForm);
                  }}
                  className="flex items-center px-3 py-1.5 bg-clinic-primary hover:bg-clinic-dark text-white text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" /> Add Article
                </button>
              </div>

              {/* Creator/Editor Form Modal/Toggle */}
              {showBlogForm && (
                <form onSubmit={handleBlogCreateOrUpdate} className="bg-white p-6 rounded-2xl border border-clinic-primary/5 shadow-sm space-y-4 text-xs font-semibold text-slate-600">
                  <h4 className="font-serif text-clinic-primary font-bold text-sm">
                    {editingBlogId ? 'Edit Article details' : 'New Article details'}
                  </h4>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Title</label>
                    <input type="text" required value={blogTitle} onChange={(e) => setBlogTitle(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="e.g. Tooth Whitening safety tips" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Summary</label>
                    <input type="text" required value={blogSummary} onChange={(e) => setBlogSummary(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="Short description shown in list" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Image URL</label>
                    <input type="text" value={blogImage} onChange={(e) => setBlogImage(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="Image link from Unsplash" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Markdown Body</label>
                    <textarea rows={6} required value={blogContent} onChange={(e) => setBlogContent(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none leading-relaxed" placeholder="Detailed content... use markdown headers if required." />
                  </div>
                  <div className="flex items-center space-x-3">
                    <label className="text-[10px] font-bold uppercase text-clinic-primary">Publish Immediately</label>
                    <input type="checkbox" checked={blogPublished} onChange={(e) => setBlogPublished(e.target.checked)} className="w-4 h-4 rounded text-clinic-primary" />
                  </div>
                  <div className="flex space-x-3 justify-end pt-2">
                    <button type="button" onClick={() => setShowBlogForm(false)} className="px-4 py-2 border rounded-lg text-slate-400">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-clinic-primary text-white rounded-lg">Save Article</button>
                  </div>
                </form>
              )}

              {/* List */}
              <div className="bg-white rounded-2xl border border-clinic-primary/5 shadow-sm overflow-hidden text-xs font-semibold text-slate-500">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-clinic-primary border-b">
                      <th className="p-3">Title</th>
                      <th className="p-3">Summary</th>
                      <th className="p-3">State</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {blogs.map(b => (
                      <tr key={b.id}>
                        <td className="p-3 font-bold text-clinic-primary">{b.title}</td>
                        <td className="p-3 max-w-xs truncate">{b.summary}</td>
                        <td className="p-3 uppercase font-bold text-[10px]">{b.published ? '🟢 Published' : '🔴 Draft'}</td>
                        <td className="p-3 text-right space-x-2">
                          <button onClick={() => handleEditBlogClick(b)} className="text-slate-400 hover:text-clinic-gold">
                            Edit
                          </button>
                          <button onClick={() => handleBlogDelete(b.id)} className="text-slate-400 hover:text-rose-600">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Treatments Sub Panel (Full CRUD) */}
          {contentSubTab === 'treatments' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-serif font-bold text-clinic-primary">Manage Clinic Treatments & Fees</h3>
                <button
                  onClick={() => {
                    setEditingTreatmentId(null);
                    setTreatmentName('');
                    setTreatmentDesc('');
                    setTreatmentDetails('');
                    setTreatmentDuration('30');
                    setTreatmentPrice('');
                    setTreatmentImage('');
                    setShowTreatmentForm(true);
                  }}
                  className="flex items-center px-3 py-1.5 bg-clinic-primary hover:bg-clinic-dark text-white text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" /> Add Treatment
                </button>
              </div>

              {showTreatmentForm && (
                <form onSubmit={handleTreatmentCreateOrUpdate} className="bg-white p-6 rounded-2xl border border-clinic-primary/5 shadow-sm space-y-4 text-xs font-semibold text-slate-600">
                  <h4 className="font-serif text-clinic-primary font-bold text-sm">
                    {editingTreatmentId ? 'Edit Treatment details' : 'New Treatment details'}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Treatment Name *</label>
                      <input type="text" required value={treatmentName} onChange={(e) => setTreatmentName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="e.g. Invisible Aligners" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Price Range / Estimate *</label>
                      <input type="text" required value={treatmentPrice} onChange={(e) => setTreatmentPrice(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="e.g. ₹20,000 - ₹50,000" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Duration (minutes)</label>
                      <input type="number" value={treatmentDuration} onChange={(e) => setTreatmentDuration(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="30" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Image URL</label>
                      <input type="text" value={treatmentImage} onChange={(e) => setTreatmentImage(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="Image link from Unsplash" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Summary Description *</label>
                    <input type="text" required value={treatmentDesc} onChange={(e) => setTreatmentDesc(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="Short intro shown on cards" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Detailed Description (Markdown) *</label>
                    <textarea rows={5} required value={treatmentDetails} onChange={(e) => setTreatmentDetails(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none leading-relaxed" placeholder="Detailed procedure steps..." />
                  </div>
                  <div className="flex space-x-3 justify-end pt-2">
                    <button type="button" onClick={() => setShowTreatmentForm(false)} className="px-4 py-2 border rounded-lg text-slate-400">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-clinic-primary text-white rounded-lg">Save Treatment</button>
                  </div>
                </form>
              )}

              <div className="bg-white rounded-2xl border border-clinic-primary/5 shadow-sm overflow-hidden text-xs font-semibold text-slate-500">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-clinic-primary border-b">
                      <th className="p-3">Treatment Name</th>
                      <th className="p-3">Price Range</th>
                      <th className="p-3 text-center">Duration</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {treatments.map(t => (
                      <tr key={t.id} className="hover:bg-slate-50/20">
                        <td className="p-3 font-bold text-clinic-primary">{t.name}</td>
                        <td className="p-3 text-clinic-gold">{t.priceRange}</td>
                        <td className="p-3 text-center">{t.durationMins} mins</td>
                        <td className="p-3 text-right space-x-2">
                          <button onClick={() => handleEditTreatmentClick(t)} className="text-slate-400 hover:text-clinic-gold">
                            Edit
                          </button>
                          <button onClick={() => handleTreatmentDelete(t.id)} className="text-slate-400 hover:text-rose-600">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Assistants Sub Panel (Full CRUD) */}
          {contentSubTab === 'assistants' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-serif font-bold text-clinic-primary">Manage Staff Assistants</h3>
                <button
                  onClick={() => {
                    setEditingAssistantId(null);
                    setAssistantName('');
                    setAssistantWork('');
                    setShowAssistantForm(true);
                  }}
                  className="flex items-center px-3 py-1.5 bg-clinic-primary hover:bg-clinic-dark text-white text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" /> Add Assistant
                </button>
              </div>

              {showAssistantForm && (
                <form onSubmit={handleAssistantCreateOrUpdate} className="bg-white p-6 rounded-2xl border border-clinic-primary/5 shadow-sm space-y-4 text-xs font-semibold text-slate-600">
                  <h4 className="font-serif text-clinic-primary font-bold text-sm">
                    {editingAssistantId ? 'Edit Assistant Details' : 'New Assistant Details'}
                  </h4>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Name *</label>
                    <input type="text" required value={assistantName} onChange={(e) => setAssistantName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="e.g. Anjali Sharma" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Role / Work Description *</label>
                    <input type="text" required value={assistantWork} onChange={(e) => setAssistantWork(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="e.g. Lead Dental Hygienist & Sterilization Officer" />
                  </div>
                  <div className="flex space-x-3 justify-end pt-2">
                    <button type="button" onClick={() => setShowAssistantForm(false)} className="px-4 py-2 border rounded-lg text-slate-400">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-clinic-primary text-white rounded-lg">Save Details</button>
                  </div>
                </form>
              )}

              <div className="bg-white rounded-2xl border border-clinic-primary/5 shadow-sm overflow-hidden text-xs font-semibold text-slate-500">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-clinic-primary border-b">
                      <th className="p-3">Assistant Name</th>
                      <th className="p-3">Role / Work</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {assistants.map(asst => (
                      <tr key={asst.id} className="hover:bg-slate-50/20">
                        <td className="p-3 font-bold text-clinic-primary">{asst.name}</td>
                        <td className="p-3">{asst.work}</td>
                        <td className="p-3 text-right space-x-2">
                          <button onClick={() => handleEditAssistantClick(asst)} className="text-slate-400 hover:text-clinic-gold">
                            Edit
                          </button>
                          <button onClick={() => handleAssistantDelete(asst.id)} className="text-slate-400 hover:text-rose-600">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Testimonials Sub Panel (Approval / Moderation) */}
          {contentSubTab === 'testimonials' && (
            <div className="bg-white rounded-2xl border border-clinic-primary/5 shadow-sm overflow-hidden text-xs font-semibold text-slate-500">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-clinic-primary border-b">
                    <th className="p-3">Patient Name</th>
                    <th className="p-3">Review</th>
                    <th className="p-3 text-center">Rating</th>
                    <th className="p-3 text-center">Approve</th>
                    <th className="p-3 text-right">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {testimonials.map(t => (
                    <tr key={t.id}>
                      <td className="p-3 font-bold text-clinic-primary">{t.patientName}</td>
                      <td className="p-3 max-w-sm italic truncate">"{t.review}"</td>
                      <td className="p-3 text-center text-clinic-gold">{'★'.repeat(t.rating)}</td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => handleTestimonialApprove(t.id, t.approved)}
                          className={`px-3 py-1 rounded-lg font-bold uppercase text-[9px] ${t.approved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800 animate-pulse'}`}
                        >
                          {t.approved ? 'Live' : 'Pending Approve'}
                        </button>
                      </td>
                      <td className="p-3 text-right">
                        <button onClick={() => handleTestimonialDelete(t.id)} className="text-slate-400 hover:text-rose-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* FAQs Sub Panel */}
          {contentSubTab === 'faqs' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-serif font-bold text-clinic-primary">Manage FAQs</h3>
                <button
                  onClick={() => {
                    setEditingFAQId(null);
                    setFaqQuestion('');
                    setFaqAnswer('');
                    setFaqCategory('General');
                    setShowFAQForm(!showFAQForm);
                  }}
                  className="flex items-center px-3 py-1.5 bg-clinic-primary hover:bg-clinic-dark text-white text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" /> Add FAQ
                </button>
              </div>

              {showFAQForm && (
                <form onSubmit={handleFAQCreateOrUpdate} className="bg-white p-6 rounded-2xl border border-clinic-primary/5 shadow-sm space-y-4 text-xs font-semibold text-slate-600">
                  <h4 className="font-serif text-clinic-primary font-bold text-sm">
                    {editingFAQId ? 'Edit FAQ details' : 'New FAQ details'}
                  </h4>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Question *</label>
                    <input type="text" required value={faqQuestion} onChange={(e) => setFaqQuestion(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none" placeholder="e.g. Is there parking available?" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Answer *</label>
                    <textarea rows={4} required value={faqAnswer} onChange={(e) => setFaqAnswer(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none leading-relaxed" placeholder="Detailed answer description..." />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Category</label>
                    <select value={faqCategory} onChange={(e) => setFaqCategory(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none">
                      <option value="General">General</option>
                      <option value="Appointments">Appointments</option>
                      <option value="Billing">Billing</option>
                      <option value="Treatments">Treatments</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="flex space-x-3 justify-end pt-2">
                    <button type="button" onClick={() => setShowFAQForm(false)} className="px-4 py-2 border rounded-lg text-slate-400">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-clinic-primary text-white rounded-lg">Save FAQ</button>
                  </div>
                </form>
              )}

              <div className="bg-white rounded-2xl border border-clinic-primary/5 shadow-sm overflow-hidden text-xs font-semibold text-slate-500">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-clinic-primary border-b">
                      <th className="p-3">Question</th>
                      <th className="p-3">Answer</th>
                      <th className="p-3">Category</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {faqs.map(f => (
                      <tr key={f.id}>
                        <td className="p-3 font-bold text-clinic-primary max-w-xs truncate">{f.question}</td>
                        <td className="p-3 max-w-xs truncate">{f.answer}</td>
                        <td className="p-3 text-clinic-gold uppercase text-[10px]">{f.category}</td>
                        <td className="p-3 text-right space-x-2">
                          <button onClick={() => handleEditFAQClick(f)} className="text-slate-400 hover:text-clinic-gold">
                            Edit
                          </button>
                          <button onClick={() => handleFAQDelete(f.id)} className="text-slate-400 hover:text-rose-600">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      )}

      {/* ========================================================== */}
      {/* STATUS UPDATE MODALS */}
      {/* ========================================================== */}
      <AnimatePresence>
        {activeModalAppt && actionType && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setActiveModalAppt(null); setActionType(null); }}
              className="absolute inset-0 bg-clinic-dark/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-3xl w-full max-w-md shadow-2xl p-6 md:p-8 z-10 border border-clinic-primary/10"
            >
              <h2 className="text-xl font-serif text-clinic-primary font-bold mb-2">
                {actionType === 'ACCEPT' ? 'Accept Appointment' : 'Reject Appointment'}
              </h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-6">Patient: {activeModalAppt.patientName}</p>

              <form onSubmit={handleStatusSubmit} className="space-y-4 text-xs font-semibold text-slate-600">
                {actionType === 'ACCEPT' ? (
                  <>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Estimated Arrival Time</label>
                      <input
                        type="text"
                        value={estArrival}
                        onChange={(e) => setEstArrival(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none"
                        placeholder="e.g. Please arrive around 9:20 AM."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Estimated Waiting Time</label>
                      <input
                        type="text"
                        value={waitingTime}
                        onChange={(e) => setWaitingTime(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none"
                        placeholder="e.g. Less than 15 minutes."
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Custom Message</label>
                      <textarea
                        value={adminMsg}
                        onChange={(e) => setAdminMsg(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none leading-relaxed"
                        placeholder="e.g. Please bring details of past medical history."
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Rejection Reason *</label>
                      <input
                        type="text"
                        required
                        value={rejReason}
                        onChange={(e) => setRejReason(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none"
                        placeholder="e.g. Clinic Closed for Public Holiday"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Suggested Date</label>
                        <input
                          type="date"
                          value={sugDate}
                          onChange={(e) => setSugDate(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1">Suggested Time Slot</label>
                        <select
                          value={sugTime}
                          onChange={(e) => setSugTime(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 border rounded-lg focus:outline-none font-bold text-clinic-primary"
                        >
                          <option value="">No recommendation</option>
                          <option value="08:30-09:30">08:30-09:30</option>
                          <option value="09:30-10:30">09:30-10:30</option>
                          <option value="10:30-11:30">10:30-11:30</option>
                          <option value="11:30-12:30">11:30-12:30</option>
                          <option value="02:00-03:00">02:00-03:00</option>
                          <option value="03:00-04:00">03:00-04:00</option>
                          <option value="04:00-05:00">04:00-05:00</option>
                          <option value="05:00-06:00">05:00-06:00</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <div className="flex space-x-3 justify-end pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => { setActiveModalAppt(null); setActionType(null); }}
                    className="px-4 py-2 border rounded-lg text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-clinic-primary hover:bg-clinic-dark text-white rounded-lg"
                  >
                    Confirm Action
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AdminDashboard;
