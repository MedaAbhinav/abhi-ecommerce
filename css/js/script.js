// 🔥 LOAD CART FROM STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ✅ ADD TO CART
function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

// ✅ LOAD CART DATA
function loadCart() {
  let table = document.getElementById("cart-items");
  let total = 0;

  // If not on cart page → stop
  if (!table) return;

  // Clear old data
  table.innerHTML = "";

  // Loop items
  cart.forEach((item, index) => {
    total += item.price;

    table.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price}</td>
        <td>
          <button onclick="removeItem(${index})">X</button>
        </td>
      </tr>
    `;
  });

  // Update total
  document.getElementById("total").innerText = "Total: $" + total;
}

// ✅ REMOVE ITEM
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart(); // refresh
}

// ✅ AUTO LOAD
loadCart();