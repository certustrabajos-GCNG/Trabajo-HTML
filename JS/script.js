document.addEventListener("DOMContentLoaded", () => {
  // Mostrar fecha actual
const fechaElemento = document.createElement("div");
fechaElemento.className = "fecha"; // <- importante
const fecha = new Date();
const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
fechaElemento.textContent = fecha.toLocaleDateString('es-ES', opciones);
document.body.prepend(fechaElemento);

  // Modo oscuro
  const boton = document.createElement("button");
  boton.textContent = "🌙";
  boton.style.position = "fixed";
  boton.style.bottom = "20px";
  boton.style.right = "20px";
  boton.style.padding = "8px 12px";
  boton.style.borderRadius = "5px";
  boton.style.border = "none";
  boton.style.cursor = "pointer";
  boton.style.background = "#111";
  boton.style.color = "white";
  document.body.appendChild(boton);

  boton.addEventListener("click", () => {
    document.body.classList.toggle("oscuro");
    if (document.body.classList.contains("oscuro")) {
      boton.textContent = "☀️";
      document.body.style.background = "#111";
      document.body.style.color = "#eee";
    } else {
      boton.textContent = "🌙";
      document.body.style.background = "#fff";
      document.body.style.color = "#111";
    }
  });

  // Efecto de aparición
  const articulos = document.querySelectorAll("article, section");
  articulos.forEach(el => {
    el.style.opacity = 0;
    el.style.transition = "opacity 1s ease";
    setTimeout(() => el.style.opacity = 1, 300);
  });
});