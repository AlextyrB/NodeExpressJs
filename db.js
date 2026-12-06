var mariadb = require('mariadb');

var pool = mariadb.createPool({
  host: 'localhost',
  user: 'alumno',
  password: 'clave123',
  database: 'tienda_celulares',
  connectionLimit: 5,
  allowPublicKeyRetrieval: true
});

module.exports = pool;