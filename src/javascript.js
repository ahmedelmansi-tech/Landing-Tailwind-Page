document.addEventListener("DOMContentLoaded", () => {
  let menu = document.getElementById("menu-btn");
  let listMenu = document.getElementById("menu-list");

  menu.addEventListener("click", () => {
    menu.classList.toggle("open");
    listMenu.classList.toggle("flex");
    listMenu.classList.toggle("hidden");
  });
});
