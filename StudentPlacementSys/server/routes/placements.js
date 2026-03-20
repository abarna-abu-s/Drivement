import express from 'express';
import { getPlacements, createPlacement, deletePlacement } from '../controllers/placementController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getPlacements)
  .post(createPlacement);

router.route('/:id')
  .delete(deletePlacement);

export default router;
