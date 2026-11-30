/**
 * College Canteen Food Ordering Website
 * Core JavaScript Logic
 * 
 * Features:
 * - Dynamic Food Item Rendering (8 items)
 * - Add items to Cart
 * - Increment / Decrement item quantities
 * - Remove individual items from Cart
 * - Clear all items from Cart
 * - Automatic real-time Total Bill calculation with discount
 * - Persistent cart using localStorage
 */

// 1. Food Items Data (At least 5 food items with images, names, and prices)
const foodItems = [
  {
    id: 1,
    name: "Crispy Samosa (2 pcs)",
    category: "Snacks",
    price: 30,
    description: "Golden fried pastry stuffed with spiced potatoes and peas.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Special Veg Burger",
    category: "Fast Food",
    price: 60,
    description: "Crispy herb potato patty topped with lettuce, mayo & cheese.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Masala Dosa",
    category: "South Indian",
    price: 70,
    description: "Crispy fermented crepe filled with spiced potato masala and chutneys.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    name: "Paneer Tikka Roll",
    category: "Wraps",
    price: 80,
    description: "Char-grilled cottage cheese wrapped in fresh flatbread with mint sauce.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    name: "Peri Peri French Fries",
    category: "Snacks",
    price: 50,
    description: "Hot, crispy potato fingers dusted with zesty peri-peri seasoning.",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    name: "Chilled Cold Coffee",
    category: "Beverages",
    price: 45,
    description: "Rich blended brew with creamy milk, chocolate drizzle, and ice.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 7,
    name: "Veg Hakka Noodles",
    category: "Chinese",
    price: 75,
    description: "Wok-tossed noodles with crunchy vegetables, soy & garlic sauce.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 8,
    name: "Chole Bhature (2 pcs)",
    category: "North Indian",
    price: 85,
    description: "Spicy chickpea curry paired with deep-fried fluffy bhature bread.",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=500&q=80"
  }
];

// 2. Application State: Cart array
// Load saved cart from localStorage if present
let cart = JSON.parse(localStorage.getItem("campus_canteen_cart")) || [];

// 3. DOM Elements Cache
const foodGrid = document.getElementById("food-grid");
const cartItemsContainer = document.getElementById("cart-items-container");
const subtotalElement = document.getElementById("subtotal-amount");
const discountElement = document.getElementById("discount-amount");
const totalBillElement = document.getElementById("total-bill");
const cartBadge = document.getElementById("cart-counter-badge");
const clearCartBtn = document.getElementById("clear-cart-btn");
const orderNowBtn = document.getElementById("order-now-btn");
const toast = document.getElementById("toast");

/**
 * Render all available food items to the DOM
 */
function renderFoodMenu() {
  foodGrid.innerHTML = "";

  foodItems.forEach((food) => {
    const card = document.createElement("div");
    card.className = "food-card";

    card.innerHTML = `
      <div class="food-image-wrapper">
        <img 
          src="${food.image}" 
          alt="${food.name}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80'"
        />
        <span class="food-category-tag">${food.category}</span>
      </div>
      <div class="food-details">
        <h3 class="food-name">${food.name}</h3>
        <p class="food-description">${food.description}</p>
        <div class="food-footer">
          <span class="food-price">₹${food.price.toFixed(2)}</span>
          <button class="btn-add-cart" onclick="addToCart(${food.id})">
            + Add to Cart
          </button>
        </div>
      </div>
    `;

    foodGrid.appendChild(card);
  });
}

/**
 * Add a food item to the cart
 * @param {number} itemId - The ID of the food item to add
 */
