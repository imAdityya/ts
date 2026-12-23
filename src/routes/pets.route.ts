import express from 'express';
import type {Router} from 'express';
import { getPet, getPetById } from '../controllers/pets.controller.js';
import { validateNumbericId, pleaseAuth } from '../middleware/pets.middleware.js';

export const petRoute: Router = express()



petRoute.get('/', getPet)

petRoute.get('/:id', validateNumbericId, pleaseAuth, getPetById)