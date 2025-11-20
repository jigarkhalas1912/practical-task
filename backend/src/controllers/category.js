import Category from "./../models/Category.js";

class CategoryController {
  static async getAll(req, res, next) {
    try {
      const categories = await Category.find().sort({ name: 1 });

      return res.status(200).json({
        success: true,
        data: categories,
      });
    } catch (err) {
      next(err);
    }
  }
}

export default CategoryController;