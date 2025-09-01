// Array de métodos (C R U D)
import productsModel from "../models/Products.js";

const productsController = {};

// SELECT - Obtener todos los productos
productsController.getProducts = async (req, res) => {
  try {
    const products = await productsModel.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos", error });
  }
};

// INSERT - Crear un nuevo producto
productsController.createProducts = async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;
    const newProduct = new productsModel({ name, description, price, stock });
    await newProduct.save();
    res.json({ message: "Producto guardado" });
  } catch (error) {
    res.status(500).json({ message: "Error al guardar producto", error });
  }
};

// DELETE - Eliminar un producto por ID
productsController.deleteProducts = async (req, res) => {
  try {
    const deletedProduct = await productsModel.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json({ message: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar producto", error });
  }
};

// UPDATE - Actualizar un producto por ID
productsController.updateProducts = async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;
    const updatedProduct = await productsModel.findByIdAndUpdate(
      req.params.id,
      { name, description, price, stock },
      { new: true }
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json({ message: "Producto actualizado" });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar producto", error });
  }
};

// GET 
productsController.getSingleProduct = async (req, res) => {
  try {
    const product = await productsModel.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener producto", error });
  }
};

export default productsController;
