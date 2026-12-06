var pool = require('../db');

async function listar() {
  var filas = await pool.query('SELECT * FROM celulares ORDER BY id');
  return filas;
}

async function buscarPorId(id) {
  var filas = await pool.query('SELECT * FROM celulares WHERE id = ?', [id]);
  return filas[0];
}

async function crear(datos) {
  await pool.query(
    'INSERT INTO celulares (marca, modelo, color, almacenamiento, precio, estado) VALUES (?, ?, ?, ?, ?, ?)',
    [datos.marca, datos.modelo, datos.color, datos.almacenamiento, datos.precio, 'disponible']
  );
}

async function actualizar(id, datos) {
  await pool.query(
    'UPDATE celulares SET marca = ?, modelo = ?, color = ?, almacenamiento = ?, precio = ? WHERE id = ?',
    [datos.marca, datos.modelo, datos.color, datos.almacenamiento, datos.precio, id]
  );
}

async function cambiarEstado(id, estado) {
  await pool.query('UPDATE celulares SET estado = ? WHERE id = ?', [estado, id]);
}

async function eliminar(id) {
  await pool.query('DELETE FROM celulares WHERE id = ?', [id]);
}

module.exports = {
  listar: listar,
  buscarPorId: buscarPorId,
  crear: crear,
  actualizar: actualizar,
  cambiarEstado: cambiarEstado,
  eliminar: eliminar
};
