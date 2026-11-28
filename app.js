const capturas = [
  { id: "captura_bombilla", archivo: "img/captura_bombilla.jpg", texto: "Nivel 3 · La última bombilla", nivel: "3" },
  { id: "captura_tubo", archivo: "img/captura_tubo.jpg", texto: "Nivel 3 · El tubo por el que caíste", nivel: "3" },
  { id: "captura_piscinas", archivo: "img/captura_piscinas.jpg", texto: "Nivel 2 · Las Piscinas", nivel: "2" },
  { id: "captura_zona_segura", archivo: "img/captura_zona_segura.jpg", texto: "Nivel 1 · La zona segura", nivel: "1" },
  { id: "captura_sonriente", archivo: "img/captura_sonriente.jpg", texto: "Nivel 1 · El Sonriente en la oscuridad", nivel: "1" },
  { id: "captura_pasillo", archivo: "img/captura_pasillo.jpg", texto: "Nivel 1 · Pasillo sin luz", nivel: "1" },
  { id: "captura_1", archivo: "img/captura_1.jpg", texto: "Nivel 0 · La criatura al fondo del pasillo", nivel: "0" }
];

let visibles = capturas;
let actual = 0;

function sinAnimaciones() {
  return document.body.classList.contains("sin-movimiento");
}

function mostrarMensaje(texto) {
  const caja = document.getElementById("mensaje");
  caja.textContent = texto;
  caja.classList.remove("oculto");
  setTimeout(function () {
    caja.classList.add("oculto");
  }, 2500);
}

// ---------- Galería ----------

function crearGaleria(filtro) {
  const lista = document.getElementById("listaGaleria");
  lista.innerHTML = "";
  visibles = [];
  for (let i = 0; i < capturas.length; i++) {
    if (filtro === "todas" || capturas[i].nivel === filtro) {
      visibles.push(capturas[i]);
    }
  }
  for (let i = 0; i < visibles.length; i++) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "foto";
    boton.setAttribute("aria-label", "Ampliar: " + visibles[i].texto);
    boton.style.animationDelay = (i * 0.08) + "s";
    const imagen = document.createElement("img");
    imagen.src = visibles[i].archivo;
    imagen.alt = visibles[i].texto;
    imagen.loading = "lazy";
    const texto = document.createElement("span");
    texto.className = "foto-texto";
    texto.textContent = visibles[i].texto;
    boton.appendChild(imagen);
    boton.appendChild(texto);
    boton.addEventListener("click", function () {
      abrirVisor(i);
    });
    lista.appendChild(boton);
  }
}

function elegirFiltro(evento) {
  const botones = document.querySelectorAll(".filtro");
  for (let i = 0; i < botones.length; i++) {
    botones[i].classList.remove("activo");
  }
  evento.currentTarget.classList.add("activo");
  crearGaleria(evento.currentTarget.dataset.filtro);
}

function abrirPorId(id) {
  crearGaleria("todas");
  const botones = document.querySelectorAll(".filtro");
  for (let i = 0; i < botones.length; i++) {
    botones[i].classList.toggle("activo", botones[i].dataset.filtro === "todas");
  }
  for (let i = 0; i < visibles.length; i++) {
    if (visibles[i].id === id) {
      abrirVisor(i);
    }
  }
}

function abrirVisor(numero) {
  actual = numero;
  const visor = document.getElementById("visor");
  const imagen = document.getElementById("imagenVisor");
  imagen.classList.remove("entrar");
  void imagen.offsetWidth;
  imagen.src = visibles[actual].archivo;
  imagen.alt = visibles[actual].texto;
  imagen.classList.add("entrar");
  document.getElementById("textoVisor").textContent = visibles[actual].texto + "   ·   " + (actual + 1) + " / " + visibles.length;
  visor.classList.remove("oculto");
  document.body.classList.add("sin-scroll");
  document.getElementById("btnCerrarVisor").focus();
  const variasFotos = visibles.length > 1;
  document.getElementById("btnAnterior").classList.toggle("oculto", !variasFotos);
  document.getElementById("btnSiguiente").classList.toggle("oculto", !variasFotos);
}

function cerrarVisor() {
  document.getElementById("visor").classList.add("oculto");
  document.body.classList.remove("sin-scroll");
}

function moverVisor(paso) {
  actual = actual + paso;
  if (actual < 0) {
    actual = visibles.length - 1;
  }
  if (actual >= visibles.length) {
    actual = 0;
  }
  abrirVisor(actual);
}

let toqueInicio = 0;

function empezarToque(evento) {
  toqueInicio = evento.changedTouches[0].clientX;
}

function terminarToque(evento) {
  const distancia = evento.changedTouches[0].clientX - toqueInicio;
  if (distancia > 50) {
    moverVisor(-1);
  }
  if (distancia < -50) {
    moverVisor(1);
  }
}

// ---------- Animaciones al bajar ----------

