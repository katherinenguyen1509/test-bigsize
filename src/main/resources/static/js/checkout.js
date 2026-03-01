// ============================================
// CHECKOUT PAGE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initCheckoutPage();
    loadCheckoutData();
    attachFormListeners();
});

// ============================================
// INITIALIZE CHECKOUT PAGE
// ============================================

function initCheckoutPage() {
    displayOrderSummary();
    prefillFormData();
    attachFormListeners();
}

// ============================================
// DISPLAY ORDER SUMMARY
// ============================================

function displayOrderSummary() {
    const summaryItems = document.getElementById('summary-items');
    const summarySubtotal = document.getElementById('summary-subtotal');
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

    // Calculate shipping
    const shippingMethod = document.querySelector('input[name="shipping"]:checked')?.value || 'standard';
    const shippingCost = shippingMethod === 'express' ? 15.00 : 0;
    const total = subtotal + shippingCost;

    document.getElementById('summary-shipping').textContent = shippingCost === 0 ? 'FREE' : '$' + shippingCost.toFixed(2);
    summaryTotal.textContent = '$' + total.toFixed(2);
}

// ============================================
// PREFILL FORM WITH USER DATA
// ============================================

function prefillFormData() {
    // Try to get user data from localStorage or sessionStorage
    const userData = getUserData();

    if (userData) {
        document.getElementById('email').value = userData.email || '';
        document.getElementById('fullname').value = userData.name || '';
        document.getElementById('phone').value = userData.phone || '';
        document.getElementById('address').value = userData.address || '';
        document.getElementById('city').value = userData.city || '';
        document.getElementById('state').value = userData.state || '';
        document.getElementById('zipcode').value = userData.zipcode || '';
        document.getElementById('country').value = userData.country || '';
    }
}

function getUserData() {
    // Try to get from sessionStorage first
    const sessionData = sessionStorage.getItem('userData');
    if (sessionData) {
        return JSON.parse(sessionData);
    }

    // Try to get from localStorage
    const localData = localStorage.getItem('userData');
    if (localData) {
        return JSON.parse(localData);
    }

    return null;
}

function saveCheckoutData() {
    const formData = {
        email: document.getElementById('email').value,
        name: document.getElementById('fullname').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipcode: document.getElementById('zipcode').value,
        country: document.getElementById('country').value,
        shipping: document.querySelector('input[name="shipping"]:checked').value
    };

    sessionStorage.setItem('checkoutData', JSON.stringify(formData));
    return formData;
}

// ============================================
// FORM LISTENERS
// ============================================

function attachFormListeners() {
    const checkoutForm = document.getElementById('checkout-form');
    const shippingInputs = document.querySelectorAll('input[name="shipping"]');
    const backToCartBtn = document.getElementById('back-to-cart');

    // Form submission
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }

    // Shipping method change
    shippingInputs.forEach(input => {
        input.addEventListener('change', function() {
            displayOrderSummary();
        });
    });

    // Back to cart
    if (backToCartBtn) {
        backToCartBtn.addEventListener('click', function() {
            window.location.href = 'products.html';
        });
    }
}

// ============================================
// HANDLE CHECKOUT SUBMISSION
// ============================================

function handleCheckoutSubmit(e) {
    e.preventDefault();

    // Validate form
    if (!validateCheckoutForm()) {
        return;
    }

    // Save checkout data
    const checkoutData = saveCheckoutData();
    console.log('[v0] Checkout data saved:', checkoutData);

    // Redirect to review page
    setTimeout(() => {
        window.location.href = 'review.html';
    }, 300);
}

// ============================================
// FORM VALIDATION
// ============================================

function validateCheckoutForm() {
    const email = document.getElementById('email').value;
    const fullname = document.getElementById('fullname').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const state = document.getElementById('state').value;
    const zipcode = document.getElementById('zipcode').value;
    const country = document.getElementById('country').value;

    // Basic validation
    if (!email || !fullname || !phone || !address || !city || !state || !zipcode || !country) {
        alert('Please fill in all required fields');
        return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    // Phone validation (basic)
    const phoneRegex = /^[0-9\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone) || phone.replace(/\D/g, '').length < 10) {
        alert('Please enter a valid phone number');
        return false;
    }

    return true;
}

// ============================================
// LOAD CHECKOUT DATA
// ============================================

function loadCheckoutData() {
    // This function loads any data needed for the checkout page
    // In a real app, this could fetch data from an API
    console.log('[v0] Loading checkout data...');
}
