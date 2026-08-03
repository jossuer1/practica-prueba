const Usuario = require("../model/usuario.js");
const bycrit = require("bcrypt");

const allUsuarios = async (req, res) => {
  try {
    const usuario = await Usuario.find();

    if (usuario.length == 0) {
      return res.status(200).json({ mensaje: "no se encontro usuarios" });
    }

    return res.status(200).json(usuario);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor ",
      error: error.message,
    });
  }
};

const usuarioId = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);

    if (!usuario) {
      return res.status(200).json({ mensaje: "no se encontro usuario" });
    }

    return res.status(200).json(usuario);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor ",
      error: error.message,
    });
  }
};

const crearUsuario = async (req, res) => {
  try {
    const { nombre, apellido, email, password } = req.body;

    if (!nombre || !apellido || !email || !password) {
      return res
        .status(400)
        .json({ mensaje: "todos los campos tiene que estar llenos" });
    }
    const correoEncontrado = await Usuario.findOne({ email });
    if (correoEncontrado) {
      return res.status(400).json({ mensaje: "correo ya registrado" });
    }
    const contra = bycrit.hashSync(password, 10);

    const nuevoUsuario = new Usuario({
      nombre,
      apellido,
      email,
      password: contra,
    });

    await nuevoUsuario.save();
    return res.status(201).json(nuevoUsuario);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor ",
      error: error.message,
    });
  }
};

const eliminarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndDelete(req.params.id);
    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    return res.status(200).json({ mensaje: "Usuario eliminado" });
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor ",
      error: error.message,
    });
  }
};

const actualizarUsuario = async (req, res) => {
  try {
    const { nombre, apellido, email, password } = req.body;

    if (!nombre || !apellido || !email || !password) {
      return res
        .status(400)
        .json({ mensaje: "todos los campos tiene que estar llenos" });
    }
    const aUsuario = await Usuario.findById(req.params.id);
    if (!aUsuario) {
      return res.status(404).json({ mensaje: "usuario no encontrado" });
    }
    const correoEncontrado = await Usuario.findOne({ email });
    if (correoEncontrado) {
      return res.status(400).json({ mensaje: "correo ya registrado" });
    }
    const contra = bycrit.hashSync(password, 10);

    aUsuario.nombre = nombre;
    aUsuario.apellido = apellido;
    aUsuario.email = email;
    aUsuario.password = contra;

    await aUsuario.save();
    return res.status(201).json(aUsuario);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor ",
      error: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ mensaje: "llenar todos los campos" });
    }

    const usuarioLogin = await Usuario.findOne({ email });
    const compararcontra = await abycrit.compare(
      password,
      usuarioLogin.password,
    );

    if (!usuarioLogin) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado",
      });
    }

    if (!compararcontra) {
      return res
        .status(400)
        .json({ mensaje: "verifica contraseña o password" });
    }

    return res.status(200).json({
      mensaje: "login exitoso",
      usuario: {
        id: usuario._id,
        nombre: usuarioLogin.nombre,
        apellido: usuarioLogin.apellido,
      },
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor ",
      error: error.message,
    });
  }
};

module.exports = {
  allUsuarios,
  crearUsuario,
  login,
  usuarioId,
  eliminarUsuario,
  actualizarUsuario,
};
