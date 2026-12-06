var express = require('express');
var router = express.Router();
var Celular = require('../models/celular');

// Validaciones en el servidor (las mismas que en el navegador)
function validar(datos) {
  var errores = [];

  if (!datos.marca || datos.marca.trim().length < 2) {
    errores.push('La marca debe tener al menos 2 letras');
  }
  if (!datos.modelo || datos.modelo.trim().length < 2) {
    errores.push('El modelo debe tener al menos 2 caracteres');
  }
  if (!datos.color || datos.color.trim() == '') {
    errores.push('El color es obligatorio');
  }

  var almacenamiento = parseInt(datos.almacenamiento);
  if (isNaN(almacenamiento) || almacenamiento <= 0) {
    errores.push('El almacenamiento debe ser un número mayor a 0');
  }

  var precio = parseFloat(datos.precio);
  if (isNaN(precio) || precio <= 0) {
    errores.push('El precio debe ser un número mayor a 0');
  }

  return errores;
}

// Toma solo los campos del formulario que nos interesan
function leerFormulario(body) {
  return {
    marca: (body.marca || '').trim(),
    modelo: (body.modelo || '').trim(),
    color: (body.color || '').trim(),
    almacenamiento: body.almacenamiento,
    precio: body.precio
  };
}

/* GET /celulares -> listado (tablero) */
router.get('/', async function (req, res, next) {
  try {
    var celulares = await Celular.listar();

    var disponibles = [];
    var vendidos = [];
    for (var i = 0; i < celulares.length; i++) {
      if (celulares[i].estado == 'vendido') {
        vendidos.push(celulares[i]);
      } else {
        disponibles.push(celulares[i]);
      }
    }

    res.render('index', {
      title: 'Celulares',
      disponibles: disponibles,
      vendidos: vendidos,
      mensaje: req.query.mensaje,
      tipo: req.query.tipo
    });
  } catch (err) {
    next(err);
  }
});

/* GET /celulares/nuevo -> formulario de alta */
router.get('/nuevo', function (req, res) {
  res.render('formulario', {
    title: 'Nuevo celular',
    accion: '/celulares/nuevo',
    boton: 'Guardar',
    celular: {}
  });
});

/* POST /celulares/nuevo -> guarda el nuevo celular */
router.post('/nuevo', async function (req, res, next) {
  var datos = leerFormulario(req.body);
  var errores = validar(datos);

  if (errores.length > 0) {
    return res.render('formulario', {
      title: 'Nuevo celular',
      accion: '/celulares/nuevo',
      boton: 'Guardar',
      celular: datos,
      errores: errores
    });
  }

  try {
    await Celular.crear(datos);
    res.redirect('/celulares?tipo=exito&mensaje=Celular agregado correctamente');
  } catch (err) {
    next(err);
  }
});

/* GET /celulares/editar/:id -> formulario con los datos cargados */
router.get('/editar/:id', async function (req, res, next) {
  try {
    var celular = await Celular.buscarPorId(req.params.id);
    if (!celular) {
      return res.redirect('/celulares?tipo=error&mensaje=El celular no existe');
    }
    res.render('formulario', {
      title: 'Editar celular',
      accion: '/celulares/editar/' + celular.id,
      boton: 'Guardar cambios',
      celular: celular
    });
  } catch (err) {
    next(err);
  }
});

/* POST /celulares/editar/:id -> guarda los cambios */
router.post('/editar/:id', async function (req, res, next) {
  var datos = leerFormulario(req.body);
  var errores = validar(datos);

  if (errores.length > 0) {
    datos.id = req.params.id;
    return res.render('formulario', {
      title: 'Editar celular',
      accion: '/celulares/editar/' + req.params.id,
      boton: 'Guardar cambios',
      celular: datos,
      errores: errores
    });
  }

  try {
    await Celular.actualizar(req.params.id, datos);
    res.redirect('/celulares?tipo=exito&mensaje=Celular actualizado correctamente');
  } catch (err) {
    next(err);
  }
});

/* POST /celulares/eliminar/:id -> borra el celular */
router.post('/eliminar/:id', async function (req, res, next) {
  try {
    await Celular.eliminar(req.params.id);
    res.redirect('/celulares?tipo=exito&mensaje=Celular eliminado');
  } catch (err) {
    next(err);
  }
});

/* POST /celulares/estado/:id -> cambia el estado (drag and drop) */
router.post('/estado/:id', async function (req, res, next) {
  var estado = req.body.estado;

  if (estado != 'disponible' && estado != 'vendido') {
    return res.redirect('/celulares?tipo=error&mensaje=Estado no válido');
  }

  try {
    await Celular.cambiarEstado(req.params.id, estado);
    if (estado == 'vendido') {
      res.redirect('/celulares?tipo=exito&mensaje=Celular marcado como vendido');
    } else {
      res.redirect('/celulares?tipo=exito&mensaje=Celular regresó a disponibles');
    }
  } catch (err) {
    next(err);
  }
});

module.exports = router;
