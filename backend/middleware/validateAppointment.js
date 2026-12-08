const mongoose = require('mongoose');
const { ALLOWED_SLOTS } = require('../models/Appointment');

const ALLOWED_VISIT_TYPES = ['in-person', 'video'];

function parseUtcMidnight(dateInput) {
  if (!dateInput) return null;
  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Date(Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate()));
}

function validateAppointment(req, res, next) {
  const { doctorId, date, timeSlot, visitType } = req.body;

  if (!doctorId || !mongoose.isValidObjectId(doctorId)) {
    return res.status(400).json({ success: false, message: 'Valid doctorId is required' });
  }

  const appointmentDate = parseUtcMidnight(date);
  if (!appointmentDate) {
    return res.status(400).json({ success: false, message: 'Valid appointment date is required' });
  }

  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  if (appointmentDate < todayUtc) {
    return res.status(400).json({ success: false, message: 'Appointment date cannot be in the past' });
  }

  if (!timeSlot || !ALLOWED_SLOTS.includes(timeSlot)) {
    return res.status(400).json({
      success: false,
      message: `timeSlot must be one of: ${ALLOWED_SLOTS.join(', ')}`,
    });
  }

  const resolvedVisitType = visitType || 'in-person';
  if (!ALLOWED_VISIT_TYPES.includes(resolvedVisitType)) {
    return res.status(400).json({
      success: false,
      message: 'visitType must be either in-person or video',
    });
  }

  req.normalizedDate = appointmentDate;
  return next();
}

module.exports = validateAppointment;
