import { Router } from 'express';
import * as adminController from '../controllers/admin.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/rbac.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/users', asyncHandler(adminController.users));
router.patch('/users/:id', asyncHandler(adminController.updateUser));
router.get('/posts', asyncHandler(adminController.posts));
router.patch('/posts/:id', asyncHandler(adminController.moderatePost));
router.get('/analytics', asyncHandler(adminController.analytics));

export default router;
