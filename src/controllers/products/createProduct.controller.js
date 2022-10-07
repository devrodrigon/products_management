import createProductService from '../../services/products/createProduct.service';

const createProductController = async (request, response) => {
  const { name, price, category_id } = request.body;

  try {
    const newProduct = await createProductService(name, price, category_id);

    return response
      .status(201)
      .json({ message: 'Product created', product: newProduct });
  } catch (error) {
    return response.status(400).json({ message: error.message });
  }
};

export default createProductController;
