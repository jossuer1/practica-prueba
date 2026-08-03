const Pedido = require("../model/pedidos");
const Producto = require("../model/productos");
const Cliente = require("../model/clientes");
const { json } = require("express");

const pedidosAll = async (req, res) => {
  try {
    const pedidos = await Pedido.find()
      .populate("cliente")
      .populate("producto");

    if (pedidos.length === 0) {
      return res.status(200).json({ mensaje: "[]" });
    }

    return res.status(200).json(pedidos);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const pedidosID = async (req, res) => {
  try {
    const pedidos = await Pedido.findById(req.params.id)
      .populate("cliente")
      .populate("producto");

    if (!pedido) {
      return res.status(200).json({ mensaje: "[]" });
    }

    return res.status(200).json(pedidos);
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const nuevoPedido = async (req, res) => {
  try {
    // 1. Obtener los datos del body
    const { codigo, descripcion, cliente, producto } = req.body;

    // 2. Validar que todos los campos estén presentes
    if (!codigo || !descripcion || !cliente || !producto) {
      return res.status(400).json("todos los campos deben de estar llenos");
    }
    // 3. Verificar que el código del pedido no exista
    const codigoExistente = await Pedido.findOne({ codigo });

    if (codigoExistente) {
      return res.status(400).json({
        mensaje: "El código ya está registrado",
      });
    }
    // 4. Buscar el cliente por ID
    const idExistente = await Cliente.findById(cliente);
    // 5. Si el cliente no existe, responder 404
    if (!idExistente) {
      return res.status(400).json({ mensaje: "cliente no encontrado" });
    }
    // 6. Buscar los productos enviados
    const productosEnviados = await Producto.find({
      _id: { $in: producto },
    });
    // 7. Verificar que todos los productos existan
    if (productosEnviados.length !== producto.length) {
      return res.status(404).json({ mensaje: "productos no encontrados" });
    }
    // 8. Crear el pedido
    const nuevoPedido = new Pedido({
      codigo,
      descripcion,
      cliente,
      producto,
    });
    // 9. Guardar el pedido
    await nuevoPedido.save();

    // 10. Responder 201
    return res.status(201).json({ mensaje: "Pedido creado exitosamente" });
  } catch (error) {
    return res.status(500).json({
      mensaje: "error en el servidor",
      error: error.message,
    });
  }
};

const actualizarPedido = async (req, res) => {
  try {
    const { codigo, descripcion, cliente, producto } = req.body;

    if (!codigo || !descripcion || !cliente || !producto) {
      return res.status(400).json({
        mensaje: "Todos los campos deben estar llenos",
      });
    }

    // Buscar el pedido
    const pedidoAC = await Pedido.findById(req.params.id);

    if (!pedidoAC) {
      return res.status(404).json({
        mensaje: "No se encontró el pedido",
      });
    }

    // Verificar que el cliente exista
    const clienteExistente = await Cliente.findById(cliente);

    if (!clienteExistente) {
      return res.status(404).json({
        mensaje: "Cliente no encontrado",
      });
    }

    // Verificar que existan todos los productos
    const productosEnviados = await Producto.find({
      _id: { $in: producto },
    });

    if (productosEnviados.length !== producto.length) {
      return res.status(404).json({
        mensaje: "Productos no encontrados",
      });
    }

    // Actualizar datos
    pedidoAC.codigo = codigo;
    pedidoAC.descripcion = descripcion;
    pedidoAC.cliente = cliente;
    pedidoAC.producto = producto;

    // Guardar cambios
    await pedidoAC.save();

    return res.status(200).json({
      mensaje: "Pedido actualizado correctamente",
      pedido: pedidoAC,
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error en el servidor",
      error: error.message,
    });
  }
};

const eliminarPedido = async (req, res) => {
  try {
    const pedido = await Pedido.findByIdAndDelete(req.params.id);

    if (!pedido) {
      return (res.status(404), json({ mensaje: "pedido no encontrado" }));
    }

    return res.status(200).json({ mensaje: "PRODUCTO ELIMINADO" });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error en el servidor",
      error: error.message,
    });
  }
};

module.exports = {
  pedidosAll,
  pedidosID,
  nuevoPedido,
  actualizarPedido,
  eliminarPedido,
};
