const capturas = [
  { archivo: "img/captura_1.jpg", texto: "La criatura al fondo del pasillo" }
];

let actual = 0;

function mostrarMensaje(texto) {
  const caja = document.getElementById("mensaje");
  caja.textContent = texto;
  caja.classList.remove("oculto");
  setTimeout(function () {
    caja.classList.add("oculto");
  }, 2500);
}

function crearGaleria() {
  const lista = document.getElementById("listaGaleria");
  for (let i = 0; i < capturas.length; i++) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.setAttribute("aria-label", "Ampliar: " + capturas[i].texto);
    const imagen = document.createElement("img");
    imagen.src = capturas[i].archivo;
    imagen.alt = capturas[i].texto;
    imagen.loading = "lazy";
    boton.appendChild(imagen);
    boton.addEventListener("click", function () {
      abrirVisor(i);
    });
    lista.appendChild(boton);
  }
}

function abrirVisor(numero) {
  actual = numero;
  const imagen = document.getElementById("imagenVisor");
  imagen.src = capturas[actual].archivo;
  imagen.alt = capturas[actual].texto;
  document.getElementById("visor").classList.remove("oculto");
  document.getElementById("btnCerrarVisor").focus();
  const variasFotos = capturas.length > 1;
  document.getElementById("btnAnterior").classList.toggle("oculto", !variasFotos);
  document.getElementById("btnSiguiente").classList.toggle("oculto", !variasFotos);
}

function cerrarVisor() {
  document.getElementById("visor").classList.add("oculto");
}

function moverVisor(paso) {
  actual = actual + paso;
  if (actual < 0) {
    actual = capturas.length - 1;
  }
  if (actual >= capturas.length) {
    actual = 0;
  }
  abrirVisor(actual);
}

function cambiarMovimiento() {
  const apagado = document.body.classList.toggle("sin-movimiento");
  const boton = document.getElementById("btnMovimiento");
  boton.setAttribute("aria-pressed", apagado);
  if (apagado) {
    boton.textContent = "Activar animaciones";
  } else {
    boton.textContent = "Reducir animaciones";
  }
  try {
    localStorage.setItem("sinMovimiento", apagado ? "si" : "no");
  } catch (error) {
  }
}

function cargarMovimiento() {
  try {
    if (localStorage.getItem("sinMovimiento") === "si") {
      cambiarMovimiento();
    }
  } catch (error) {
  }
}

function copiarHash() {
  const texto = document.getElementById("textoHash").textContent;
  navigator.clipboard.writeText(texto).then(function () {
    mostrarMensaje("Huella copiada");
  }).catch(function () {
    mostrarMensaje("No se pudo copiar, selecciónala a mano");
  });
}

document.getElementById("btnMovimiento").addEventListener("click", cambiarMovimiento);
document.getElementById("btnCopiarHash").addEventListener("click", copiarHash);
document.getElementById("btnCerrarVisor").addEventListener("click", cerrarVisor);
document.getElementById("btnAnterior").addEventListener("click", function () { moverVisor(-1); });
document.getElementById("btnSiguiente").addEventListener("click", function () { moverVisor(1); });
document.getElementById("visor").addEventListener("click", function (evento) {
  if (evento.target.id === "visor") {
    cerrarVisor();
  }
});
document.addEventListener("keydown", function (evento) {
  if (document.getElementById("visor").classList.contains("oculto")) {
    return;
  }
  if (evento.key === "Escape") {
    cerrarVisor();
  } else if (evento.key === "ArrowLeft") {
    moverVisor(-1);
  } else if (evento.key === "ArrowRight") {
    moverVisor(1);
  }
});

crearGaleria();
cargarMovimiento();
