import { Router } from 'express';
import * as noteController from '../controllers/note.controller';
import { authenticate } from '../middleware/auth.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/:slug', authenticate, asyncHandler(noteController.getNote));
router.put('/:slug', authenticate, asyncHandler(noteController.saveNote));

export default router;
