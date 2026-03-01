// ============================================
// SHOPPING CART SYSTEM
// ============================================

const CART_STORAGE_KEY = 'bigsize_cart';

class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
    }

    loadCart() {
        const cart = localStorage.getItem(CART_STORAGE_KEY);
        return cart ? JSON.parse(cart) : [];
    }

    saveCart() {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
        this.updateCartUI();
    }

    addItem(product) {
        const existingItem = this.items.find(
            item => item.productId === product.productId && 
                     item.size === product.size && 
                     item.color === product.color
        );

        if (existingItem) {
            existingItem.quantity += product.quantity;
        } else {
            this.items.push(product);
        }

        this.saveCart();
        this.showCartNotification('Product added to cart!');
    }

    removeItem(productId, size, color) {
        this.items = this.items.filter(
            item => !(item.productId === productId && item.size === size && item.color === color)
        );
        this.saveCart();
    }

    updateQuantity(productId, size, color, quantity) {
        const item = this.items.find(
            item => item.productId === productId && item.size === size && item.color === color
        );
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    getCartTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    clearCart() {
        this.items = [];
        this.saveCart();
    }

    updateCartUI() {
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCount = document.getElementById('cart-count');
        const subtotalElement = document.getElementById('cart-subtotal');

        if (!cartItemsContainer) return;

        // Update cart count badge
        const count = this.getCartCount();
        if (cartCount) {
            cartCount.textContent = count;
            cartCount.style.display = count > 0 ? 'flex' : 'none';
        }

        // Clear existing items
        cartItemsContainer.innerHTML = '';

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
            if (subtotalElement) subtotalElement.textContent = '$0.00';
            return;
        }

        // Render cart items
        this.items.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-variant">${item.size} / ${item.color}</p>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn qty-minus" data-index="${index}">−</button>
                    <input type="number" class="qty-input" value="${item.quantity}" data-index="${index}" min="1">
                    <button class="qty-btn qty-plus" data-index="${index}">+</button>
                </div>
                <button class="cart-item-remove" data-index="${index}" title="Remove">×</button>
            `;
            cartItemsContainer.appendChild(itemElement);
        });

        // Update subtotal
        if (subtotalElement) {
            subtotalElement.textContent = '$' + this.getCartTotal().toFixed(2);
        }

        // Add event listeners to quantity buttons
        this.attachQuantityListeners();
        this.attachRemoveListeners();
    }

    attachQuantityListeners() {
        document.querySelectorAll('.qty-minus, .qty-plus, .qty-input').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleQuantityChange(e));
            btn.addEventListener('change', (e) => this.handleQuantityChange(e));
        });
    }

    attachRemoveListeners() {
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.target.dataset.index;
                const item = this.items[index];
                this.removeItem(item.productId, item.size, item.color);
            });
        });
    }

    handleQuantityChange(e) {
        const target = e.target;
        let index = target.dataset.index;

        if (!index && target.classList.contains('qty-input')) {
            index = target.dataset.index;
        }

        if (target.classList.contains('qty-minus')) {
            const currentQty = this.items[index].quantity;
            if (currentQty > 1) {
                this.updateQuantity(
                    this.items[index].productId,
                    this.items[index].size,
                    this.items[index].color,
                    currentQty - 1
                );
            }
        } else if (target.classList.contains('qty-plus')) {
            const currentQty = this.items[index].quantity;
            this.updateQuantity(
                this.items[index].productId,
                this.items[index].size,
                this.items[index].color,
                currentQty + 1
            );
        } else if (target.classList.contains('qty-input')) {
            const newQty = parseInt(target.value) || 1;
            this.updateQuantity(
                this.items[index].productId,
                this.items[index].size,
                this.items[index].color,
                newQty
            );
        }
    }

    showCartNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// Initialize cart globally
const cart = new ShoppingCart();

// ============================================
// CART SIDEBAR FUNCTIONALITY 
// ============================================


let scrollbarWidth = 0;
function getScrollbarWidth() {
    if (scrollbarWidth > 0) return scrollbarWidth;
    const outer = document.createElement('div');
    outer.style.visibility = 'hidden';
    outer.style.overflow = 'scroll';
    outer.style.position = 'absolute';
    outer.style.top = '-9999px';
    document.body.appendChild(outer);
    const inner = document.createElement('div');
    outer.appendChild(inner);
    scrollbarWidth = (outer.offsetWidth - inner.offsetWidth);
    document.body.removeChild(outer);
    return scrollbarWidth;
}


getScrollbarWidth();

document.addEventListener('DOMContentLoaded', function() {
    initCartSidebar();
    initCartButtons();
});

function initCartSidebar() {
    const cartBtn = document.querySelector('[title="Cart"]');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartClose = document.getElementById('cart-close');

    if (cartBtn) {
        cartBtn.addEventListener('click', toggleCartSidebar);
    }

    if (cartClose) {
        cartClose.addEventListener('click', closeCartSidebar);
    }

    
    if (cartSidebar) {
        cartSidebar.addEventListener('click', (e) => {
            if (e.target === cartSidebar) {
                closeCartSidebar();
            }
        });
    }

    
    cart.updateCartUI();
}

function toggleCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (!cartSidebar) return;

    const isOpening = !cartSidebar.classList.contains('open');

    cartSidebar.classList.toggle('open');

    if (isOpening) {
        
        document.body.style.overflow = 'hidden';
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        document.documentElement.style.overflow = 'hidden'; 
    } else {
        
        document.body.style.overflow = '';
        document.body.style.paddingRight = '0px';
        document.documentElement.style.overflow = '';
    }
}

function closeCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (!cartSidebar) return;

    cartSidebar.classList.remove('open');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '0px';
    document.documentElement.style.overflow = '';
}

function initCartButtons() {
    const viewCartBtn = document.getElementById('view-cart-btn');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (viewCartBtn) {
        viewCartBtn.addEventListener('click', () => {
            // Implementation for view cart page if needed
            console.log('View cart');
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.items.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            window.location.href = 'checkout.html';
        });
    }
}