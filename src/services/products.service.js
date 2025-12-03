import * as ProductModel from '../models/product.model.js';

export const listProducts = async () => {
  return await ProductModel.getAllProducts();
};

export const getProduct = async (id) => {
  return await ProductModel.getProductById(id);
};

export const addProduct = async (productData) => {
  if (!productData.name || !productData.price) {
    const err = new Error('name y price son obligatorios');
    err.status = 400;
    throw err;
  }
  return await ProductModel.createProduct(productData);
};

export const removeProduct = async (id) => {
  const success = await ProductModel.deleteProduct(id);
  if (!success) {
    const err = new Error('Producto no encontrado');
    err.status = 404;
    throw err;
  }
  return true;
};

export const editProduct = async (id, changes) => {
  const updated = await ProductModel.updateProduct(id, changes);
  if (!updated) {
    const err = new Error('Producto no encontrado');
    err.status = 404;
    throw err;
  }
  return updated;
};
