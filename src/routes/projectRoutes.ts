import express from 'express';
import {
  getProjects,
  createProject,
  updateProject,
  reorderProjects,
  deleteProject,
} from '../controllers/projectController';
import { protect } from '../middleware/authMiddleware';
import { upload } from '../config/cloudinary';

const router = express.Router();

router.route('/')
  .get(getProjects)
  .post(protect, upload.single('image'), createProject);

// Must stay above '/:id', which would otherwise match "order" as an id.
router.put('/order', protect, reorderProjects);

router.route('/:id')
  .put(protect, upload.single('image'), updateProject)
  .delete(protect, deleteProject);

export default router;
