import { items } from "./data.js";
// 2. Знаходимо контейнер у HTML, куди будемо вставляти картки
const itemsListContainer = document.getElementById("itemsList");

// 3. Функція, яка малює (рендерить) переданий масив карток на сторінці
function renderItems(itemsArray) {
   // Очищаємо контейнер перед новим малюванням, щоб картки не дублювалися
   itemsListContainer.innerHTML = "";

   // Проходимо по кожному об'єкту в масиві
   itemsArray.forEach((item) => {
      // Формуємо HTML-розмітку однієї картки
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

      // Додаємо картку всередину контейнера
      itemsListContainer.insertAdjacentHTML("beforeend", cardHTML);
   });
}

// 4. Викликаємо функцію при завантаженні сторінки
renderItems(items);
