export default function loadHome() {
  const content = document.querySelector("#content");

  const page = document.createElement("div");
  page.classList.add("page");

  const heading = document.createElement("h2");
  heading.textContent = "Welcome to The Hungry Odin";

  const text = document.createElement("p");
  text.textContent =
    "Hearty food, strong coffee and a warm fire. We have been serving the neighbourhood since 1998.";

  const hours = document.createElement("p");
  hours.textContent = "Open every day from 11am to 10pm.";

  page.append(heading, text, hours);
  content.appendChild(page);
}
