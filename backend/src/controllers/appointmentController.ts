import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthenticatedRequest } from '../middleware/auth';

const prisma = new PrismaClient();

// Helper: check if day of week is closed
const getDayName = (dateStr: string): string => {
  const date = new Date(dateStr);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[date.getDay()];
};

// 1. Book Appointment
export const bookAppointment = async (req: Request, res: Response) => {
  const {
    patientName,
    age,
    gender,
    phone,
    email,
    problemDescription,
    treatmentId,
    preferredDate,
    preferredTimeSlot
  } = req.body;

  try {
    // A. Check general clinic status manual overrides
    const clinicStatusSetting = await prisma.clinicSettings.findUnique({
      where: { key: 'clinic_status' }
    });

    if (clinicStatusSetting && clinicStatusSetting.value !== 'OPEN') {
      return res.status(400).json({
        error: `Booking is currently closed due to clinic status: ${clinicStatusSetting.value.replace('_', ' ')}.`
      });
    }

    // B. Check if preferred date falls on a holiday
    const isHoliday = await prisma.holiday.findUnique({
      where: { date: preferredDate }
    });

    if (isHoliday) {
      return res.status(400).json({ error: `The clinic is closed on ${preferredDate} for ${isHoliday.name}.` });
    }

    // C. Check business hours closing and weekly off
    const dayOfWeek = new Date(preferredDate).getDay();
    const bizHours = await prisma.businessHours.findUnique({
      where: { dayOfWeek }
    });

    if (bizHours && bizHours.isClosed) {
      return res.status(400).json({ error: `The clinic is closed on ${bizHours.dayName}s.` });
    }

    // D. Prevent duplicate bookings for same phone on same day
    const existingBooking = await prisma.appointment.findFirst({
      where: {
        phone,
        preferredDate,
        status: {
          notIn: ['REJECTED', 'CANCELLED']
        }
      }
    });

    if (existingBooking) {
      return res.status(400).json({
        error: `An active appointment already exists under phone number ${phone} for ${preferredDate}.`
      });
    }

    // E. Transactional count: check slot capacity (Max 15)
    // Run count & write inside a transaction or query block
    const activeCount = await prisma.appointment.count({
      where: {
        preferredDate,
        preferredTimeSlot,
        status: {
          notIn: ['REJECTED', 'CANCELLED']
        }
      }
    });

    if (activeCount >= 15) {
      return res.status(400).json({
        error: `The slot ${preferredTimeSlot} on ${preferredDate} is fully booked. Please select another slot.`
      });
    }

    // F. Create the appointment
    const appointment = await prisma.appointment.create({
      data: {
        patientName,
        age: parseInt(age, 10),
        gender,
        phone,
        email,
        problemDescription,
        treatmentId: treatmentId || null,
        preferredDate,
        preferredTimeSlot,
        status: 'PENDING'
      },
      include: {
        treatment: true
      }
    });

    return res.status(201).json({
      message: 'Appointment request submitted successfully.',
      appointment
    });

  } catch (error: any) {
    console.error('Booking error:', error);
    return res.status(500).json({ error: 'Internal server error during booking registration.' });
  }
};

// 2. Track Appointment Status (For Patients, using phone number)
export const getPatientAppointments = async (req: Request, res: Response) => {
  const { phone } = req.query;

  if (!phone || typeof phone !== 'string') {
    return res.status(400).json({ error: 'Phone number is required to look up appointments.' });
  }

  try {
    const appointments = await prisma.appointment.findMany({
      where: { phone },
      include: { treatment: true },
      orderBy: { preferredDate: 'desc' }
    });

    return res.status(200).json({ appointments });
  } catch (error: any) {
    console.error('Status fetch error:', error);
    return res.status(500).json({ error: 'Internal server error during appointment tracking.' });
  }
};

// 3. Admin: List Appointments (Search, Filter, Pagination)
export const getAdminAppointments = async (req: AuthenticatedRequest, res: Response) => {
  const { search, status, date, limit = '50', page = '1' } = req.query;

  const take = parseInt(limit as string, 10);
  const skip = (parseInt(page as string, 10) - 1) * take;

  try {
    const whereClause: any = {};

    // Search by patient name, phone, or email
    if (search && typeof search === 'string') {
      whereClause.OR = [
        { patientName: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search } },
        { email: { contains: search, mode: 'insensitive' } }
      ];
    }

    // Filter by status
    if (status && typeof status === 'string' && status !== 'ALL') {
      whereClause.status = status;
    }

    // Filter by date
    if (date && typeof date === 'string') {
      whereClause.preferredDate = date;
    }

    const [appointments, total] = await prisma.$transaction([
      prisma.appointment.findMany({
        where: whereClause,
        include: { treatment: true },
        orderBy: [
          { preferredDate: 'asc' },
          { preferredTimeSlot: 'asc' }
        ],
        take,
        skip
      }),
      prisma.appointment.count({ where: whereClause })
    ]);

    return res.status(200).json({
      appointments,
      pagination: {
        total,
        page: parseInt(page as string, 10),
        limit: take,
        totalPages: Math.ceil(total / take)
      }
    });

  } catch (error: any) {
    console.error('Admin appointments fetch error:', error);
    return res.status(500).json({ error: 'Internal server error fetching appointments.' });
  }
};

