/* ==========================================
   MUESTRA DISEÑO WEB - SEGUNDO CUATRIMESTRE 2026
   ========================================== */

// LISTA DE PROYECTOS

let paginas = [

  {
    nombre: "Ropa de Trabajo",
    captura: "Captura de Pantalla 2026-11-29 a la(s) 15.13.15.png",
    link: "https://gastronomicamente.github.io/ropadetrabajo/"
  },

  {
    nombre: "Proyecto Web Lab",
    captura: "Captura de Pantalla 2026-11-29 a la(s) 15.18.49.png",
    link: "https://codeprojects.org/projects/weblab/88621b86-a85b-4007-940b-617dd39d8874/"
  },

  {
    nombre: "Joyería Richard",
    captura: "capturas/proyecto3.jpg",
    link: "https://Giuliodoroanamaria-dot.github.io/JOYERIA-Y-RELOJERIA-RICHARD/"
  },

  {
    nombre: "Poio Vegano",
    captura: "Captura de Pantalla 2026-11-29 a la(s) 15.21.26.png",
    link: "https://wnovas-lab.github.io/Poio_Vegano/"
  },

  {
    nombre: "Jardines",
    captura: "Captura de Pantalla 2026-11-30 a la(s) 21.45.58.png",
    link: "https://silvia-caeiro.github.io/jardines.github.io/"
  },

  {
    nombre: "Energia Positiva",
    captura: "Captura de Pantalla 2026-11-29 a la(s) 15.26.39.png",
    link: "https://studio.code.org/projects/weblab2/d0bbf190-5962-435e-a951-77e39777fd94"
  },

  {
    nombre: "Enlazadas con arte",
    captura: "2026-12-01 09_25_05-Pagina Adriana - Web Lab - CodeAI.png",
    link: "https://studio.code.org/projects/weblab2/62a6a342-e40f-4d88-892e-f6fe5a454602"
  },
  {
    nombre: "Materia SUR",
    captura: "Captura de Pantalla 2026-11-30 a la(s) 20.59.01.png",
    link: "https://oyarvideconsuelo-a11y.github.io/materiasur/index.html"
  },
  {
      nombre:"GGTEX",
      captura:"ggtex.jpg",
      link:"https://studio.code.org/us/es/projects/weblab2/23f007fa-da8b-4063-8039-3e629ba0ed70"
  },
  {
    nombre: "Mejores procesadores y GPUS para AI",
    captura: "carlos.jpg",
    link: "https://studio.code.org/us/es/projects/weblab2/817cc4f2-acca-4316-8332-20218ebe21e1"
  }

];

// VARIABLES

let indice = 0;
let imagenActual;
let imagenNueva;

let fade = 255;
let cambiando = false;

let tiempoCambio = 10000;
let ultimoCambio = 0;

let particulas = [];

let rotacionActiva = true;

let canvas;


// SETUP

function setup() {

  canvas = createCanvas(windowWidth, windowHeight);

  canvas.parent("canvasContainer");

  imageMode(CENTER);

  cargarImagen(indice);

  // Crear partículas

  for (let i = 0; i < 130; i++) {

    particulas.push({
      x: random(width),
      y: random(height),
      tam: random(1, 3),
      velocidad: random(0.2, 1.2),
      brillo: random(100, 255)
    });

  }

  // Crear botones

  crearBotones();

  ultimoCambio = millis();

}


// CARGAR IMAGEN

function cargarImagen(numero) {

  loadImage(
    paginas[numero].captura,

    function(imagen) {

      imagenNueva = imagen;
      imagenActual = imagen;
      fade = 0;
      cambiando = true;

    },

    function() {

      console.log(
        "No se encontró la captura: " +
        paginas[numero].captura
      );

      imagenNueva = null;
      imagenActual = null;
      cambiando = false;

    }
  );

}


// BOTONES

function crearBotones() {

  let barra = document.getElementById("barraNav");

  barra.innerHTML = "";

  paginas.forEach((pagina, i) => {

    let boton = document.createElement("button");

    boton.textContent = pagina.nombre;

    boton.addEventListener("click", function() {

      // Abrir el sitio en una pestaña nueva
      if (pagina.link) {
        window.open(pagina.link, "_blank");
      }

      // Cambiar la captura que se muestra
      cambiarProyecto(i);

    });

    boton.id = "boton" + i;

    barra.appendChild(boton);

  });

  actualizarBotones();

}


// CAMBIAR PROYECTO

function cambiarProyecto(nuevoIndice) {

  if (nuevoIndice === indice && imagenActual) {
    return;
  }

  indice = nuevoIndice;

  cargarImagen(indice);

  ultimoCambio = millis();

  actualizarBotones();

  actualizarIndicador();

}


// ROTACIÓN AUTOMÁTICA

function cambiarPagina() {

  indice = (indice + 1) % paginas.length;

  cargarImagen(indice);

  actualizarBotones();

  actualizarIndicador();

}


// ACTUALIZAR BOTONES

function actualizarBotones() {

  paginas.forEach((pagina, i) => {

    let boton = document.getElementById("boton" + i);

    if (boton) {

      if (i === indice) {
        boton.classList.add("activo");
      } else {
        boton.classList.remove("activo");
      }

    }

  });

}


// INDICADOR

function actualizarIndicador() {

  let numero = document.getElementById("numeroProyecto");

  let total = document.getElementById("totalProyectos");

  numero.textContent = String(indice + 1).padStart(2, "0");

  total.textContent = String(paginas.length).padStart(2, "0");

}


// DRAW

function draw() {

  background(17, 17, 22);

  dibujarParticulas();

  dibujarImagen();

  // Rotación automática

  if (rotacionActiva && millis() - ultimoCambio > tiempoCambio) {

    cambiarPagina();

    ultimoCambio = millis();

  }

}


// PARTICULAS

function dibujarParticulas() {

  for (let p of particulas) {

    p.y -= p.velocidad;

    if (p.y < 0) {
      p.y = height;
      p.x = random(width);
    }

    noStroke();

    fill(201, 255, 53, p.brillo * 0.4);

    circle(p.x, p.y, p.tam);

  }

}


// IMAGEN

function dibujarImagen() {

  if (!imagenActual) {

    dibujarMensaje();

    return;

  }

  let margen = 80;

  let maxW = width - margen * 2;

  let maxH = height - margen * 2;

  let escala = min(
    maxW / imagenActual.width,
    maxH / imagenActual.height
  );

  let w = imagenActual.width * escala;

  let h = imagenActual.height * escala;

  tint(255, fade);

  image(
    imagenActual,
    width / 2,
    height / 2,
    w,
    h
  );

  noTint();

  // Fundido de entrada

  if (cambiando) {

    fade += 8;

    if (fade >= 255) {

      fade = 255;

      cambiando = false;

    }

  }

}


// MENSAJE CUANDO NO HAY CAPTURA

function dibujarMensaje() {

  push();

  textAlign(CENTER, CENTER);

  noStroke();

  fill(201, 255, 53);

  textSize(28);

  text(
    paginas[indice].nombre,
    width / 4,
    height / 4 - 30
  );

  fill(180);

  textSize(15);

  text(
    "Captura pendiente de incorporar",
    width / 2,
    height / 2 + 20
  );

  pop();

}


// RESIZE

function windowResized() {

  resizeCanvas(windowWidth, windowHeight);

  // Reubicar partículas

  for (let p of particulas) {

    p.x = random(width);

    p.y = random(height);

  }

}


// PAUSAR / REANUDAR

function mousePressed() {

  rotacionActiva = !rotacionActiva;

}

