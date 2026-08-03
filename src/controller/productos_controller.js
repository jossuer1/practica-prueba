const Producto = require("../model/productos.js");

const productos = async (req, res) => {
  try {
    const producto = await Producto.find();

    if (producto.length == 0) {
      return res.status(200).json({ mensaje: "[]" });
    }

    return res.status(200).json(producto);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const productoId = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);

    if (!producto) {
      return res.status(200).json({ mensaje: "Producto no encontrado" });
    }

    return res.status(200).json(producto);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const crearProducto = async (req, res) => {
  try {
    const {
      nombre,
      codigo,
      descripcion,
      categoria,
      precio,
      stock,
      fecha_ingreso,
      proveedor,
    } = req.body;

    if (
      !nombre ||
      !codigo ||
      !descripcion ||
      !categoria ||
      !precio ||
      !stock ||
      !fecha_ingreso ||
      !proveedor
    ) {
      return res
        .status(400)
        .json({ mensaje: "Todos los campos tienen que estar llenos" });
    }

    const VerificarCodigo = await Producto.findOne({ codigo });

    if (VerificarCodigo) {
      return res.status(400).json({ mensaje: "Codigo ya registrado" });
    }

    const nuevoProducto = new Producto({
      nombre,
      codigo,
      descripcion,
      categoria,
      precio,
      stock,
      fecha_ingreso,
      proveedor,
    });

    await nuevoProducto.save();

    return res.status(201).json({ mensaje: "Producto registrado con exito" });
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const actualizarProducto = async (req, res) => {
  try {
    const {
      nombre,
      codigo,
      descripcion,
      categoria,
      precio,
      stock,
      fecha_ingreso,
      proveedor,
    } = req.body;

    if (
      !nombre ||
      !codigo ||
      !descripcion ||
      !categoria ||
      !precio ||
      !stock ||
      !fecha_ingreso ||
      !proveedor
    ) {
      return res
        .status(400)
        .json({ mensaje: "Todos los campos tienen que estar llenos" });
    }
    const producto = await Producto.findById(req.params.id);

    if (!producto) {
      return res.status(404).json({ mensaje: "no se nencontro este producto" });
    }

    const VerificarCodifo = await Producto.findOne({ codigo });

    if (VerificarCodifo) {
      return res.status(400).json({ mensaje: "Codigo ya registrado" });
    }
    producto.nombre = nombre;
    producto.codigo = codigo;
    producto.descripcion = descripcion;
    producto.categoria = categoria;
    producto.precio = precio;
    producto.stock = stock;
    producto.fecha_ingreso = fecha_ingreso;
    producto.proveedor = proveedor;

    await producto.save();

    return res.status(200).json(producto);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const eliminarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id);

    if (!producto) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    return res.status(200).json({ mensaje: "Producto eliminado" });
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

module.exports = {
  productos,
  productoId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};