// 4. Admin: Get Slots Availability for booking form
export const getSlotsAvailability = async (req: Request, res: Response) => {
  const { date } = req.query;
  if (!date || typeof date !== 'string') {
    return res.status(400).json({ error: 'Date query parameter is required.' });
  }

  const VALID_TIME_SLOTS = [
    '08:30-09:30', '09:30-10:30', '10:30-11:30', '11:30-12:30',
    '02:00-03:00', '03:00-04:00', '04:00-05:00', '05:00-06:00'
  ];

  try {
    // A. Check if Holiday
    const holiday = await prisma.holiday.findUnique({ where: { date } });
    const dayOfWeek = new Date(date).getDay();
    const bizHours = await prisma.businessHours.findUnique({ where: { dayOfWeek } });

    if (holiday || (bizHours && bizHours.isClosed)) {
      return res.status(200).json({
        closed: true,
        reason: holiday ? `Holiday: ${holiday.name}` : 'Weekly Off / Closed',
        slots: VALID_TIME_SLOTS.map(slot => ({ slot, booked: 15, isFull: true }))
      });
    }

    // B. Get booking counts for each slot
    const bookings = await prisma.appointment.groupBy({
      by: ['preferredTimeSlot'],
      where: {
        preferredDate: date,
        status: {
          notIn: ['REJECTED', 'CANCELLED']
        }
      },
      _count: {
        id: true
      }
    });

    const countsMap = new Map<string, number>();
    bookings.forEach(b => {
      countsMap.set(b.preferredTimeSlot, b._count.id);
    });

    const slots = VALID_TIME_SLOTS.map(slot => {
      const count = countsMap.get(slot) || 0;
      return {
        slot,
        booked: count,
        isFull: count >= 15
      };
    });

    return res.status(200).json({ closed: false, slots });

  } catch (error: any) {
    console.error('Slots check error:', error);
    return res.status(500).json({ error: 'Internal server error fetching slot availability.' });
  }
};

// 5. Admin: Update Status (Accept / Reject / Complete / Cancel)
export const updateAppointmentStatus = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const {
    status,
    estimatedArrivalTime,
    waitingTime,
    adminMessage,
    rejectionReason,
    suggestedDate,
    suggestedTime
  } = req.body;

  try {
    const appointment = await prisma.appointment.findUnique({ where: { id } });
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found.' });
    }

    const updatedData: any = { status };

    if (status === 'ACCEPTED') {
      updatedData.estimatedArrivalTime = estimatedArrivalTime || null;
      updatedData.waitingTime = waitingTime || null;
      updatedData.adminMessage = adminMessage || null;
      // Clear rejection details
      updatedData.rejectionReason = null;
      updatedData.suggestedDate = null;
      updatedData.suggestedTime = null;
    } else if (status === 'REJECTED') {
      updatedData.rejectionReason = rejectionReason;
      updatedData.suggestedDate = suggestedDate || null;
      updatedData.suggestedTime = suggestedTime || null;
      // Clear acceptance details
      updatedData.estimatedArrivalTime = null;
      updatedData.waitingTime = null;
      updatedData.adminMessage = null;
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: updatedData,
      include: { treatment: true }
    });

    return res.status(200).json({
      message: `Appointment status updated to ${status}.`,
      appointment: updated
    });

  } catch (error: any) {
    console.error('Update appointment status error:', error);
    return res.status(500).json({ error: 'Internal server error updating appointment status.' });
  }
};

// 6. Admin: Delete Appointment
export const deleteAppointment = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;

  try {
    const appointment = await prisma.appointment.findUnique({ where: { id } });
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found.' });
    }

    await prisma.appointment.delete({ where: { id } });
    return res.status(200).json({ message: 'Appointment deleted successfully.' });

  } catch (error: any) {
    console.error('Delete appointment error:', error);
    return res.status(500).json({ error: 'Internal server error deleting appointment.' });
  }
};

// 7. Admin: Export CSV
export const exportAppointmentsCSV = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const appointments = await prisma.appointment.findMany({
      include: { treatment: true },
      orderBy: { preferredDate: 'desc' }
    });

    // Generate CSV Header
    const csvHeaders = [
      'ID', 'Patient Name', 'Age', 'Gender', 'Phone', 'Email',
      'Preferred Date', 'Time Slot', 'Treatment Requested', 'Status',
      'Estimated Arrival Time', 'Waiting Time', 'Admin Message',
      'Rejection Reason', 'Suggested Date', 'Suggested Time Slot', 'Booked At'
    ].join(',');

    // Map rows
    const csvRows = appointments.map(app => {
      const treatmentName = app.treatment ? app.treatment.name : 'Pediatric Dental Care';
      return [
        `"${app.id}"`,
        `"${app.patientName.replace(/"/g, '""')}"`,
        app.age,
        `"${app.gender}"`,
        `"${app.phone}"`,
        `"${app.email}"`,
        `"${app.preferredDate}"`,
        `"${app.preferredTimeSlot}"`,
        `"${treatmentName.replace(/"/g, '""')}"`,
        `"${app.status}"`,
        `"${(app.estimatedArrivalTime || '').replace(/"/g, '""')}"`,
        `"${(app.waitingTime || '').replace(/"/g, '""')}"`,
        `"${(app.adminMessage || '').replace(/"/g, '""')}"`,
        `"${(app.rejectionReason || '').replace(/"/g, '""')}"`,
        `"${app.suggestedDate || ''}"`,
        `"${app.suggestedTime || ''}"`,
        `"${app.createdAt.toISOString()}"`
      ].join(',');
    });

    const csvContent = [csvHeaders, ...csvRows].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="sri_vasavi_appointments.csv"');
    return res.status(200).send(csvContent);

  } catch (error: any) {
    console.error('CSV export error:', error);
    return res.status(500).json({ error: 'Internal server error exporting CSV data.' });
  }
};
