import express from 'express';
import { generateContentHandler, generateSocialHandler } from '../controllers/contentController.js';

const router = express.Router();

router.post('/generate-content', generateContentHandler);
router.post('/generate-social', generateSocialHandler);

export default router;
