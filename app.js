const $ = id => document.getElementById(id);

function show(view) {
  ["home", "history", "withdraw", "about"].forEach(name => {
    $(name + "View").classList.toggle("hidden", name !== view);
  });
  $("menu").classList.add("hidden");
  $("menuButton").setAttribute("aria-expanded", "false");
}

$("menuButton").addEventListener("click", () => {
  const open = $("menu").classList.toggle("hidden") === false;
  $("menuButton").setAttribute("aria-expanded", String(open));
});

$("menu").addEventListener("click", event => {
  const view = event.target.dataset.view;
  if (view) show(view);
});

// No se generan encuestas, puntos, saldos ni retiros ficticios.
// La interfaz permanece en modo no operativo hasta conectar un backend real.
$("balance").textContent = "No disponible";
