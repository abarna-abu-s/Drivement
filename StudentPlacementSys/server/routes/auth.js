import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';
import { authLimiter } from '../middleware/globalSecurity.js';
import { logAction } from '../middleware/auditMiddleware.js';

const router = express.Router();

router.post('/register', logAction('User Registration Attempt'), registerUser);
router.post('/login', authLimiter, logAction('User Login Attempt'), loginUser);

export default router;
