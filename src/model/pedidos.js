const mongoose = require("mongoose");
const cliente = require("./clientes.js");
const producto = require("./productos.js");

const pedidosSchema = new mongoose.Schema({
  codigo: { required: true, type: String, maxlength: 20 },
  descripcion: { required: true, type: String, maxlength: 20 },
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: "Cliente" },
  producto: [{ type: mongoose.Schema.Types.ObjectId, ref: "Producto" }],
});
module.exports = mongoose.model("Pedido", pedidosSchema);
