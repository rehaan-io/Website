import { Router } from 'express';
import { loginAdmin } from '../controllers/authController';
import {
  bookAppointment,
  getPatientAppointments,
  getAdminAppointments,
  getSlotsAvailability,
  updateAppointmentStatus,
  deleteAppointment,
  exportAppointmentsCSV
} from '../controllers/appointmentController';
import {
  getTreatments,
  createTreatment,
  updateTreatment,
  deleteTreatment,
  getProblems,
  getProblemBySlug,
  createProblem,
  updateProblem,
  deleteProblem,
  getBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog,
  getFAQs,
  createFAQ,
  updateFAQ,
  deleteFAQ,
  getGallery,
  createGallery,
  deleteGallery,
  getTestimonials,
  createTestimonial,
  updateTestimonialApproval,
  deleteTestimonial,
  getBusinessHours,
  updateBusinessHours,
  getHolidays,
  createHoliday,
  deleteHoliday,
  getClinicSettings,
  updateClinicSettings,
  getAssistants,
  createAssistant,
  updateAssistant,
  deleteAssistant
} from '../controllers/contentController';
import { authenticateAdmin } from '../middleware/auth';
import {
  validateLogin,
  validateBooking,
  validateAppointmentStatusUpdate
} from '../middleware/validation';

const router = Router();

// ==========================================
// PUBLIC ENDPOINTS
// ==========================================

// Auth
router.post('/auth/login', validateLogin, loginAdmin);

// Appointments (Patient facing)
router.post('/appointments/book', validateBooking, bookAppointment);
router.get('/appointments/status', getPatientAppointments);
router.get('/slots', getSlotsAvailability);

// Content (Patient facing)
router.get('/treatments', getTreatments);
router.get('/problems', getProblems);
router.get('/problems/:slug', getProblemBySlug);
router.get('/blogs', getBlogs);
router.get('/blogs/:slug', getBlogBySlug);
router.get('/faqs', getFAQs);
router.get('/gallery', getGallery);
router.get('/testimonials', getTestimonials);
router.post('/testimonials', createTestimonial); // patient submit review
router.get('/business-hours', getBusinessHours);
router.get('/holidays', getHolidays);
router.get('/settings', getClinicSettings);
router.get('/assistants', getAssistants);

// ==========================================
// ADMIN PROTECTED ENDPOINTS
// ==========================================

// Appointments
router.get('/admin/appointments', authenticateAdmin, getAdminAppointments);
router.get('/admin/appointments/export', authenticateAdmin, exportAppointmentsCSV);
router.put('/admin/appointments/:id/status', authenticateAdmin, validateAppointmentStatusUpdate, updateAppointmentStatus);
router.delete('/admin/appointments/:id', authenticateAdmin, deleteAppointment);

// Treatments
router.post('/admin/treatments', authenticateAdmin, createTreatment);
router.put('/admin/treatments/:id', authenticateAdmin, updateTreatment);
router.delete('/admin/treatments/:id', authenticateAdmin, deleteTreatment);

// Dental Problems
router.post('/admin/problems', authenticateAdmin, createProblem);
router.put('/admin/problems/:id', authenticateAdmin, updateProblem);
router.delete('/admin/problems/:id', authenticateAdmin, deleteProblem);

// Blogs
router.post('/admin/blogs', authenticateAdmin, createBlog);
router.put('/admin/blogs/:id', authenticateAdmin, updateBlog);
router.delete('/admin/blogs/:id', authenticateAdmin, deleteBlog);

// FAQs
router.post('/admin/faqs', authenticateAdmin, createFAQ);
router.put('/admin/faqs/:id', authenticateAdmin, updateFAQ);
router.delete('/admin/faqs/:id', authenticateAdmin, deleteFAQ);

// Gallery
router.post('/admin/gallery', authenticateAdmin, createGallery);
router.delete('/admin/gallery/:id', authenticateAdmin, deleteGallery);

// Testimonials
router.put('/admin/testimonials/:id/approve', authenticateAdmin, updateTestimonialApproval);
router.delete('/admin/testimonials/:id', authenticateAdmin, deleteTestimonial);

// Hours, Holidays & Settings
router.put('/admin/business-hours', authenticateAdmin, updateBusinessHours);
router.post('/admin/holidays', authenticateAdmin, createHoliday);
router.delete('/admin/holidays/:id', authenticateAdmin, deleteHoliday);
router.put('/admin/settings', authenticateAdmin, updateClinicSettings);

// Assistants
router.post('/admin/assistants', authenticateAdmin, createAssistant);
router.put('/admin/assistants/:id', authenticateAdmin, updateAssistant);
router.delete('/admin/assistants/:id', authenticateAdmin, deleteAssistant);

export default router;
