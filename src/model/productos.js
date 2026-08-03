const mongoose = require("mongoose");

const productoSchema = new mongoose.Schema({
  nombre: { required: true, type: String, maxlength: 20 },
  codigo: { required: true, type: String, maxlength: 20 },
  descripcion: { required: true, type: String, maxlength: 20 },
  categoria: { required: true, type: String, maxlength: 20 },
  precio: { required: true, type: String, maxlength: 20 },
  stock: { required: true, type: String, maxlength: 20 },
  fecha_ingreso: { required: true, type: String, maxlength: 20 },
  proveedor: { required: true, type: String, maxlength: 20 },
});

module.exports = mongoose.model("Producto", productoSchema);
