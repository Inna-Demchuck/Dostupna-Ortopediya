import { renderItems } from "./script.js";
import { items } from "./data.js";

const filterButtons = document.querySelectorAll(".filters-btn");

filterButtons.forEach(function (button) {
   button.addEventListener("click", onClickFilterButton);
});

function onClickFilterButton(e) {
   const selectedBtn = e.currentTarget;
   const selectedType = selectedBtn.dataset.type;

   filterButtons.forEach((button) => {
      button.classList.remove("active");
   });
   selectedBtn.classList.add("active");

   if (selectedType === "all") {
      renderItems(items);
   } else {
      const filteredItems = items.filter(
         (item) => item.dealType === selectedType,
      );
      renderItems(filteredItems);
   }
}
