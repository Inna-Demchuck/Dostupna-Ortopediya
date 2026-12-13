import { items } from "./data.js";

const itemsList = document.querySelector(".items-list");
const previewPanel = document.querySelector("#previewPanel");

itemsList.addEventListener("click", onClickItemCard);

function onClickItemCard(e) {
   const selectedCard = e.target.closest(".item-card");
   if (!selectedCard) {
      return;
   }
   const cardId = Number(selectedCard.dataset.id);
   const selectedItem = items.find((item) => cardId === item.id);

   const imageCard = `
   <div class="preview-card">
         <img src="${selectedItem.image}" alt="${selectedItem.title}" class="preview-image"/>
         <div class="preview-info">
            <h3 class="preview-title">${selectedItem.title}</h3>
            <div class="preview-contacts">
               <p class="preview-author">👤 ${selectedItem.contactName}</p>
               <a href="tel:${selectedItem.contactPhone}" class="preview-phone">📞 ${selectedItem.contactPhone}</a>
            </div>
         </div>
      </div>`;

   previewPanel.innerHTML = imageCard;
}
