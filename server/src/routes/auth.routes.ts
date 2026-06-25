import { Router } from 'express';
import { body } from 'express-validator';
import * as authController from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { authLimiter } from '../middleware/rateLimit.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

const passwordRules = body('password')
  .isLength({ min: 8 })
  .matches(/[A-Z]/)
  .withMessage('Password must contain uppercase')
  .matches(/[a-z]/)
  .withMessage('Password must contain lowercase')
  .matches(/[0-9]/)
  .withMessage('Password must contain a number');

router.post(
  '/register',
  authLimiter,
  [body('name').trim().isLength({ min: 2 }), body('email').isEmail().normalizeEmail(), passwordRules, validate],
  asyncHandler(authController.register)
);

router.post(
  '/login',
  authLimiter,
  [body('email').isEmail().normalizeEmail(), body('password').notEmpty(), validate],
  asyncHandler(authController.login)
);

router.post('/logout', authenticate, asyncHandler(authController.logout));
router.post('/refresh-token', asyncHandler(authController.refreshToken));
router.get('/me', authenticate, asyncHandler(authController.me));

router.patch(
  '/profile',
  authenticate,
  [body('name').optional().trim().isLength({ min: 2 }), body('avatar').optional().isURL(), validate],
  asyncHandler(authController.updateProfile)
);

router.patch(
  '/password',
  authenticate,
  [body('currentPassword').notEmpty(), passwordRules, validate],
  asyncHandler(authController.changePassword)
);

router.post('/forgot-password', authLimiter, [body('email').isEmail(), validate], asyncHandler(authController.forgotPassword));
router.post('/reset-password', [body('token').notEmpty(), passwordRules, validate], asyncHandler(authController.resetPassword));

export default router;
