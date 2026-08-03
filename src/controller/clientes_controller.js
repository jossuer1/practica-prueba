const Cliente = require("../model/clientes");

const clientesAll = async (req, res) => {
  try {
    const cliente = await Cliente.find();

    if (cliente.length == 0) {
      return res.status(200).json({ mensaje: "[]" });
    }

    return res.status(200).json(cliente);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const clienteId = async (req, res) => {
  try {
    const cliente = await Cliente.findById(req.params.id);

    if (!cliente) {
      return res.status(200).json({ mensaje: "Cliente no encontrado" });
    }

    return res.status(200).json(cliente);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const registrarCliente = async (req, res) => {
  try {
    const {
      cedula,
      nombre,
      apellido,
      ciudad,
      email,
      direccion,
      telefono,
      fecha_nacimiento,
    } = req.body;

    if (
      !cedula ||
      !nombre ||
      !apellido ||
      !ciudad ||
      !email ||
      !direccion ||
      !telefono ||
      !fecha_nacimiento
    ) {
      return res
        .status(400)
        .json({ mensaje: "todos los campos deben de estar llenos" });
    }
    const comprobarEmail = await Cliente.findOne({ email });
    const comprobarCedula = await Cliente.findOne({ cedula });

    if (comprobarEmail) {
      return res.status(400).json({ message: "email ya registrado" });
    }
    if (comprobarCedula) {
      return res.status(400).json({ message: "cedula ya registrado" });
    }
    const nuevoCliente = new Cliente({
      cedula,
      nombre,
      apellido,
      ciudad,
      email,
      direccion,
      telefono,
      fecha_nacimiento,
    });
    await nuevoCliente.save();

    return res
      .status(201)
      .json({ mensage: "se logro crear nuevo cliente existosamente" });
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const ActualizarCliente = async (req, res) => {
  try {
    const {
      cedula,
      nombre,
      apellido,
      ciudad,
      email,
      direccion,
      telefono,
      fecha_nacimiento,
    } = req.body;

    if (
      !cedula ||
      !nombre ||
      !apellido ||
      !ciudad ||
      !email ||
      !direccion ||
      !telefono ||
      !fecha_nacimiento
    ) {
      return res
        .status(400)
        .json({ mensaje: "todos los campos deben de estar llenos" });
    }

    const cliente = await Cliente.findById(req.params.id);
    const comprobarEmail = await Cliente.findOne({ email });
    const comprobarCedula = await Cliente.findOne({ cedula });

    if (!cliente) {
      return res.status(404).json({ mensaje: "cliente no encontrado" });
    }
    if (comprobarEmail) {
      return res.status(400).json({ message: "email ya registrado" });
    }
    if (comprobarCedula) {
      return res.status(400).json({ message: "cedula ya registrado" });
    }

    cliente.cedula = cedula;
    cliente.nombre = nombre;
    cliente.apellido = apellido;
    cliente.ciudad = ciudad;
    cliente.email = email;
    cliente.direccion = direccion;
    cliente.telefono = telefono;
    cliente.fecha_nacimiento = fecha_nacimiento;

    await cliente.save();

    return res.status(200).json({
      mensaje: "Cliente actualizado correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const eliminarCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findByIdAndDelete(req.params.id);
    if (!cliente) {
      return res.status(404).json({ mensaje: "Cliente no encontrado" });
    }

    return res.status(200).json({
      mensaje: "cliente eliminado correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

module.exports = {
  clientesAll,
  clienteId,
  registrarCliente,
  ActualizarCliente,
  eliminarCliente,
};
