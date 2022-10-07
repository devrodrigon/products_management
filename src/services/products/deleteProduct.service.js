import database from '../../database';

const deleteProductService = async (id) => {
  try {
    await database.query('DELETE FROM products WHERE id = $1', [id]);

    return;
  } catch (error) {
    throw new Error(error);
  }
};

export default deleteProductService;
