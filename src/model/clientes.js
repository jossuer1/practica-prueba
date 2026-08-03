const mongoose = require("mongoose");

const clientesSchema = new mongoose.Schema({
  cedula: { required: true, type: String, maxlength: 11 },
  nombre: { required: true, type: String, maxlength: 30 },
  apellido: { required: true, type: String, maxlength: 10 },
  ciudad: { required: true, type: String, maxlength: 10 },
  email: { required: true, type: String, maxlength: 10 },
  direccion: { required: true, type: String, maxlength: 20 },
  telefono: { required: true, type: String, maxlength: 20 },
  fecha_nacimiento: { required: true, type: String, maxlength: 30 },
});

module.exports = mongoose.model("Cliente", clientesSchema);
