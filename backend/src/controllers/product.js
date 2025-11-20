import Product from "../models/Product.js";

class ProductController {
  static addProduct = async (req, res) => {
    try {
      const { name, description, quantity, categories } = req.body;

      const existing = await Product.findOne({ name: name.trim() });
      if (existing) {
        return res.status(409).json({
          message: "Product name already exists",
        });
      }

      // Create product
      const product = await Product.create({
        name,
        description,
        quantity,
        categories,
      });

      return res.status(201).json({
        message: "Product created successfully",
        product,
      });
    } catch (err) {
      return res.status(500).json({
        message: "Server error",
      });
    }
  };

  static getProducts = async (req, res) => {
    try {
      let { page = 1, limit = 10, search = "", categories = "" } = req.query;

      page = Number(page);
      limit = Number(limit);

      const filter = {};

      // SEARCH BY NAME
      if (search) {
        filter.name = { $regex: search, $options: "i" };
      }

      if (categories) {
        const catArray = categories.split(",");
        filter.categories = { $in: catArray };
      }

      const total = await Product.countDocuments(filter);

      const products = await Product.find(filter)
        .populate("categories", "name")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

      return res.json({
        data: products,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
        },
      });
    } catch (err) {
      console.error(err);
      return res.status(500).json({
        message: "Server error",
      });
    }
  };

  static deleteProduct = async (req, res) => {
    try {
      const { id } = req.params;

      const deleted = await Product.findByIdAndDelete(id);

      if (!deleted) {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      return res.json({
        message: "Product deleted successfully",
      });
    } catch (err) {
      console.error(err);
      return res.status(500).json({
        message: "Server error",
      });
    }
  };
}

export default ProductController;
