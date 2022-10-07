import { Router } from 'express';

import createProductController from '../controllers/products/createProduct.controller';
import deleteProductController from '../controllers/products/deleteProduct.controller';
import listProductsController from '../controllers/products/listProduct.controller';
import listProductByCategoryIdController from '../controllers/products/listProductByCategoryId.controller';
import retrieveProductController from '../controllers/products/retrieveProduct.controller';
import updateProductController from '../controllers/products/updateProduct.controller';

const router = Router();

router.post('', createProductController);
router.get('', listProductsController);
router.get('/:id', retrieveProductController);
router.patch('/:id', updateProductController);
router.delete('/:id', deleteProductController);
router.get('/category/:id', listProductByCategoryIdController);

export default router;
