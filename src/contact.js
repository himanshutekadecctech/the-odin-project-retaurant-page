export default function loadContact() {
  const content = document.querySelector("#content");

  const page = document.createElement("div");
  page.classList.add("page");

  const heading = document.createElement("h2");
  heading.textContent = "Contact";

  const address = document.createElement("p");
  address.textContent = "24 Bifrost Lane, Asgard Heights";

  const phone = document.createElement("p");
  phone.textContent = "Phone: (555) 010-2024";

  const email = document.createElement("p");
  email.textContent = "Email: hello@thehungryodin.test";

  page.append(heading, address, phone, email);
  content.appendChild(page);
}
