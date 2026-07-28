export default function loadMenu() {
  const content = document.querySelector("#content");

  const page = document.createElement("div");
  page.classList.add("page");

  const heading = document.createElement("h2");
  heading.textContent = "Menu";

  const items = [
    ["Odin's Breakfast", "Eggs, sausage, beans and toast", "$9"],
    ["Valhalla Burger", "Beef patty, cheddar, pickles, fries", "$12"],
    ["Yggdrasil Salad", "Greens, walnuts, apple, blue cheese", "$8"],
    ["Mead Cake", "Honey sponge with cream", "$6"],
  ];

  const list = document.createElement("ul");

  items.forEach(([name, description, price]) => {
    const item = document.createElement("li");

    const itemName = document.createElement("h3");
    itemName.textContent = `${name} — ${price}`;

    const itemDescription = document.createElement("p");
    itemDescription.textContent = description;

    item.append(itemName, itemDescription);
    list.appendChild(item);
  });

  page.append(heading, list);
  content.appendChild(page);
}
