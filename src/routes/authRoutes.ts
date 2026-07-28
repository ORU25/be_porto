import express from 'express';
import { authUser, seedUser } from '../controllers/authController';

const router = express.Router();

router.post('/login', authUser);
router.post('/seed', seedUser);

export default router;
