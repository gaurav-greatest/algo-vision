import { Router } from 'express';
import * as algorithmController from '../controllers/algorithm.controller';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/', asyncHandler(algorithmController.list));
router.get('/:slug', asyncHandler(algorithmController.getBySlug));

export default router;
