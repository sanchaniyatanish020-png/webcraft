import Inquiry from '../models/Inquiry.js';
import { getDbStatus } from '../config/db.js';
import { sendInquiryNotification } from '../config/mailer.js';

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

const validatePayload = (body) => {
  const errors = {};
  const fullName = String(body.fullName || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const phone = String(body.phone || '').trim();
  const serviceRequired = String(body.serviceRequired || '').trim();
  const projectBudget = String(body.projectBudget || '').trim();
  const projectDescription = String(body.projectDescription || '').trim();

  if (fullName.length < 2) errors.fullName = 'Full name must be at least 2 characters.';
  if (!EMAIL_REGEX.test(email)) errors.email = 'Please provide a valid email address.';
  if (phone.length < 7) errors.phone = 'Please provide a valid phone number.';
  if (!serviceRequired) errors.serviceRequired = 'Please select a service.';
  if (!projectBudget) errors.projectBudget = 'Please select an estimated budget.';
  if (projectDescription.length < 10) {
    errors.projectDescription = 'Please describe your project (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      fullName,
      email,
      phone,
      serviceRequired,
      projectBudget,
      projectDescription,
    },
  };
};

export const submitInquiry = async (req, res, next) => {
  try {
    const { isValid, errors, data } = validatePayload(req.body);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Please check the form fields and try again.',
        errors,
      });
    }

    let savedRecord = null;
    if (getDbStatus()) {
      savedRecord = await Inquiry.create(data);
    }

    let emailStatus = { sent: false, mode: 'skipped' };
    try {
      emailStatus = await sendInquiryNotification(data);
    } catch (mailError) {
      console.error('[Mailer] Failed to send email notification:', mailError.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your project inquiry has been received. We will get back to you shortly.',
      data: {
        id: savedRecord?._id || null,
        persisted: Boolean(savedRecord),
        emailNotification: emailStatus.mode,
      },
    });
  } catch (error) {
    next(error);
  }
};
