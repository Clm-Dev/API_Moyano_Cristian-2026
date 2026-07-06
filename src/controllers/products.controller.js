// === IMPORTACIONES DE MODELOS ===
import {
  getProducts as getProductsModel,
  getProductById as getProductByIdModel,
  createProduct as createProductModel,
  updateProduct as updateProductModel,
  deleteProduct as deleteProductModel
} from "../models/Product.js";

// === CONTROLADORES DE PRODUCTOS ===

// 1. Obtener todos los productos
export const getProducts = async (req, res) => {
  const products = await getProductsModel();
  res.json(products);
};

// 2. Obtener un producto por ID
export const getProductByid = async (req, res) => {
  const { id } = req.params;
  const product = await getProductByIdModel(id);

  if (!product) {
    return res.status(404).json({
      message: "Producto no encontrado",
    });
  }

  res.json(product);
};

// 3. Crear un nuevo producto
export const createProduct = async (req, res) => {
  const { name, price, stock } = req.body;

  if (!name || !price || !stock) {
    return res.status(422).json({
      message: "Faltan datos obligatorios",
    });
  }

  const newProduct = await createProductModel({
    name,
    price,
    stock,
  });

  res.status(201).json(newProduct);
};

// 4. Actualizar un producto existente
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, stock } = req.body;

  if (!name || !price || !stock) {
    return res.status(422).json({
      message: "Faltan datos obligatorios",
    });
  }

  const updatedProduct = await updateProductModel(id, {
    name,
    price,
    stock,
  });

  if (!updatedProduct) {
    return res.status(404).json({ 
      message: "Producto no encontrado" 
    });
  }

  res.json(updatedProduct);
};

// 5. Eliminar un producto
export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  const deletedProduct = await deleteProductModel(id);

  if (!deletedProduct) {
    return res.status(404).json({ 
      message: "Producto no encontrado" 
    });
  }

  res.json({
    message: "Producto eliminado",
  });
};