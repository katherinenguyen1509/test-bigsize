// ============================================
// REVIEW PAGE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initReviewPage();
});

// ============================================
// INITIALIZE REVIEW PAGE
// ============================================

function initReviewPage() {
    loadCheckoutData();
    displayOrderSummary();
    attachReviewListeners();
}

// ============================================
// LOAD AND DISPLAY CHECKOUT DATA
// ============================================

function loadCheckoutData() {
    const checkoutData = sessionStorage.getItem('checkoutData');
    if (!checkoutData) {
        console.log('[v0] No checkout data found, redirecting to checkout');
        window.location.href = 'checkout.html';
        return;
    }

    const data = JSON.parse(checkoutData);
    console.log('[v0] Loaded checkout data:', data);

    // Display account email
    document.getElementById('review-email').textContent = data.email;

    // Display shipping address
    const addressText = `${data.address}, ${data.city}, ${data.state} ${data.zipcode}, ${data.country}`;
    document.getElementById('review-address').textContent = addressText;
    document.getElementById('review-phone').textContent = data.phone;

    // Display shipping method
    const shippingText = data.shipping === 'express' 
        ? 'Express Shipping - $15.00' 
        : 'Standard Shipping - FREE';
    document.getElementById('review-shipping').textContent = shippingText;
}

// ============================================
// DISPLAY ORDER SUMMARY
// ============================================

function displayOrderSummary() {
    const summaryItems = document.getElementById('summary-items');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryTotal = document.getElementById('summary-total');
    const summaryShipping = document.getElementById('summary-shipping');

    if (!cart || cart.items.length === 0) {
        summaryItems.innerHTML = '<p class="empty-summary">Your cart is empty</p>';
        return;
    }

    summaryItems.innerHTML = '';

    cart.items.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'summary-item';
        itemElement.innerHTML = `
            <div class="summary-item-info">
                <div class="summary-item-name">${item.name}</div>
                <div class="summary-item-variant">${item.size} / ${item.color}</div>
            </div>
            <div class="summary-item-qty">Qty: ${item.quantity}</div>
            <div class="summary-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        `;
        summaryItems.appendChild(itemElement);
    });

    const subtotal = cart.getCartTotal();
    summarySubtotal.textContent = '$' + subtotal.toFixed(2);

    // Get shipping cost from checkout data
    const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData'));
    const shippingCost = checkoutData.shipping === 'express' ? 15.00 : 0;
    const total = subtotal + shippingCost;

    summaryShipping.textContent = shippingCost === 0 ? 'FREE' : '$' + shippingCost.toFixed(2);
    summaryTotal.textContent = '$' + total.toFixed(2);
}

// ============================================
// REVIEW PAGE LISTENERS
// ============================================

function attachReviewListeners() {
    const payNowBtn = document.getElementById('pay-now-btn');
    const backToCheckoutBtn = document.getElementById('back-to-checkout');
    const paymentInputs = document.querySelectorAll('input[name="payment"]');

    if (payNowBtn) {
        payNowBtn.addEventListener('click', handlePaymentFlow);
    }

    if (backToCheckoutBtn) {
        backToCheckoutBtn.addEventListener('click', function() {
            window.location.href = 'checkout.html';
        });
    }

    // Payment method selection
    paymentInputs.forEach(input => {
        input.addEventListener('change', function() {
            console.log('[v0] Payment method selected:', this.value);
        });
    });
}

// ============================================
// HANDLE PAYMENT FLOW
// ============================================

function handlePaymentFlow() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    console.log('[v0] Processing payment with method:', selectedPayment);

    // Save payment method to sessionStorage
    sessionStorage.setItem('paymentMethod', selectedPayment);

    // Redirect to appropriate payment page
    if (selectedPayment === 'qr') {
        // Redirect to QR code payment page
        setTimeout(() => {
            window.location.href = 'payment-qr.html';
        }, 300);
    } else if (selectedPayment === 'cod') {
        // For COD, create order and show success page
        createOrderAndRedirect('COD');
    }
}

// ============================================
// CREATE ORDER
// ============================================

function createOrderAndRedirect(method) {
    const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData'));
    const cartItems = cart.items;
    const total = cart.getCartTotal();
    const shippingCost = checkoutData.shipping === 'express' ? 15.00 : 0;
    const finalTotal = total + shippingCost;

    // Create order object
    const order = {
        orderId: generateOrderId(),
        method: method,
        items: cartItems,
        subtotal: total,
        shipping: shippingCost,
        total: finalTotal,
        customer: {
            email: checkoutData.email,
            name: checkoutData.name,
            phone: checkoutData.phone,
            address: checkoutData.address,
            city: checkoutData.city,
            state: checkoutData.state,
            zipcode: checkoutData.zipcode,
            country: checkoutData.country
        },
        timestamp: new Date().toISOString()
    };

    console.log('[v0] Order created:', order);

    // Save order to sessionStorage
    sessionStorage.setItem('lastOrder', JSON.stringify(order));

    // Clear cart
    cart.clearCart();

    // Redirect to success page
    setTimeout(() => {
        window.location.href = 'success.html';
    }, 300);
}

// ============================================
// GENERATE ORDER ID
// ============================================

function generateOrderId() {
    // Generate a realistic looking order ID
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${timestamp}${random}`;
}
