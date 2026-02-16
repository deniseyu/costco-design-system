/* ============================================
   COSTCO DESIGN SYSTEM — Interactive Components
   ============================================ */

const tagLabels = { deal: "Hot Deal", new: "New", member: "Members Only", organic: "Organic" };

let cardId = 0;
const quantities = {};

function renderCard(p) {
  const id = cardId++;
  quantities[id] = 0;
  return `
    <div class="product-card">
      <div class="product-img">${p.emoji}</div>
      <div class="product-info">
        <span class="product-tag tag-${p.tag}">${tagLabels[p.tag]}</span>
        <div class="product-name">${p.name}</div>
        <div class="product-unit">${p.unit}</div>
        <div class="product-price-row">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          ${p.old ? `<span class="product-old-price">$${p.old.toFixed(2)}</span>` : ""}
        </div>
      </div>
      <div class="product-actions" id="actions-${id}">
        <button class="product-add" onclick="event.stopPropagation(); changeQty(${id}, 1)">+</button>
      </div>
    </div>`;
}

function changeQty(id, delta) {
  quantities[id] = Math.max(0, quantities[id] + delta);
  const qty = quantities[id];
  const el = document.getElementById("actions-" + id);

  if (qty === 0) {
    el.innerHTML = `<button class="product-add" onclick="event.stopPropagation(); changeQty(${id}, 1)">+</button>`;
  } else {
    el.innerHTML = `
      <div class="qty-stepper">
        <button onclick="event.stopPropagation(); changeQty(${id}, -1)">&minus;</button>
        <span class="qty-value">${qty}</span>
        <button onclick="event.stopPropagation(); changeQty(${id}, 1)">+</button>
      </div>`;
  }

  updateCartTotal();
}

function updateCartTotal() {
  const total = Object.values(quantities).reduce((sum, q) => sum + q, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = total;
}
