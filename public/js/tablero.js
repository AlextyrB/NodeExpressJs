// Drag and drop del tablero y confirmación para eliminar

let zonaDisponibles = document.getElementById("zonaDisponibles");
let zonaVendidos = document.getElementById("zonaVendidos");
let formEstado = document.getElementById("formEstado");
let inputEstado = document.getElementById("inputEstado");
let tarjetas = document.querySelectorAll(".tarjeta");

tarjetas.forEach((tarjeta) => {
  tarjeta.addEventListener("dragstart", (evento) => {
    evento.dataTransfer.setData("text/plain", tarjeta.id);
    tarjeta.classList.add("arrastrando");
  });

  tarjeta.addEventListener("dragend", () => {
    tarjeta.classList.remove("arrastrando");
  });
});

function actualizarContadores() {
  document.getElementById("contadorDisponibles").textContent =
    zonaDisponibles.querySelectorAll(".tarjeta").length;
  document.getElementById("contadorVendidos").textContent =
    zonaVendidos.querySelectorAll(".tarjeta").length;
}

function guardarEstado(id, estado) {
  formEstado.action = "/celulares/estado/" + id;
  inputEstado.value = estado;
  formEstado.submit();
}

function prepararZona(zona) {
  zona.addEventListener("dragover", (evento) => {
    evento.preventDefault();
    zona.classList.add("encima");
  });

  zona.addEventListener("dragleave", () => {
    zona.classList.remove("encima");
  });

  zona.addEventListener("drop", (evento) => {
    evento.preventDefault();
    zona.classList.remove("encima");

    let idTarjeta = evento.dataTransfer.getData("text/plain");
    let tarjeta = document.getElementById(idTarjeta);

    if (tarjeta.parentElement == zona) {
      return;
    }
    zona.appendChild(tarjeta);
    tarjeta.classList.add("guardando");
    actualizarContadores();

    let vacio = zona.querySelector(".vacio");
    if (vacio) {
      vacio.remove();
    }

    guardarEstado(tarjeta.getAttribute("data-id"), zona.getAttribute("data-estado"));
  });
}

prepararZona(zonaDisponibles);
prepararZona(zonaVendidos);

let botonesEliminar = document.querySelectorAll(".btn-eliminar");
let botonesCancelar = document.querySelectorAll(".btn-cancelar");

botonesEliminar.forEach((boton) => {
  boton.addEventListener("click", () => {
    let tarjeta = boton.closest(".tarjeta");
    tarjeta.querySelector(".confirmar").classList.remove("oculto");
    tarjeta.classList.add("por-eliminar");
  });
});

botonesCancelar.forEach((boton) => {
  boton.addEventListener("click", () => {
    let tarjeta = boton.closest(".tarjeta");
    tarjeta.querySelector(".confirmar").classList.add("oculto");
    tarjeta.classList.remove("por-eliminar");
  });
});

let mensaje = document.getElementById("mensaje");

if (mensaje) {
  document.getElementById("btnCerrarMensaje").addEventListener("click", () => {
    mensaje.classList.add("ocultando");
  });

  mensaje.addEventListener("animationend", (evento) => {
    if (evento.animationName == "salir") {
      mensaje.remove();
    }
  });
}