function prepararRevelar() {
  const elementos = document.querySelectorAll(".revelar");
  if (!("IntersectionObserver" in window)) {
    for (let i = 0; i < elementos.length; i++) {
      elementos[i].classList.add("visible");
    }
    return;
  }
  const observador = new IntersectionObserver(function (entradas) {
    for (let i = 0; i < entradas.length; i++) {
      if (entradas[i].isIntersecting) {
        entradas[i].target.classList.add("visible");
        observador.unobserve(entradas[i].target);
      }
    }
  }, { threshold: 0.15 });
  for (let i = 0; i < elementos.length; i++) {
    observador.observe(elementos[i]);
  }

  const hora = document.getElementById("hora");
  const observadorHora = new IntersectionObserver(function (entradas) {
    if (entradas[0].isIntersecting) {
      escribirHora();
      observadorHora.disconnect();
    }
  }, { threshold: 0.5 });
  observadorHora.observe(hora);
}

function escribirHora() {
  const hora = document.getElementById("hora");
  const texto = hora.dataset.texto;
  if (sinAnimaciones()) {
    hora.textContent = texto;
    return;
  }
  hora.textContent = "";
  hora.classList.add("escribiendo");
  let letra = 0;
  const reloj = setInterval(function () {
    letra = letra + 1;
    hora.textContent = texto.substring(0, letra);
    if (letra >= texto.length) {
      clearInterval(reloj);
      hora.classList.remove("escribiendo");
    }
  }, 120);
}

// ---------- Barra, progreso y menú ----------

function alBajar() {
  const alto = document.documentElement.scrollHeight - window.innerHeight;
  const bajado = window.scrollY;
  let porcentaje = 0;
  if (alto > 0) {
    porcentaje = bajado / alto * 100;
  }
  document.getElementById("barraProgreso").style.width = porcentaje + "%";
  document.getElementById("barra").classList.toggle("con-fondo", bajado > 40);
  document.getElementById("btnArriba").classList.toggle("mostrar", bajado > 700);

  if (!sinAnimaciones() && bajado < window.innerHeight) {
    document.getElementById("fondoPortada").style.transform = "translateY(" + (bajado * 0.35) + "px) scale(1.08)";
  }

  const enlaces = document.querySelectorAll(".menu a");
  for (let i = 0; i < enlaces.length; i++) {
    const seccion = document.querySelector(enlaces[i].getAttribute("href"));
    if (seccion == null) {
      continue;
    }
    const caja = seccion.getBoundingClientRect();
    const dentro = caja.top < 140 && caja.bottom > 140;
    enlaces[i].classList.toggle("actual", dentro);
  }
}

function abrirMenu() {
  const menu = document.getElementById("menuPrincipal");
  const boton = document.getElementById("btnMenu");
  const abierto = menu.classList.toggle("abierto");
  boton.classList.toggle("abierto", abierto);
  boton.setAttribute("aria-expanded", abierto);
}

function cerrarMenu() {
  document.getElementById("menuPrincipal").classList.remove("abierto");
  document.getElementById("btnMenu").classList.remove("abierto");
  document.getElementById("btnMenu").setAttribute("aria-expanded", "false");
}

// ---------- Efectos al hacer clic y al mover el mouse ----------

function crearOnda(evento) {
  if (sinAnimaciones()) {
    return;
  }
  const boton = evento.currentTarget;
  const caja = boton.getBoundingClientRect();
  const onda = document.createElement("span");
  onda.className = "onda";
  const tamano = Math.max(caja.width, caja.height);
  onda.style.width = tamano + "px";
  onda.style.height = tamano + "px";
  onda.style.left = (evento.clientX - caja.left - tamano / 2) + "px";
  onda.style.top = (evento.clientY - caja.top - tamano / 2) + "px";
  boton.appendChild(onda);
  setTimeout(function () {
    onda.remove();
  }, 700);
}

function inclinarTarjeta(evento) {
  if (sinAnimaciones()) {
    return;
  }
  const tarjeta = evento.currentTarget;
  const caja = tarjeta.getBoundingClientRect();
  const x = (evento.clientX - caja.left) / caja.width - 0.5;
  const y = (evento.clientY - caja.top) / caja.height - 0.5;
  tarjeta.style.transform = "perspective(700px) rotateX(" + (-y * 8) + "deg) rotateY(" + (x * 8) + "deg) translateY(-4px)";
  tarjeta.style.setProperty("--luz-x", (x + 0.5) * 100 + "%");
  tarjeta.style.setProperty("--luz-y", (y + 0.5) * 100 + "%");
}

function soltarTarjeta(evento) {
  evento.currentTarget.style.transform = "";
}

function moverPortada(evento) {
  if (sinAnimaciones() || window.scrollY > window.innerHeight) {
    return;
  }
  const x = (evento.clientX / window.innerWidth - 0.5) * 14;
  const y = (evento.clientY / window.innerHeight - 0.5) * 10;
  document.querySelector(".portada-texto").style.transform = "translate(" + (-x) + "px, " + (-y) + "px)";
}

