import { items } from "./data.js";
import "./filters.js";

const itemsListContainer = document.getElementById("itemsList");

export function renderItems(items) {
   itemsListContainer.innerHTML = "";

   items.forEach((item) => {
      const cardHTML = `
      <article class="item-card">
        <div class="item-card-top">
          <h3 class="item-title">${item.title}</h3>
          <span class="badge badge-${item.dealType}">${item.dealLabel}</span>
        </div>
        <p class="item-desc">${item.description}</p>
        <div class="item-bottom">
          <span class="item-price">${item.price}</span>
          <span class="item-address">📍 ${item.address}</span>
        </div>
      </article>
    `;

      itemsListContainer.insertAdjacentHTML("beforeend", cardHTML);
   });
}

renderItems(items);
