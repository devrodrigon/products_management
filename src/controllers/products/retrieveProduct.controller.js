import retrieveProductService from '../../services/products/retrieveProduct.service';

const retrieveProductController = async (request, response) => {
  const { id } = request.params;

  try {
    const product = await retrieveProductService(id);

    return response.status(200).json(product);
  } catch (error) {
    return response.status(400).json({ message: error.message });
  }
};

export default retrieveProductController;
