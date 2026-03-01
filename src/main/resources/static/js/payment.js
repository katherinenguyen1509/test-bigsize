// ============================================
// PAYMENT PAGE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initPaymentPage();
});

// ============================================
// INITIALIZE PAYMENT PAGE
// ============================================

function initPaymentPage() {
    generateQRCode();
    displayOrderSummary();
    startQRTimer();
    attachPaymentListeners();
}

// ============================================
// GENERATE QR CODE
// ============================================

function generateQRCode() {
    const qrContainer = document.getElementById('qr-code');
    
    // Generate a payment reference code
    const paymentCode = generatePaymentCode();
    const paymentUrl = `https://bigsize-fashion.example.com/pay/${paymentCode}`;

    console.log('[v0] Generating QR code for payment:', paymentCode);

    // Generate QR code using QRCode.js
    try {
        // Clear previous QR code if exists
        qrContainer.innerHTML = '';
        
        // Create QR code
        const qr = new QRCode(qrContainer, {
            text: paymentUrl,
            width: 300,
            height: 300,
            colorDark: '#000000',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });

        // Save payment code for later
        sessionStorage.setItem('paymentCode', paymentCode);
    } catch (error) {
        console.error('[v0] Error generating QR code:', error);
        // Fallback: show placeholder
        qrContainer.innerHTML = '<p style="text-align: center; padding: 100px;">QR Code Generated</p>';
    }
}

// ============================================
// GENERATE PAYMENT CODE
// ============================================

function generatePaymentCode() {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `PAY${timestamp}${random}`;
}

// ============================================
// DISPLAY ORDER SUMMARY
// ============================================

function displayOrderSummary() {
    const summaryItems = document.getElementById('summary-items');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryShipping = document.getElementById('summary-shipping');
    const summaryTotal = document.getElementById('summary-total');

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
// QR CODE TIMER
// ============================================

function startQRTimer() {
    let timeRemaining = 10; // 10 minutes
    const timerDisplay = document.getElementById('qr-timer');

    const timerInterval = setInterval(() => {
        timeRemaining--;
        timerDisplay.textContent = timeRemaining;

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = '0';
            alert('QR code has expired. Please refresh the page.');
        }
    }, 60000); // Update every minute (60000ms)
}

// ============================================
// PAYMENT LISTENERS
// ============================================

function attachPaymentListeners() {
    const payNowBtn = document.getElementById('pay-now-btn');
    const applyDiscountBtn = document.getElementById('apply-discount');

    if (payNowBtn) {
        payNowBtn.addEventListener('click', handleQRPayment);
    }

    if (applyDiscountBtn) {
        applyDiscountBtn.addEventListener('click', handleDiscountCode);
    }
}

// ============================================
// HANDLE QR PAYMENT
// ============================================

function handleQRPayment() {
    const paymentCode = sessionStorage.getItem('paymentCode');
    console.log('[v0] Processing QR payment with code:', paymentCode);

    // In a real scenario, this would:
    // 1. Send payment code to backend
    // 2. Wait for payment confirmation from the payment provider
    // 3. Redirect to success page

    // For now, simulate payment processing
    const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData'));
    const cartItems = cart.items;
    const total = cart.getCartTotal();
    const shippingCost = checkoutData.shipping === 'express' ? 15.00 : 0;
    const finalTotal = total + shippingCost;

    // Create order object
    const order = {
        orderId: generateOrderId(),
        paymentCode: paymentCode,
        method: 'QR',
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
    }, 1000);
}

// ============================================
// HANDLE DISCOUNT CODE
// ============================================

function handleDiscountCode() {
    const discountCode = document.getElementById('discount-code').value.trim();
    
    if (!discountCode) {
        alert('Please enter a discount code');
        return;
    }

    console.log('[v0] Applying discount code:', discountCode);
    // In a real scenario, this would validate the code with the backend
    alert('Discount code validation would be performed on the backend');
}

// ============================================
// GENERATE ORDER ID
// ============================================

function generateOrderId() {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${timestamp}${random}`;
}
