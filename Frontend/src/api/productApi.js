import { api } from "./api";

export const getProducts = api.get("/products");
export const getProductById = api.get(`products/${id}`);
