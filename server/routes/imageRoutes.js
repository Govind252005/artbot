import express from 'express';
import { generateImage } from '../controllers/imageController.js';
import userAuth from '../middlewares/auth.js';

const imageRouter = express.Router();

// Basic route without additional middleware for now
imageRouter.post('/generate-image', userAuth, generateImage);

export default imageRouter;