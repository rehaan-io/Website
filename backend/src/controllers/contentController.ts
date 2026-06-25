import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthenticatedRequest } from '../middleware/auth';

const prisma = new PrismaClient();

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

// ==========================================
// 1. TREATMENTS CRUD
// ==========================================
export const getTreatments = async (req: Request, res: Response) => {
  try {
    const treatments = await prisma.treatment.findMany({ orderBy: { order: 'asc' } });
    return res.status(200).json(treatments);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch treatments.' });
  }
};

export const createTreatment = async (req: AuthenticatedRequest, res: Response) => {
  const { name, description, details, durationMins, priceRange, imageUrl, order } = req.body;
  if (!name || !description || !details) {
    return res.status(400).json({ error: 'Name, description, and details are required.' });
  }
  try {
    const treatment = await prisma.treatment.create({
      data: {
        name,
        slug: slugify(name),
        description,
        details,
        durationMins: parseInt(durationMins || '30', 10),
        priceRange: priceRange || null,
        imageUrl: imageUrl || null,
        order: parseInt(order || '0', 10),
      }
    });
    return res.status(201).json(treatment);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to create treatment.' });
  }
};

export const updateTreatment = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const { name, description, details, durationMins, priceRange, imageUrl, order } = req.body;
  try {
    const data: any = { description, details, durationMins: parseInt(durationMins, 10), priceRange, imageUrl, order: parseInt(order, 10) };
    if (name) {
      data.name = name;
      data.slug = slugify(name);
    }
    const treatment = await prisma.treatment.update({
      where: { id },
      data
    });
    return res.status(200).json(treatment);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update treatment.' });
  }
};

export const deleteTreatment = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.treatment.delete({ where: { id } });
    return res.status(200).json({ message: 'Treatment deleted.' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete treatment.' });
  }
};

// ==========================================
// 2. DENTAL PROBLEMS CRUD
// ==========================================
export const getProblems = async (req: Request, res: Response) => {
  try {
    const problems = await prisma.dentalProblem.findMany({ orderBy: { title: 'asc' } });
    const parsed = problems.map(p => ({
      ...p,
      symptoms: JSON.parse(p.symptoms),
      causes: JSON.parse(p.causes),
      faq: JSON.parse(p.faq)
    }));
    return res.status(200).json(parsed);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch dental problems.' });
  }
};

