import Order from "../models/Order.model.js";
import Product from "../models/Product.model.js";
import { created, ok } from "../utils/response.js";

export const createOrder = async (req, res, next) => {
  try {
    const { items } = req.body;
    console.log(items);

    if (!items || !Array.isArray(items) || items.length === 0) {
      res.status(400);
      throw new Error("Order items required");
    }

    let totalAmount = 0;
    const finalItems = [];

    for (const it of items) {
      const product = await Product.findById(it.product);
      if (!product) {
        res.status(404);
        throw new Error("One product not found");
      }

      const qty = Number(it.qty || 1);
      totalAmount += product.price * qty;

      finalItems.push({
        product: product._id,
        title: product.title,
        price: product.price,
        qty,
      });
    }

    const order = await Order.create({
      user: req.user._id,
      items: finalItems,
      totalAmount,
    });

    return created(res, { order }, "Order created");
  } catch (err) {
    next(err);
  }
};

export const myOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    return ok(res, { orders }, "My orders");
  } catch (err) {
    next(err);
  }
};
