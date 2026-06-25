const API_BASE_URL = 'https://dental-995m.onrender.com/api';

// Helper to construct headers
const getHeaders = (isJson = true) => {
  const headers: HeadersInit = {};
  if (isJson) {
    headers['Content-Type'] = 'application/json';
  }
  const token = localStorage.getItem('admin_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// Response helper
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = errorData.error || errorData.message || `API Error: ${response.status}`;
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      window.dispatchEvent(new Event('auth-logout'));
    }
    throw new Error(errorMsg);
  }
  return response.json();
};

export const api = {
  // ==========================================
  // PUBLIC ENDPOINTS
  // ==========================================
  
  // Auth
  async login(credentials: { email: string; password: string }) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(credentials),
    });
    return handleResponse(res);
  },

  // Appointments (Patient)
  async bookAppointment(bookingData: any) {
    const res = await fetch(`${API_BASE_URL}/appointments/book`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(bookingData),
    });
    return handleResponse(res);
  },

  async checkAppointmentStatus(phone: string) {
    const res = await fetch(`${API_BASE_URL}/appointments/status?phone=${encodeURIComponent(phone)}`);
    return handleResponse(res);
  },

  async getSlotsAvailability(date: string) {
    const res = await fetch(`${API_BASE_URL}/slots?date=${encodeURIComponent(date)}`);
    return handleResponse(res);
  },

  // Content (Patient)
  async getTreatments() {
    const res = await fetch(`${API_BASE_URL}/treatments`);
    return handleResponse(res);
  },

  async getProblems() {
    const res = await fetch(`${API_BASE_URL}/problems`);
    return handleResponse(res);
  },

  async getProblemBySlug(slug: string) {
    const res = await fetch(`${API_BASE_URL}/problems/${slug}`);
    return handleResponse(res);
  },

  async getBlogs() {
    const res = await fetch(`${API_BASE_URL}/blogs`);
    return handleResponse(res);
  },

  async getBlogBySlug(slug: string) {
    const res = await fetch(`${API_BASE_URL}/blogs/${slug}`);
    return handleResponse(res);
  },

  async getFAQs() {
    const res = await fetch(`${API_BASE_URL}/faqs`);
    return handleResponse(res);
  },

  async getGallery() {
    const res = await fetch(`${API_BASE_URL}/gallery`);
    return handleResponse(res);
  },

  async getTestimonials() {
    const res = await fetch(`${API_BASE_URL}/testimonials`);
    return handleResponse(res);
  },

  async submitTestimonial(testimonialData: { patientName: string; review: string; rating: number; source?: string }) {
    const res = await fetch(`${API_BASE_URL}/testimonials`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(testimonialData),
    });
    return handleResponse(res);
  },

  async getBusinessHours() {
    const res = await fetch(`${API_BASE_URL}/business-hours`);
    return handleResponse(res);
  },

  async getHolidays() {
    const res = await fetch(`${API_BASE_URL}/holidays`);
    return handleResponse(res);
  },

  async getClinicSettings() {
    const res = await fetch(`${API_BASE_URL}/settings`);
    return handleResponse(res);
  },

  // ==========================================
  // ADMIN PROTECTED ENDPOINTS
  // ==========================================

  // Appointments (Admin)
  async getAdminAppointments(params: { search?: string; status?: string; date?: string; page?: number; limit?: number }) {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.status) query.append('status', params.status);
    if (params.date) query.append('date', params.date);
    if (params.page) query.append('page', String(params.page));
    if (params.limit) query.append('limit', String(params.limit));

    const res = await fetch(`${API_BASE_URL}/admin/appointments?${query.toString()}`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async updateAppointmentStatus(id: string, updateData: {
    status: string;
    estimatedArrivalTime?: string | null;
    waitingTime?: string | null;
    adminMessage?: string | null;
    rejectionReason?: string | null;
    suggestedDate?: string | null;
    suggestedTime?: string | null;
  }) {
    const res = await fetch(`${API_BASE_URL}/admin/appointments/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(updateData),
    });
    return handleResponse(res);
  },

  async deleteAppointment(id: string) {
    const res = await fetch(`${API_BASE_URL}/admin/appointments/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  getExportCSVUrl() {
    const token = localStorage.getItem('admin_token');
    return `${API_BASE_URL}/admin/appointments/export?token=${token}`; 
    // note: backend can authenticate token from URL query as well, or we fetch & trigger client download. 
    // Let's implement fetch download in UI to preserve header-based authorization!
  },

  async downloadExportCSV() {
    const res = await fetch(`${API_BASE_URL}/admin/appointments/export`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error('Failed to export CSV');
    return res.blob();
  },

  // Treatments CRUD (Admin)
  async createTreatment(data: any) {
    const res = await fetch(`${API_BASE_URL}/admin/treatments`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateTreatment(id: string, data: any) {
    const res = await fetch(`${API_BASE_URL}/admin/treatments/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteTreatment(id: string) {
    const res = await fetch(`${API_BASE_URL}/admin/treatments/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Dental Problems CRUD (Admin)
  async createProblem(data: any) {
    const res = await fetch(`${API_BASE_URL}/admin/problems`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateProblem(id: string, data: any) {
    const res = await fetch(`${API_BASE_URL}/admin/problems/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteProblem(id: string) {
    const res = await fetch(`${API_BASE_URL}/admin/problems/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Blogs CRUD (Admin)
  async createBlog(data: any) {
    const res = await fetch(`${API_BASE_URL}/admin/blogs`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateBlog(id: string, data: any) {
    const res = await fetch(`${API_BASE_URL}/admin/blogs/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteBlog(id: string) {
    const res = await fetch(`${API_BASE_URL}/admin/blogs/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // FAQs CRUD (Admin)
  async createFAQ(data: any) {
    const res = await fetch(`${API_BASE_URL}/admin/faqs`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateFAQ(id: string, data: any) {
    const res = await fetch(`${API_BASE_URL}/admin/faqs/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteFAQ(id: string) {
    const res = await fetch(`${API_BASE_URL}/admin/faqs/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Gallery (Admin)
  async createGalleryItem(data: { title: string; imageUrl: string; category?: string }) {
    const res = await fetch(`${API_BASE_URL}/admin/gallery`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteGalleryItem(id: string) {
    const res = await fetch(`${API_BASE_URL}/admin/gallery/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Testimonials Approval (Admin)
  async approveTestimonial(id: string, approved: boolean) {
    const res = await fetch(`${API_BASE_URL}/admin/testimonials/${id}/approve`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ approved }),
    });
    return handleResponse(res);
  },

  async deleteTestimonial(id: string) {
    const res = await fetch(`${API_BASE_URL}/admin/testimonials/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Business Hours and Settings (Admin)
  async updateBusinessHours(hours: any[]) {
    const res = await fetch(`${API_BASE_URL}/admin/business-hours`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ hours }),
    });
    return handleResponse(res);
  },

  async createHoliday(data: { date: string; name: string; isRecurring?: boolean }) {
    const res = await fetch(`${API_BASE_URL}/admin/holidays`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteHoliday(id: string) {
    const res = await fetch(`${API_BASE_URL}/admin/holidays/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async updateClinicSetting(key: string, value: string) {
    const res = await fetch(`${API_BASE_URL}/admin/settings`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ key, value }),
    });
    return handleResponse(res);
  },

  // Assistants CRUD (Admin/Public)
  async getAssistants() {
    const res = await fetch(`${API_BASE_URL}/assistants`);
    return handleResponse(res);
  },

  async createAssistant(data: { name: string; work: string }) {
    const res = await fetch(`${API_BASE_URL}/admin/assistants`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateAssistant(id: string, data: { name: string; work: string }) {
    const res = await fetch(`${API_BASE_URL}/admin/assistants/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteAssistant(id: string) {
    const res = await fetch(`${API_BASE_URL}/admin/assistants/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  }
};
