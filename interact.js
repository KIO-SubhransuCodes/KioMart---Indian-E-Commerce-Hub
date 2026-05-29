const products = [
    { id: 1, name: "Wireless Headphones", price: 2499.00, category: "Electronics", rating: 4.5, description: "High-quality noise-canceling over-ear wireless headphones.", image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
    { id: 2, name: "Minimalist Leather Watch", price: 3499.00, category: "Accessories", rating: 4.8, description: "Sleek, modern design watch with a genuine leather strap.", image_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" },
    { id: 3, name: "Classic Cotton Hoodie", price: 1299.00, category: "Apparel", rating: 4.2, description: "Comfortable, premium blend regular-fit pullover hoodie.", image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80" },
    { id: 4, name: "Mechanical Gaming Keyboard", price: 4199.00, category: "Electronics", rating: 4.6, description: "Tactile RGB backlit mechanical keyboard with blue switches.", image_url: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&q=80" },
    { id: 5, name: "Ergonomic Backpack", price: 1899.00, category: "Accessories", rating: 4.0, description: "Water-resistant commuter laptop backpack with USB port.", image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80" },
    { id: 6, name: "Athletic Running Shoes", price: 2999.00, category: "Apparel", rating: 4.7, description: "Lightweight breathable sports sneakers for optimum performance.", image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80" },
    { id: 7, name: "Stainless Steel Water Bottle", price: 799.00, category: "Home & Kitchen", rating: 4.3, description: "Double-walled vacuum insulated flask keeping drinks cold for 24 hours.", image_url: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80" },
    { id: 8, name: "Smart Fitness Band", price: 2199.00, category: "Electronics", rating: 4.1, description: "Waterproof fitness tracker tracking heart rate, steps, and sleep depth.", image_url: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80" },
    { id: 9, name: "Non-Stick Frying Pan", price: 1499.00, category: "Home & Kitchen", rating: 4.5, description: "Durable PFOA-free non-stick structural pan suited for induction tops.", image_url: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500&q=80" },
    { id: 10, name: "Roasted Almond Pack (500g)", price: 549.00, category: "Groceries", rating: 4.7, description: "Crisp California almonds lightly salted and freshly packed.", image_url: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&q=80" },
    { id: 11, name: "Aviator Sunglasses", price: 999.00, category: "Accessories", rating: 4.2, description: "Classic metal framed protection glasses with polarized dark lenses.", image_url: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80" }
];

let cart = JSON.parse(localStorage.getItem('kiomart_cart')) || [];

const productGrid = document.getElementById('product-grid');
const noProductsMsg = document.getElementById('no-products-msg');
const searchInput = document.getElementById('search-input');
const searchInputMobile = document.getElementById('search-input-mobile');
const categoryFilter = document.getElementById('category-filter');
const sortSelect = document.getElementById('sort-select');

const cartWrapper = document.getElementById('cart-sidebar-wrapper');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCount = document.getElementById('cart-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTax = document.getElementById('cart-tax');
const cartShipping = document.getElementById('cart-shipping');
const cartTotal = document.getElementById('cart-total');

const checkoutModal = document.getElementById('checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const upiDetailsField = document.getElementById('upi-details-field');
const cardDetailsFields = document.getElementById('card-details-fields');

function renderProducts() {
    const query = searchInput.value.toLowerCase() || searchInputMobile.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const currentSort = sortSelect.value;

    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (currentSort === 'price-low-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high-low') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        productGrid.innerHTML = '';
        noProductsMsg.classList.remove('hidden');
        return;
    }
    noProductsMsg.classList.add('hidden');

    productGrid.innerHTML = filtered.map(product => `
        <div class="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition duration-200 flex flex-col">
            <img src="${product.image_url}" alt="${product.name}" class="w-full h-48 object-cover">
            <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-xs font-semibold px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-700">${product.category}</span>
                        <span class="text-sm font-medium text-amber-500 flex items-center">
                            ★ ${product.rating.toFixed(1)}
                        </span>
                    </div>
                    <h3 class="text-lg font-bold text-gray-900 mb-1">${product.name}</h3>
                    <p class="text-gray-500 text-sm line-clamp-2 mb-4">${product.description}</p>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-gray-50">
                    <span class="text-xl font-extrabold text-gray-900">₹${product.price.toFixed(2)}</span>
                    <button onclick="addToCart(${product.id})" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded transition duration-150">
                        Add to Basket
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

[searchInput, searchInputMobile, categoryFilter, sortSelect].forEach(element => {
    element.addEventListener('input', renderProducts);
});

function saveCartState() {
    localStorage.setItem('kiomart_cart', JSON.stringify(cart));
    renderCart();
}

window.addToCart = function(productId) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const targetProduct = products.find(p => p.id === productId);
        cart.push({ ...targetProduct, quantity: 1 });
    }
    saveCartState();
    openCart();
};

window.updateQuantity = function(productId, modifier) {
    const targetItem = cart.find(item => item.id === productId);
    if (!targetItem) return;

    targetItem.quantity += modifier;
    if (targetItem.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }
    saveCartState();
};

window.removeCartItem = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartState();
};

function renderCart() {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    if (totalItems > 0) {
        cartCount.innerText = totalItems;
        cartCount.classList.remove('hidden');
    } else {
        cartCount.classList.add('hidden');
    }

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-12 text-gray-400">
                <p class="mb-2">Your basket is completely empty</p>
            </div>
        `;
        cartSubtotal.innerText = "₹0.00";
        cartTax.innerText = "₹0.00";
        cartShipping.innerText = "₹0.00";
        cartTotal.innerText = "₹0.00";
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="flex items-center gap-4 py-3 border-b border-gray-100">
            <img src="${item.image_url}" class="w-16 h-16 object-cover rounded-md flex-shrink-0 bg-gray-100">
            <div class="flex-1">
                <h4 class="font-medium text-gray-900 text-sm line-clamp-1">${item.name}</h4>
                <p class="text-gray-500 text-xs">₹${item.price.toFixed(2)} each</p>
                <div class="flex items-center justify-between mt-2">
                    <div class="flex items-center border border-gray-200 rounded">
                        <button onclick="updateQuantity(${item.id}, -1)" class="px-2 py-0.5 text-gray-500 hover:bg-gray-100">-</button>
                        <span class="px-3 text-sm text-gray-700">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="px-2 py-0.5 text-gray-500 hover:bg-gray-100">+</button>
                    </div>
                    <button onclick="removeCartItem(${item.id})" class="text-xs text-red-500 hover:underline">Remove</button>
                </div>
            </div>
            <span class="font-semibold text-gray-900 text-sm">₹${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.18; 
    const shipping = subtotal > 1499 || subtotal === 0 ? 0 : 79.00; 
    const grandTotal = subtotal + tax + shipping;

    cartSubtotal.innerText = `₹${subtotal.toFixed(2)}`;
    cartTax.innerText = `₹${tax.toFixed(2)}`;
    cartShipping.innerText = shipping === 0 ? "FREE" : `₹${shipping.toFixed(2)}`;
    cartTotal.innerText = `₹${grandTotal.toFixed(2)}`;
}

function openCart() {
    cartWrapper.classList.remove('hidden');
    setTimeout(() => {
        cartSidebar.classList.remove('translate-x-full');
    }, 10);
}

function closeCart() {
    cartSidebar.classList.add('translate-x-full');
    setTimeout(() => {
        cartWrapper.classList.add('hidden');
    }, 300);
}

document.getElementById('cart-toggle-btn').addEventListener('click', openCart);
document.getElementById('cart-close-btn').addEventListener('click', closeCart);
document.getElementById('cart-overlay').addEventListener('click', closeCart);

function toggleModal(open = true) {
    if (open) {
        checkoutModal.classList.remove('hidden');
    } else {
        checkoutModal.classList.add('hidden');
        document.getElementById('card-error').classList.add('hidden');
        document.getElementById('upi-error').classList.add('hidden');
        checkoutForm.reset();
        updatePaymentFields();
    }
}

function updatePaymentFields() {
    const chosenMethod = document.querySelector('input[name="payment-method"]:checked').value;
    
    upiDetailsField.classList.add('hidden');
    cardDetailsFields.classList.add('hidden');
    document.getElementById('form-upi').removeAttribute('required');
    document.getElementById('form-card').removeAttribute('required');

    if (chosenMethod === 'upi') {
        upiDetailsField.classList.remove('hidden');
        document.getElementById('form-upi').setAttribute('required', 'true');
    } else if (chosenMethod === 'card') {
        cardDetailsFields.classList.remove('hidden');
        document.getElementById('form-card').setAttribute('required', 'true');
    }
}

document.querySelectorAll('input[name="payment-method"]').forEach(radio => {
    radio.addEventListener('change', updatePaymentFields);
});

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your basket is empty. Add items before checking out.");
        return;
    }
    closeCart();
    toggleModal(true);
});

document.getElementById('modal-close-btn').addEventListener('click', () => toggleModal(false));
document.getElementById('modal-overlay').addEventListener('click', () => toggleModal(false));

checkoutForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    let displayMethodName = "Cash on Delivery";

    if (paymentMethod === 'upi') {
        const upiInput = document.getElementById('form-upi').value.trim();
        const upiError = document.getElementById('upi-error');
        const isUpiValid = /^[a-zA-Z0-9.\-_]+@[a-zA-Z0-9.\-_]+$/.test(upiInput);
        
        if (!isUpiValid) {
            upiError.classList.remove('hidden');
            return;
        }
        upiError.classList.add('hidden');
        displayMethodName = `UPI (${upiInput})`;
    } else if (paymentMethod === 'card') {
        const cardInput = document.getElementById('form-card').value.trim();
        const cardError = document.getElementById('card-error');
        const isCardValid = /^\d{16}$/.test(cardInput);

        if (!isCardValid) {
            cardError.classList.remove('hidden');
            return;
        }
        cardError.classList.add('hidden');
        displayMethodName = `Card ending in ${cardInput.slice(-4)}`;
    }

    alert(`🎉 Order Placed Successfully at Kio-Mart!\nThank you, ${document.getElementById('form-name').value}!\nPayment Mode: ${displayMethodName}\nConfirmation summary sent to ${document.getElementById('form-email').value}.`);
    
    cart = [];
    saveCartState();
    toggleModal(false);
});

renderProducts();
renderCart();