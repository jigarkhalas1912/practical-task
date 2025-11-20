import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const fetchCategories = () => API.get("/categories");

export const createProduct = (data) => API.post("/products", data);

export const fetchProducts = (params) =>
  API.get("/products", { params });

export const deleteProduct = (id) =>
  API.delete(`/products/${id}`);