export const getProblemBySlug = async (req: Request, res: Response) => {
  const { slug } = req.params;
  try {
    const problem = await prisma.dentalProblem.findUnique({ where: { slug } });
    if (!problem) return res.status(404).json({ error: 'Dental condition not found.' });
    return res.status(200).json({
      ...problem,
      symptoms: JSON.parse(problem.symptoms),
      causes: JSON.parse(problem.causes),
      faq: JSON.parse(problem.faq)
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch dental condition details.' });
  }
};

export const createProblem = async (req: AuthenticatedRequest, res: Response) => {
  const { title, overview, symptoms, causes, diagnosis, treatment, prevention, recovery, whenToVisit, faq } = req.body;
  if (!title || !overview) {
    return res.status(400).json({ error: 'Title and overview are required.' });
  }
  try {
    const problem = await prisma.dentalProblem.create({
      data: {
        title,
        slug: slugify(title),
        overview,
        symptoms: JSON.stringify(symptoms || []),
        causes: JSON.stringify(causes || []),
        diagnosis: diagnosis || '',
        treatment: treatment || '',
        prevention: prevention || '',
        recovery: recovery || '',
        whenToVisit: whenToVisit || '',
        faq: JSON.stringify(faq || [])
      }
    });
    return res.status(201).json({
      ...problem,
      symptoms: JSON.parse(problem.symptoms),
      causes: JSON.parse(problem.causes),
      faq: JSON.parse(problem.faq)
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to create dental problem.' });
  }
};

export const updateProblem = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const { title, overview, symptoms, causes, diagnosis, treatment, prevention, recovery, whenToVisit, faq } = req.body;
  try {
    const data: any = { overview, diagnosis, treatment, prevention, recovery, whenToVisit };
    if (symptoms) data.symptoms = JSON.stringify(symptoms);
    if (causes) data.causes = JSON.stringify(causes);
    if (faq) data.faq = JSON.stringify(faq);
    if (title) {
      data.title = title;
      data.slug = slugify(title);
    }
    const problem = await prisma.dentalProblem.update({
      where: { id },
      data
    });
    return res.status(200).json({
      ...problem,
      symptoms: JSON.parse(problem.symptoms),
      causes: JSON.parse(problem.causes),
      faq: JSON.parse(problem.faq)
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update dental problem.' });
  }
};

export const deleteProblem = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.dentalProblem.delete({ where: { id } });
    return res.status(200).json({ message: 'Dental problem deleted.' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete dental problem.' });
  }
};

// ==========================================
// 3. BLOGS CRUD
// ==========================================
export const getBlogs = async (req: Request, res: Response) => {
  const { admin = 'false' } = req.query;
  try {
    const where = admin === 'true' ? {} : { published: true };
    const blogs = await prisma.blog.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });
    return res.status(200).json(blogs);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch blogs.' });
  }
};

export const getBlogBySlug = async (req: Request, res: Response) => {
  const { slug } = req.params;
  try {
    const blog = await prisma.blog.findUnique({ where: { slug } });
    if (!blog) return res.status(404).json({ error: 'Blog article not found.' });
    return res.status(200).json(blog);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch blog article.' });
  }
};

export const createBlog = async (req: AuthenticatedRequest, res: Response) => {
  const { title, summary, content, author, imageUrl, seoTitle, seoDescription, published } = req.body;
  if (!title || !content || !summary) {
    return res.status(400).json({ error: 'Title, summary, and content are required.' });
  }
  try {
    const blog = await prisma.blog.create({
      data: {
        title,
        slug: slugify(title),
        summary,
        content,
        author: author || 'Dr. Satish Kumar',
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800',
        seoTitle: seoTitle || title,
        seoDescription: seoDescription || summary,
        published: published !== undefined ? published : true,
      }
    });
    return res.status(201).json(blog);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to create blog post.' });
  }
};

export const updateBlog = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const { title, summary, content, author, imageUrl, seoTitle, seoDescription, published } = req.body;
  try {
    const data: any = { summary, content, author, imageUrl, seoTitle, seoDescription, published };
    if (title) {
      data.title = title;
      data.slug = slugify(title);
    }
    const blog = await prisma.blog.update({
      where: { id },
      data
    });
    return res.status(200).json(blog);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update blog post.' });
  }
};

export const deleteBlog = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.blog.delete({ where: { id } });
    return res.status(200).json({ message: 'Blog deleted.' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete blog post.' });
  }
};

// ==========================================
// 4. FAQS CRUD
// ==========================================
export const getFAQs = async (req: Request, res: Response) => {
  try {
    const faqs = await prisma.fAQ.findMany({ orderBy: { order: 'asc' } });
    return res.status(200).json(faqs);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch FAQs.' });
  }
};

export const createFAQ = async (req: AuthenticatedRequest, res: Response) => {
  const { question, answer, category, order } = req.body;
  if (!question || !answer) {
    return res.status(400).json({ error: 'Question and answer are required.' });
  }
  try {
    const faq = await prisma.fAQ.create({
      data: { question, answer, category: category || 'General', order: parseInt(order || '0', 10) }
    });
    return res.status(201).json(faq);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to create FAQ.' });
  }
};

export const updateFAQ = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const { question, answer, category, order } = req.body;
  try {
    const faq = await prisma.fAQ.update({
      where: { id },
      data: { question, answer, category, order: parseInt(order, 10) }
    });
    return res.status(200).json(faq);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update FAQ.' });
  }
};

export const deleteFAQ = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.fAQ.delete({ where: { id } });
    return res.status(200).json({ message: 'FAQ deleted.' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete FAQ.' });
  }
};

// ==========================================
// 5. GALLERY CRUD
// ==========================================
export const getGallery = async (req: Request, res: Response) => {
  try {
    const items = await prisma.gallery.findMany({ orderBy: { createdAt: 'desc' } });
    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch gallery.' });
  }
};

export const createGallery = async (req: AuthenticatedRequest, res: Response) => {
  const { title, imageUrl, category } = req.body;
  if (!title || !imageUrl) {
    return res.status(400).json({ error: 'Title and image URL are required.' });
  }
  try {
    const item = await prisma.gallery.create({
      data: { title, imageUrl, category: category || 'Clinic' }
    });
    return res.status(201).json(item);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to add image to gallery.' });
  }
};

export const deleteGallery = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.gallery.delete({ where: { id } });
    return res.status(200).json({ message: 'Gallery item deleted.' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete gallery item.' });
  }
};

// ==========================================
// 6. TESTIMONIALS CRUD
// ==========================================
export const getTestimonials = async (req: Request, res: Response) => {
  const { admin = 'false' } = req.query;
  try {
    const where = admin === 'true' ? {} : { approved: true };
    const testimonials = await prisma.testimonial.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });
    return res.status(200).json(testimonials);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch testimonials.' });
  }
};