function alDescargar() {
  const boton = document.getElementById("btnDescargar");
  boton.classList.add("descargando");
  boton.querySelector(".btn-texto").textContent = "Tu descarga está empezando…";
  mostrarMensaje("Gracias por jugar BACKROOMS. No mires atrás.");
  setTimeout(function () {
    boton.classList.remove("descargando");
    boton.querySelector(".btn-texto").textContent = "Descargar Backrooms_Beta_0.3.rar";
  }, 4000);
}

// ---------- Teclas que se iluminan ----------

function nombreTecla(evento) {
  return evento.key.toLowerCase();
}

function presionarTecla(evento) {
  const tecla = document.querySelector('kbd[data-tecla="' + CSS.escape(nombreTecla(evento)) + '"]');
  if (tecla == null) {
    return;
  }
  const seccion = document.getElementById("controles").getBoundingClientRect();
  const seVe = seccion.top < window.innerHeight && seccion.bottom > 0;
  if (!seVe) {
    return;
  }
  if (evento.key === " " && evento.target === document.body) {
    evento.preventDefault();
  }
  tecla.classList.add("presionada");
}

function soltarTecla(evento) {
  const tecla = document.querySelector('kbd[data-tecla="' + CSS.escape(nombreTecla(evento)) + '"]');
  if (tecla != null) {
    tecla.classList.remove("presionada");
  }
}

// ---------- Opciones ----------

function cambiarMovimiento() {
  const apagado = document.body.classList.toggle("sin-movimiento");
  const boton = document.getElementById("btnMovimiento");
  boton.setAttribute("aria-pressed", apagado);
  if (apagado) {
    boton.textContent = "Activar animaciones";
    document.getElementById("fondoPortada").style.transform = "";
    document.querySelector(".portada-texto").style.transform = "";
  } else {
    boton.textContent = "Reducir animaciones";
  }
  try {
    localStorage.setItem("sinMovimiento", apagado ? "si" : "no");
  } catch (error) {
  }
}

function cargarMovimiento() {
  let guardado = null;
  try {
    guardado = localStorage.getItem("sinMovimiento");
  } catch (error) {
  }
  const sistemaPide = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (guardado === "si" || (guardado === null && sistemaPide)) {
    cambiarMovimiento();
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

// ---------- Conectar todo ----------

document.getElementById("btnMovimiento").addEventListener("click", cambiarMovimiento);
document.getElementById("btnCopiarHash").addEventListener("click", copiarHash);
document.getElementById("btnCerrarVisor").addEventListener("click", cerrarVisor);
document.getElementById("btnAnterior").addEventListener("click", function () { moverVisor(-1); });
document.getElementById("btnSiguiente").addEventListener("click", function () { moverVisor(1); });
document.getElementById("btnMenu").addEventListener("click", abrirMenu);
document.getElementById("btnDescargar").addEventListener("click", alDescargar);
document.getElementById("visor").addEventListener("click", function (evento) {
  if (evento.target.id === "visor") {
    cerrarVisor();
  }
});
document.getElementById("visor").addEventListener("touchstart", empezarToque, { passive: true });
document.getElementById("visor").addEventListener("touchend", terminarToque);

const enlacesMenu = document.querySelectorAll(".menu a");
for (let i = 0; i < enlacesMenu.length; i++) {
  enlacesMenu[i].addEventListener("click", cerrarMenu);
}

const filtros = document.querySelectorAll(".filtro");
for (let i = 0; i < filtros.length; i++) {
  filtros[i].addEventListener("click", elegirFiltro);
}

const ampliables = document.querySelectorAll("[data-ampliar]");
for (let i = 0; i < ampliables.length; i++) {
  ampliables[i].addEventListener("click", function () {
    abrirPorId(ampliables[i].dataset.ampliar);
  });
}

const botonesOnda = document.querySelectorAll(".btn, .filtro, .nivel");
for (let i = 0; i < botonesOnda.length; i++) {
  botonesOnda[i].addEventListener("click", crearOnda);
}

const tarjetas = document.querySelectorAll(".inclinar");
for (let i = 0; i < tarjetas.length; i++) {
  tarjetas[i].addEventListener("mousemove", inclinarTarjeta);
  tarjetas[i].addEventListener("mouseleave", soltarTarjeta);
}

document.addEventListener("keydown", function (evento) {
  if (document.getElementById("visor").classList.contains("oculto")) {
    presionarTecla(evento);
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
document.addEventListener("keyup", soltarTecla);
window.addEventListener("scroll", alBajar, { passive: true });
document.querySelector(".portada").addEventListener("mousemove", moverPortada);

cargarMovimiento();
crearGaleria("todas");
prepararRevelar();
alBajar();
document.body.classList.add("cargado");
