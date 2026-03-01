// ============================================
// SUCCESS PAGE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initSuccessPage();
});

// ============================================
// INITIALIZE SUCCESS PAGE
// ============================================

function initSuccessPage() {
    loadOrderData();
    displayOrderSummary();
    attachSuccessListeners();
}

// ============================================
// LOAD ORDER DATA
// ============================================

function loadOrderData() {
    const lastOrder = sessionStorage.getItem('lastOrder');
    
    if (!lastOrder) {
        console.log('[v0] No order data found');
        return;
    }

    const order = JSON.parse(lastOrder);
    console.log('[v0] Loaded order data:', order);

    // Display order number
    document.getElementById('order-number').textContent = order.orderId;

    // Display total amount
    document.getElementById('total-amount').textContent = '$' + order.total.toFixed(2);

    // Update success message based on payment method
    const successMessage = document.getElementById('success-message');
    if (order.method === 'QR') {
        successMessage.textContent = 'Congratulations, your payment was successfully processed.';
    } else if (order.method === 'COD') {
        successMessage.textContent = 'Congratulations, your order was successfully processed.';
    }

    // Store order for reference
    sessionStorage.setItem('completedOrder', JSON.stringify(order));
}

// ============================================
// DISPLAY ORDER SUMMARY
// ============================================

function displayOrderSummary() {
    const lastOrder = sessionStorage.getItem('lastOrder');
    
    if (!lastOrder) {
        return;
    }

    const order = JSON.parse(lastOrder);
    const summaryItems = document.getElementById('summary-items');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryShipping = document.getElementById('summary-shipping');
    const summaryTotal = document.getElementById('summary-total');

    summaryItems.innerHTML = '';

    order.items.forEach(item => {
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

    summarySubtotal.textContent = '$' + order.subtotal.toFixed(2);
    summaryShipping.textContent = order.shipping === 0 ? 'FREE' : '$' + order.shipping.toFixed(2);
    summaryTotal.textContent = '$' + order.total.toFixed(2);
}

// ============================================
// ATTACH SUCCESS LISTENERS
// ============================================

function attachSuccessListeners() {
    const continueShoppingBtn = document.getElementById('continue-shopping-btn');
    const homeBtn = document.getElementById('home-btn');

    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', function() {
            // Clear session data
            clearSessionData();
            window.location.href = 'products.html';
        });
    }

    if (homeBtn) {
        homeBtn.addEventListener('click', function() {
            // Clear session data
            clearSessionData();
            window.location.href = 'index.html';
        });
    }
}

// ============================================
// CLEAR SESSION DATA
// ============================================

function clearSessionData() {
    console.log('[v0] Clearing session data after successful order');
    sessionStorage.removeItem('checkoutData');
    sessionStorage.removeItem('paymentMethod');
    sessionStorage.removeItem('paymentCode');
    sessionStorage.removeItem('lastOrder');
}
