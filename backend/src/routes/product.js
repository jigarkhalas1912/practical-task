import { validate } from 'express-validation';
import {
  createProductValidation,
  listProductsValidation,
  deleteProductValidation,
} from '../validations/product.js';
import express from "express";
import ProductController from '../controllers/product.js';

const router = express.Router();

router.post(
  '/',
  validate(createProductValidation),
  ProductController.addProduct
);

router.get(
  '/',
  validate(listProductsValidation),
  ProductController.getProducts
);

router.delete(
  '/:id',
  validate(deleteProductValidation),
  ProductController.deleteProduct
);

export default router;
