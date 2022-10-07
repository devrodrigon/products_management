import database from '../../database';

const deleteCategoryService = async (id) => {
  try {
    await database.query('DELETE FROM categories WHERE id = $1', [id]);

    return;
  } catch (error) {
    throw new Error(error);
  }
};

export default deleteCategoryService;
