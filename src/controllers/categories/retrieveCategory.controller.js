import retrieveCategoryService from '../../services/categories/retrieveCategory.service';

const retrieveCategoryController = async (request, response) => {
  const { id } = request.params;

  try {
    const category = await retrieveCategoryService(id);

    return response.status(200).json(category);
  } catch (error) {
    return response.status(400).json({ message: error.message });
  }
};

export default retrieveCategoryController;
