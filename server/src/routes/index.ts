import { Router } from 'express';
import authRoutes from './auth.routes';
import algorithmRoutes from './algorithm.routes';
import visualizationRoutes from './visualization.routes';
import progressRoutes from './progress.routes';
import communityRoutes from './community.routes';
import playgroundRoutes from './playground.routes';
import adminRoutes from './admin.routes';
import noteRoutes from './note.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/algorithms', algorithmRoutes);
router.use('/visualizations', visualizationRoutes);
router.use('/progress', progressRoutes);
router.use('/notes', noteRoutes);
router.use('/posts', communityRoutes);
router.use('/playground', playgroundRoutes);
router.use('/admin', adminRoutes);

router.get('/health', (_req, res) => {
  res.json({ success: true, data: { status: 'ok', service: 'AlgoVision API' } });
});

export default router;
