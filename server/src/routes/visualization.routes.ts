import { Router } from 'express';
import { body } from 'express-validator';
import * as vizController from '../controllers/visualization.controller';
import { authenticate, optionalAuth } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.post(
  '/',
  optionalAuth,
  [body('algorithm').notEmpty(), body('input').exists(), validate],
  asyncHandler(vizController.create)
);

router.post(
  '/compare',
  optionalAuth,
  [body('algorithmA').notEmpty(), body('algorithmB').notEmpty(), body('input').exists(), validate],
  asyncHandler(vizController.compare)
);

router.get('/', authenticate, asyncHandler(vizController.list));
router.get('/:id', authenticate, asyncHandler(vizController.getById));
router.delete('/:id', authenticate, asyncHandler(vizController.remove));

export default router;
