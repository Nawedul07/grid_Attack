import express from 'express';
import { getScores, submitScore } from '../controllers/scoreController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getScores);
router.post('/', protect, submitScore);

export default router;
