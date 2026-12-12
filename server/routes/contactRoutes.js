import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { submitInquiry } from '../controllers/contactController.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many inquiries submitted from this IP. Please try again in 15 minutes.',
  },
});

router.post('/', contactLimiter, submitInquiry);

export default router;
