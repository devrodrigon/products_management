import database from '../../database';

const updateProductService = async (id, name) => {
  try {
    const res = await database.query(
      'UPDATE products SET name = $1 WHERE id = $2 RETURNING *',
      [name, id]
    );

    return res.rows[0];
  } catch (error) {
    throw new Error(error);
  }
};

export default updateProductService;
