import { Joi } from 'express-validation';

export const createProductValidation = {
  body: Joi.object({
    name: Joi.string().trim().required().messages({
      'string.empty': 'Product name is required',
    }),

    description: Joi.string().allow('').optional(),

    quantity: Joi.number().integer().min(0).required().messages({
      'number.base': 'Quantity must be a number',
      'number.min': 'Quantity cannot be negative',
      'any.required': 'Quantity is required',
    }),

    categories: Joi.array()
      .items(Joi.string().regex(/^[0-9a-fA-F]{24}$/))
      .min(1)
      .required()
      .messages({
        'array.min': 'At least one category is required',
        'string.pattern.base': 'Invalid category ID format',
      }),
  }),
};

export const listProductsValidation = {
  query: Joi.object({
    page: Joi.number().min(1).default(1),
    limit: Joi.number().min(1).max(100).default(10),

    search: Joi.string().allow('').optional(),
  }),
};

export const deleteProductValidation = {
  params: Joi.object({
    id: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
  }),
};
