import { Router } from 'express';
import { body } from 'express-validator';
import * as communityController from '../controllers/community.controller';
import { authenticate, optionalAuth } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/', optionalAuth, asyncHandler(communityController.list));
router.get('/:id', optionalAuth, asyncHandler(communityController.getById));

router.post(
  '/',
  authenticate,
  [body('title').trim().isLength({ min: 3 }), body('algorithm').notEmpty(), validate],
  asyncHandler(communityController.create)
);

router.post('/:id/like', authenticate, asyncHandler(communityController.like));
router.post('/:id/comment', authenticate, [body('text').trim().isLength({ min: 1, max: 500 }), validate], asyncHandler(communityController.comment));
router.post('/:id/report', authenticate, asyncHandler(communityController.report));

export default router;
