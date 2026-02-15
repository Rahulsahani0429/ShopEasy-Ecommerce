import Product from "../models/Product.model.js";
import { ok, created } from "../utils/response.js";

export const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return ok(res, { products }, "Products list");
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }
    return ok(res, { product }, "Product details");
  } catch (err) {
    next(err);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const { title, price, image, stock, description } = req.body;
    if (!title || price === undefined) {
      res.status(400);
      throw new Error("title and price are required");
    }

    const product = await Product.create({
      title,
      price,
      image,
      stock,
      description,
    });
    return created(res, { product }, "Product created");
  } catch (err) {
    next(err);
  }
};
