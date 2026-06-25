import { Router } from 'express';
import * as progressController from '../controllers/progress.controller';
import { authenticate } from '../middleware/auth.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/', authenticate, asyncHandler(progressController.get));
router.put('/', authenticate, asyncHandler(progressController.update));
router.get('/trends', authenticate, asyncHandler(progressController.trends));

export default router;
