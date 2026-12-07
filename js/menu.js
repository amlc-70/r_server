/*
  Plugin de Apoyo JS — Lógica de el Menú, Vanilla JS (HamiltonLopez2012)
  Copyright (C) 2026 Hamilton (hmld / HamiltonLopez2012)

  This program is free software: you can redistribute it and/or modify
  it under the terms of the GNU General Public License as published by
  the Free Software Foundation, either version 3 of the License, or
  (at your option) any later version.

  This program is distributed in the hope that it will be useful,
  but WITHOUT ANY WARRANTY; without even the implied warranty of
  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
  GNU General Public License for more details.

  You should have received a copy of the GNU General Public License
  along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

function toggleMenu() {
    const isOpen = menu.classList.toggle("active");

    btnMenu.setAttribute("aria-expanded", String(isOpen));
    btnMenu.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );
}

function closeMenu() {
    menu.classList.remove("active");
    btnMenu.setAttribute("aria-expanded", "false");
    btnMenu.setAttribute("aria-label", "Abrir menú");
}

btnMenu.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenu();
});

document.addEventListener("click", (event) => {
    if (
        menu.classList.contains("active") &&
        !menu.contains(event.target) &&
        !btnMenu.contains(event.target)
    ) {
        closeMenu();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("active")) {
        closeMenu();
        btnMenu.focus();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});