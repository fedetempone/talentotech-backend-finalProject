import { Router } from 'express';
import * as ProductsCtrl from '../controllers/products.controller.js';
import { authenticateJWT } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', ProductsCtrl.getAll);
router.get('/:id', ProductsCtrl.getById);

router.post('/create', authenticateJWT, ProductsCtrl.create);
router.delete('/:id', authenticateJWT, ProductsCtrl.remove);
router.put('/:id', authenticateJWT, ProductsCtrl.update);

export default router;
