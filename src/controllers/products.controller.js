import * as ProductsService from '../services/products.service.js';

export const getAll = async (req, res, next) => {
  try {
    const products = await ProductsService.listProducts();
    res.json(products);
  } catch (err) { next(err); }
};

export const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await ProductsService.getProduct(id);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(product);
  } catch (err) { next(err); }
};

export const create = async (req, res, next) => {
  try {
    const data = req.body;
    const product = await ProductsService.addProduct(data);
    res.status(201).json(product);
  } catch (err) { next(err); }
};

export const remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    await ProductsService.removeProduct(id);
    res.status(204).send();
  } catch (err) { next(err); }
};

export const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const changes = req.body;
    const updated = await ProductsService.editProduct(id, changes);
    res.json(updated);
  } catch (err) { next(err); }
};
