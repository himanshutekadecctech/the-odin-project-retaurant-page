import "./styles.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

const content = document.querySelector("#content");

function switchTab(loadTab) {
  content.textContent = "";
  loadTab();
}

document.querySelector("#home-btn").addEventListener("click", () => {
  switchTab(loadHome);
});

document.querySelector("#menu-btn").addEventListener("click", () => {
  switchTab(loadMenu);
});

document.querySelector("#contact-btn").addEventListener("click", () => {
  switchTab(loadContact);
});

// Initial page load
loadHome();
