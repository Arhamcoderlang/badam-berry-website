// Cart Management
class Cart {
    constructor() {
        this.items = this.loadCart();
        this.updateCartCount();
    }

    loadCart() {
        const saved = localStorage.getItem('badam-berry-cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('badam-berry-cart', JSON.stringify(this.items));
        this.updateCartCount();
    }

    addItem(productId, quantity = 1) {
        const product = getProductById(productId);
        if (!product) return false;

        const existingItem = this.items.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        this.saveCart();
        this.showNotification(`${product.name} added to cart!`);
        return true;
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    clear() {
        this.items = [];
        this.saveCart();
    }

    getSubtotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getDeliveryCharge() {
        return this.getSubtotal() > 2000 ? 0 : 50; // Free delivery over 2000 BDT
    }

    getTotal() {
        return this.getSubtotal() + this.getDeliveryCharge();
    }

    updateCartCount() {
        const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
        const countElement = document.getElementById('cart-count');
        if (countElement) {
            countElement.textContent = totalItems;
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => notification.remove(), 3000);
    }
}

// Global cart instance
const cart = new Cart();

// Add to Cart Function
function addToCart(productId, quantity = 1) {
    if (quantity < 1) quantity = 1;
    cart.addItem(productId, quantity);
}

// Display Cart Page
function displayCart() {
    const container = document.getElementById('cart-items');
    const orderSummary = document.getElementById('order-summary');
    
    if (!container) return;

    if (cart.items.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Add some delicious products to get started!</p>
                <button class="btn btn-primary" onclick="window.location.href='shop.html'">Continue Shopping</button>
            </div>
        `;
        orderSummary.style.display = 'none';
        return;
    }

    container.innerHTML = cart.items.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='assets/images/placeholder.jpg'">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>৳${item.price}</p>
            </div>
            <div class="cart-item-quantity">
                <button onclick="updateItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <input type="number" value="${item.quantity}" min="1" onchange="updateItemQuantity(${item.id}, this.value)">
                <button onclick="updateItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-total">
                <p>৳${item.price * item.quantity}</p>
            </div>
            <button class="btn-remove" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    // Update order summary
    const subtotal = cart.getSubtotal();
    const delivery = cart.getDeliveryCharge();
    const total = cart.getTotal();

    orderSummary.innerHTML = `
        <div class="summary-row">
            <span>Subtotal:</span>
            <span>৳${subtotal}</span>
        </div>
        <div class="summary-row">
            <span>Delivery:</span>
            <span>${delivery === 0 ? 'FREE' : '৳' + delivery}</span>
        </div>
        <div class="summary-row total">
            <span>Total:</span>
            <span>৳${total}</span>
        </div>
        <button class="btn btn-primary" onclick="window.location.href='checkout.html'">Proceed to Checkout</button>
        <button class="btn btn-secondary" onclick="window.location.href='shop.html'">Continue Shopping</button>
    `;
}

function updateItemQuantity(productId, quantity) {
    quantity = parseInt(quantity);
    if (quantity <= 0) {
        removeFromCart(productId);
    } else {
        cart.updateQuantity(productId, quantity);
        displayCart();
    }
}

function removeFromCart(productId) {
    cart.removeItem(productId);
    displayCart();
}

// Add notification styles
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        animation: slideInRight 0.3s ease-out;
        z-index: 2000;
    }

    .empty-cart {
        text-align: center;
        padding: 3rem 1rem;
    }

    .cart-item {
        display: grid;
        grid-template-columns: 100px 1fr 150px 150px 100px;
        gap: 1rem;
        align-items: center;
        padding: 1.5rem;
        border: 1px solid #e8e8e8;
        border-radius: 8px;
        margin-bottom: 1rem;
        background: white;
    }

    .cart-item-image {
        width: 100px;
        height: 100px;
        object-fit: cover;
        border-radius: 6px;
    }

    .cart-item-quantity {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .cart-item-quantity button {
        padding: 6px 10px;
        border: 1px solid #ddd;
        border-radius: 4px;
        cursor: pointer;
        background: #f5f5f5;
    }

    .cart-item-quantity input {
        width: 60px;
        padding: 6px;
        border: 1px solid #ddd;
        border-radius: 4px;
        text-align: center;
    }

    .btn-remove {
        padding: 8px 16px;
        background-color: #e63946;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }

    @media (max-width: 768px) {
        .cart-item {
            grid-template-columns: 80px 1fr 30px;
        }
        .cart-item-quantity,
        .cart-item-total,
        .btn-remove {
            display: none;
        }
    }
`;
document.head.appendChild(style);
