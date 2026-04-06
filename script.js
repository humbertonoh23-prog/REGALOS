let index = 0;
let slides;
let intervalo;

function empezar() {
  document.getElementById("inicio").style.display = "none";
  document.getElementById("carrusel").style.display = "block";

  slides = document.querySelectorAll(".slide");

  document.getElementById("musica").play().catch(() => {});

  actualizar();
  mover();
  crearCorazones();
}

function actualizar() {
  slides.forEach((img, i) => {
    let offset = i - index;

    let scale = offset === 0 ? 1 : 0.6;
    let x = offset * 120;
    let z = offset === 0 ? 200 : -100;
    let opacity = Math.abs(offset) > 3 ? 0 : 1;

    img.style.transform = `
      translate(-50%, -50%)
      translateX(${x}px)
      translateZ(${z}px)
      scale(${scale})
    `;
    img.style.opacity = opacity;
  });
}

function mover() {
  intervalo = setInterval(() => {
    index++;

    if (index === slides.length - 1) {
      clearInterval(intervalo);
      document.getElementById("btnFinal").classList.remove("oculto");
    }

    actualizar();
  }, 2000);
}

function mostrarCarta() {
  document.getElementById("carta").classList.remove("oculto");
}

function reiniciar() {
  location.reload();
}

/* ❤️ CORAZONES ❤️ */
function crearCorazones() {
  setInterval(() => {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerHTML = "❤️";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = (Math.random() * 20 + 10) + "px";
    corazon.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.getElementById("corazones").appendChild(corazon);

    setTimeout(() => {
      corazon.remove();
    }, 5000);

  }, 300);
}