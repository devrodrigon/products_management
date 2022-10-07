import listProductByCategoryIdService from '../../services/products/listProductByCategoryId.service';

const listProductByCategoryIdController = async (request, response) => {
  const { id } = request.params;

  try {
    const products = await listProductByCategoryIdService(id);

    return response.status(200).json(products);
  } catch (error) {
    return response.status(400).json({ message: error.message });
  }
};

export default listProductByCategoryIdController;
