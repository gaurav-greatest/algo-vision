import { Router } from 'express';
import { body } from 'express-validator';
import * as playgroundController from '../controllers/playground.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.post(
  '/run',
  authenticate,
  [body('code').notEmpty(), body('input').exists(), validate],
  asyncHandler(playgroundController.run)
);

export default router;
