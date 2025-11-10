// Mostrar/ocultar menú hamburguesa
const menuIcon = document.getElementById("menu-icon");
const menu = document.getElementById("menu");

menuIcon.addEventListener("click", () => {
    menu.classList.toggle("show");
});

// Asegurar que al recargar se abra siempre la página de inicio
if (window.location.pathname.endsWith("/") || window.location.pathname.endsWith("/agencia-bolivia/")) {
    window.location.href = "index.html";
}