function addToCart(itemId) {
  const food = foodItems.find((item) => item.id === itemId);
  if (!food) return;

  const existingCartItem = cart.find((item) => item.id === itemId);

  if (existingCartItem) {
    existingCartItem.quantity += 1;
  } else {
    cart.push({
      id: food.id,
      name: food.name,
      price: food.price,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`Added "${food.name}" to cart!`);
}

/**
 * Remove an item completely from the cart
 * @param {number} itemId - The ID of the item to remove
 */
function removeFromCart(itemId) {
  const itemToRemove = cart.find((item) => item.id === itemId);
  cart = cart.filter((item) => item.id !== itemId);
  
  saveCart();
  updateCartUI();
  
  if (itemToRemove) {
    showToast(`Removed "${itemToRemove.name}" from cart.`);
  }
}

/**
 * Update quantity of an item (+1 or -1)
 * @param {number} itemId - The ID of the item
 * @param {number} change - +1 or -1
 */
function updateQuantity(itemId, change) {
  const cartItem = cart.find((item) => item.id === itemId);
  if (!cartItem) return;

  cartItem.quantity += change;

  if (cartItem.quantity <= 0) {
    removeFromCart(itemId);
  } else {
    saveCart();
    updateCartUI();
  }
}

/**
 * Clear all items from the cart
 */
function clearCart() {
  if (cart.length === 0) return;

  const confirmed = confirm("Are you sure you want to clear all items from your cart?");
  if (confirmed) {
    cart = [];
    saveCart();
    updateCartUI();
    showToast("Cart has been cleared.");
  }
}

/**
 * Calculate total bill, discounts, and item count
 */
function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountRate = 0.05; // 5% student discount
  const discount = subtotal * discountRate;
  const total = subtotal > 0 ? subtotal - discount : 0;
  const totalCount = cart.reduce((count, item) => count + item.quantity, 0);

  return { subtotal, discount, total, totalCount };
}

/**
 * Update the Cart DOM and Bill Display
 */
function updateCartUI() {
  // If cart is empty
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-message">
        <span>🛒</span>
        <p>Your cart is empty.</p>
        <small>Select delicious items from the menu!</small>
      </div>
    `;

    subtotalElement.textContent = "₹0.00";
    discountElement.textContent = "-₹0.00";
    totalBillElement.textContent = "₹0.00";
    cartBadge.textContent = "0";

    clearCartBtn.disabled = true;
    orderNowBtn.disabled = true;
    return;
  }

  // Populate cart items
  cartItemsContainer.innerHTML = "";
  cart.forEach((item) => {
    const itemSubtotal = item.price * item.quantity;
    const cartItemRow = document.createElement("div");
    cartItemRow.className = "cart-item";

    cartItemRow.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-unit-price">₹${item.price.toFixed(2)} each</div>
      </div>
      <div class="cart-quantity-controls">
        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)" title="Decrease">-</button>
        <span class="qty-text">${item.quantity}</span>
        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)" title="Increase">+</button>
      </div>
      <div class="cart-item-subtotal">₹${itemSubtotal.toFixed(2)}</div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove item">
        ✖
      </button>
    `;

    cartItemsContainer.appendChild(cartItemRow);
  });

  // Calculate & Display Totals
  const { subtotal, discount, total, totalCount } = calculateTotals();

  subtotalElement.textContent = `₹${subtotal.toFixed(2)}`;
  discountElement.textContent = `-₹${discount.toFixed(2)}`;
  totalBillElement.textContent = `₹${total.toFixed(2)}`;
  cartBadge.textContent = totalCount;

  clearCartBtn.disabled = false;
  orderNowBtn.disabled = false;
}

/**
 * Save cart state to browser localStorage
 */
function saveCart() {
  localStorage.setItem("campus_canteen_cart", JSON.stringify(cart));
}

/**
 * Display toast message banner
 * @param {string} message - Message text to display
 */
let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/**
 * Handle Order Simulation
 */
function handlePlaceOrder() {
  if (cart.length === 0) return;

  const { total } = calculateTotals();
  alert(`🎉 Order Placed Successfully!\nTotal Bill Amount: ₹${total.toFixed(2)}\nPlease show your order token at the canteen counter.`);

  // Reset cart after ordering
  cart = [];
  saveCart();
  updateCartUI();
}

// 4. Initialize on Page Load
document.addEventListener("DOMContentLoaded", () => {
  renderFoodMenu();
  updateCartUI();
});
