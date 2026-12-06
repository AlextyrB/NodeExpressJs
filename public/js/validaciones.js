let formCelular = document.getElementById("formCelular");

let marca = document.getElementById("marca");
let modelo = document.getElementById("modelo");
let color = document.getElementById("color");
let almacenamiento = document.getElementById("almacenamiento");
let precio = document.getElementById("precio");

function mostrarError(campo, idError, texto) {
  document.getElementById(idError).textContent = texto;
  campo.classList.add("invalido");
}

function limpiarError(campo, idError) {
  document.getElementById(idError).textContent = "";
  campo.classList.remove("invalido");
}

function validarFormulario() {
  let valido = true;

  if (marca.value.trim().length < 2) {
    mostrarError(marca, "errorMarca", "Escribe la marca (mínimo 2 letras)");
    valido = false;
  } else {
    limpiarError(marca, "errorMarca");
  }

  if (modelo.value.trim().length < 2) {
    mostrarError(modelo, "errorModelo", "Escribe el modelo (mínimo 2 caracteres)");
    valido = false;
  } else {
    limpiarError(modelo, "errorModelo");
  }

  if (color.value.trim() == "") {
    mostrarError(color, "errorColor", "El color es obligatorio");
    valido = false;
  } else {
    limpiarError(color, "errorColor");
  }

  let gb = parseInt(almacenamiento.value);
  if (isNaN(gb) || gb <= 0) {
    mostrarError(almacenamiento, "errorAlmacenamiento", "Escribe un número de GB mayor a 0");
    valido = false;
  } else {
    limpiarError(almacenamiento, "errorAlmacenamiento");
  }

  let costo = parseFloat(precio.value);
  if (isNaN(costo) || costo <= 0) {
    mostrarError(precio, "errorPrecio", "Escribe un precio mayor a 0");
    valido = false;
  } else {
    limpiarError(precio, "errorPrecio");
  }

  return valido;
}

formCelular.addEventListener("submit", (evento) => {
  if (!validarFormulario()) {
    evento.preventDefault();
  }
});

let campos = [marca, modelo, color, almacenamiento, precio];
for (let i = 0; i < campos.length; i++) {
  campos[i].addEventListener("input", () => {
    campos[i].classList.remove("invalido");
  });
}