export const createTestimonial = async (req: Request, res: Response) => {
  const { patientName, review, rating, source } = req.body;
  if (!patientName || !review) {
    return res.status(400).json({ error: 'Patient name and review text are required.' });
  }
  try {
    const testimonial = await prisma.testimonial.create({
      data: {
        patientName,
        review,
        rating: parseInt(rating || '5', 10),
        source: source || 'Website',
        approved: false // requires admin approval if submitted via website form!
      }
    });
    return res.status(201).json({ message: 'Review submitted for moderation.', testimonial });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to submit review.' });
  }
};

export const updateTestimonialApproval = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const { approved } = req.body;
  try {
    const updated = await prisma.testimonial.update({
      where: { id },
      data: { approved: !!approved }
    });
    return res.status(200).json(updated);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update testimonial status.' });
  }
};

export const deleteTestimonial = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.testimonial.delete({ where: { id } });
    return res.status(200).json({ message: 'Testimonial deleted.' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete testimonial.' });
  }
};

// ==========================================
// 7. BUSINESS HOURS AND SETTINGS CRUD
// ==========================================
export const getBusinessHours = async (req: Request, res: Response) => {
  try {
    const hours = await prisma.businessHours.findMany({ orderBy: { dayOfWeek: 'asc' } });
    return res.status(200).json(hours);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch business hours.' });
  }
};

export const updateBusinessHours = async (req: AuthenticatedRequest, res: Response) => {
  const { hours } = req.body; // Array of { id, openingTime, closingTime, isClosed }
  try {
    const updates = hours.map((h: any) =>
      prisma.businessHours.update({
        where: { id: h.id },
        data: {
          openingTime: h.openingTime,
          closingTime: h.closingTime,
          isClosed: !!h.isClosed
        }
      })
    );
    await prisma.$transaction(updates);
    const updatedHours = await prisma.businessHours.findMany({ orderBy: { dayOfWeek: 'asc' } });
    return res.status(200).json(updatedHours);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update business hours.' });
  }
};

export const getHolidays = async (req: Request, res: Response) => {
  try {
    const holidays = await prisma.holiday.findMany({ orderBy: { date: 'asc' } });
    return res.status(200).json(holidays);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch holidays.' });
  }
};

export const createHoliday = async (req: AuthenticatedRequest, res: Response) => {
  const { date, name, isRecurring } = req.body;
  if (!date || !name) {
    return res.status(400).json({ error: 'Date and holiday name are required.' });
  }
  try {
    const holiday = await prisma.holiday.create({
      data: { date, name, isRecurring: !!isRecurring }
    });
    return res.status(201).json(holiday);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to record holiday.' });
  }
};

export const deleteHoliday = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.holiday.delete({ where: { id } });
    return res.status(200).json({ message: 'Holiday deleted.' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to remove holiday.' });
  }
};

export const getClinicSettings = async (req: Request, res: Response) => {
  try {
    const settings = await prisma.clinicSettings.findMany();
    const settingsMap = settings.reduce((acc: any, s) => {
      acc[s.key] = s.value;
      return acc;
    }, {});
    return res.status(200).json(settingsMap);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch settings.' });
  }
};

export const updateClinicSettings = async (req: AuthenticatedRequest, res: Response) => {
  const { key, value } = req.body;
  if (!key || !value) {
    return res.status(400).json({ error: 'Key and value are required.' });
  }
  try {
    const setting = await prisma.clinicSettings.upsert({
      where: { key },
      update: { value },
      create: { key, value }
    });
    return res.status(200).json(setting);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update clinic setting.' });
  }
};

// ==========================================
// 8. ASSISTANTS CRUD
// ==========================================
export const getAssistants = async (req: Request, res: Response) => {
  try {
    const assistants = await prisma.assistant.findMany({ orderBy: { name: 'asc' } });
    return res.status(200).json(assistants);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch assistants.' });
  }
};

export const createAssistant = async (req: AuthenticatedRequest, res: Response) => {
  const { name, work } = req.body;
  if (!name || !work) {
    return res.status(400).json({ error: 'Name and work description are required.' });
  }
  try {
    const assistant = await prisma.assistant.create({
      data: { name, work }
    });
    return res.status(201).json(assistant);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to add assistant.' });
  }
};

export const updateAssistant = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const { name, work } = req.body;
  try {
    const assistant = await prisma.assistant.update({
      where: { id },
      data: { name, work }
    });
    return res.status(200).json(assistant);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update assistant details.' });
  }
};

export const deleteAssistant = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.assistant.delete({ where: { id } });
    return res.status(200).json({ message: 'Assistant removed successfully.' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to remove assistant.' });
  }
};
