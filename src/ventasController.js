import { pool } from "./db.js";

export async function listarVentas() {
  const [rows] = await pool.query(
    "SELECT id_venta, descripcion, precio, cantidad FROM ventas ORDER BY id_venta DESC"
  );
  return rows;
}

export async function agregarVenta({ descripcion, precio, cantidad }) {
  await pool.query(
    "INSERT INTO ventas (descripcion, precio, cantidad) VALUES (?, ?, ?)",
    [descripcion, precio, cantidad]
  );
}

export async function obtenerDetallesVentas(id) {
  const [rows] = await pool.query(
    "SELECT id_venta, descripcion, precio, cantidad FROM ventas WHERE id_venta = ?",
    [id]
  );
  return rows[0];
}

export async function obtenerDetallesVentasUpdate(id) {
  return obtenerDetallesVentas(id);
}

export async function actualizarventas(id, data) {
  await pool.query(
    "UPDATE ventas SET descripcion=?, precio=?, cantidad=? WHERE id_venta=?",
    [data.descripcion, data.precio, data.cantidad, id]
  );
}

export async function eliminarVenta(id) {
  await pool.query("DELETE FROM ventas WHERE id_venta=?", [id]);
}