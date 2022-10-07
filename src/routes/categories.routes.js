import { Router } from 'express';

import listCategoriesController from '../controllers/categories/listCategories.controller';
import createCategoryController from '../controllers/categories/createCategory.controller';
import retrieveCategoryController from '../controllers/categories/retrieveCategory.controller';
import updateCategoryController from '../controllers/categories/updateCategory.controller';
import deleteCategoryController from '../controllers/categories/deleteCategory.controller';

const router = Router();

router.get('', listCategoriesController);
router.post('', createCategoryController);
router.get('/:id', retrieveCategoryController);
router.patch('/:id', updateCategoryController);
router.delete('/:id', deleteCategoryController);

export default router;
