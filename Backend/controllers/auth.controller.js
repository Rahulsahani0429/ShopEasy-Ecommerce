import bcrypt from "bcryptjs";
import User from "../models/User.model.js";
import { generateToken } from "../utils/generateToken.js";
import { ok, created } from "../utils/response.js";

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    console.log("==== REGISTER DEBUG ====");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("========================");

    if (!name || !email || !password) {
      res.status(400);
      throw new Error("All fields are required");
    }

    const exists = await User.findOne({ email });
    if (exists) {
      res.status(400);
      throw new Error("Email already registered");
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });

    const token = generateToken({ id: user._id });

    return created(
      res,
      { token, user: { id: user._id, name: user.name, email: user.email } },
      "Registered successfully",
    );
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    console.log("==== Login DEBUG ====");

    console.log("Email:", email);
    console.log("Password:", password);
    console.log("========================");

    if (!email || !password) {
      res.status(400);
      throw new Error("Email and password are required");
    }

    const user = await User.findOne({ email });
    if (!user) {
      res.status(401);
      throw new Error("Invalid credentials");
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      res.status(401);
      throw new Error("Invalid credentials");
    }

    const token = generateToken({ id: user._id });

    return ok(
      res,
      { token, user: { id: user._id, name: user.name, email: user.email } },
      "Login successful",
    );
  } catch (err) {
    next(err);
  }
};

export const me = async (req, res) =>
  ok(res, { user: req.user }, "Profile fetched");
