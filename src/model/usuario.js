const mongoose = require("mongoose");

const UsuarioSchema = new mongoose.Schema({
  nombre: { required: true, type: String, maxlength: 30 },
  apellido: { required: true, type: String, maxlength: 20 },
  email: { required: true, type: String, maxlength: 30 },
  password: { required: true, type: String, maxlength: 20 },
});

module.exports = mongoose.model("Usuario", UsuarioSchema);
