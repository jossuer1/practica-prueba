const express = require("express");

const router = express.Router();

const usuarioController = require("../controller/usuario_controller.js");
const clienteController = require("../controller/clientes_controller.js");
const pedidoController = require("../controller/pedido_controller.js");
const productoController = require("../controller/productos_controller.js");

//RUTAS USUAIO
router.get("/", usuarioController.allUsuarios);
router.get("/:id", usuarioController.usuarioId);
router.post("/nuevoUsuario", usuarioController.crearUsuario);
router.put("/actualizar/:id", usuarioController.actualizarUsuario);
router.delete("/eliminar/:id", usuarioController.eliminarUsuario);
router.post("/login", usuarioController.login);

//RUTAS CLIENTE
router.get("/cliente", clienteController.clientesAll);
router.get("/cliente/:id", clienteController.clienteId);
router.post("/clienteNuevo", clienteController.registrarCliente);
router.put("/actualizarCliente/:id", clienteController.ActualizarCliente);
router.delete("/eliminarCliente/:id", clienteController.eliminarCliente);

//RUTAS PEDIDO
router.get("/pedido", pedidoController.pedidosAll);
router.get("/pedido/:id", pedidoController.pedidosID);
router.post("/pedidoNuevo", pedidoController.nuevoPedido);
router.put("/actualizarPedido/:id", pedidoController.actualizarPedido);
router.delete("/eliminarPedido/:id", pedidoController.eliminarPedido);
//RUTAS PRODUCTO
router.get("/producto", productoController.productos);
router.get("/producto/:id", productoController.productoId);
router.post("/productoNuevo", productoController.crearProducto);
router.put("/actualizarProducto/:id", productoController.actualizarProducto);
router.delete("/eliminarProducto/:id", productoController.eliminarProducto);

module.exports = router;
