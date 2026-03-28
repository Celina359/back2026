import express from "express";
import {
  listarVentas,
  agregarVenta,
  obtenerDetallesVentas,
  obtenerDetallesVentasUpdate,
  actualizarventas,
  eliminarVenta
} from "./ventasController.js";

const router = express.Router();

// LISTAR
router.get("/", async (req, res) => {
  const ventas = await listarVentas();
  res.render("pages/ventas", { ventas });
});

// CREAR
router.post("/ventas", async (req, res) => {
  await agregarVenta(req.body);
  res.redirect("/Crud-Celina");
});

// DETALLES
router.get("/detalles/:id", async (req, res) => {
  const venta = await obtenerDetallesVentas(req.params.id);
  res.render("pages/detalles_ventas", { venta });
});

// FORM UPDATE
router.get("/formulario-actualizar-ventas/:id", async (req, res) => {
  const venta = await obtenerDetallesVentasUpdate(req.params.id);
  res.render("pages/update_ventas", { venta });
});

// UPDATE
router.post("/actualizar-ventas/:id", async (req, res) => {
  await actualizarventas(req.params.id, req.body);
  res.redirect("/Crud-Celina");
});

// DELETE
router.post("/borrar-ventas/:id", async (req, res) => {
  await eliminarVenta(req.params.id);
  res.redirect("/Crud-Celina");
});

export default router;