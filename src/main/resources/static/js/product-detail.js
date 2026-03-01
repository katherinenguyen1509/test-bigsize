// ============================================
// PRODUCT DETAIL PAGE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive elements
    initGallery();
    initSizeSelector();
    initColorSelector();
    initQuantitySelector();
    initTabs();
    initWishlistButton();
    initCarouselControls();
    initSmoothScroll();
});

// ============================================
// GALLERY FUNCTIONALITY
// ============================================

function initGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('main-product-image');

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));

            // Add active class to clicked thumbnail
            this.classList.add('active');

            // Update main image
            const newImageSrc = this.dataset.image;
            mainImage.src = newImageSrc;

            // Add fade-in animation
            mainImage.style.opacity = '0.5';
            setTimeout(() => {
                mainImage.style.opacity = '1';
            }, 100);
        });
    });

    // Add zoom effect on main image hover
    const mainImageWrapper = document.querySelector('.main-image-wrapper');
    mainImageWrapper.addEventListener('click', function() {
        // Optional: You can add a modal zoom view here
        console.log('Zoom functionality can be enhanced with a lightbox');
    });
}

// ============================================
// SIZE SELECTOR
// ============================================

function initSizeSelector() {
    const sizeButtons = document.querySelectorAll('.size-btn');

    sizeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all buttons
            sizeButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Add micro-interaction
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Store selected size
            sessionStorage.setItem('selectedSize', this.dataset.size);
            console.log('Selected Size:', this.dataset.size);
        });
    });
}

// ============================================
// COLOR SELECTOR
// ============================================

function initColorSelector() {
    const colorSwatches = document.querySelectorAll('.color-swatch');

    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all swatches
            colorSwatches.forEach(s => s.classList.remove('active'));

            // Add active class to clicked swatch
            this.classList.add('active');

            // Add scale animation
            this.style.transform = 'scale(1.15)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);

            // Store selected color
            const colorName = this.dataset.color;
            sessionStorage.setItem('selectedColor', colorName);
            console.log('Selected Color:', colorName);
        });
    });
}

// ============================================
// QUANTITY SELECTOR
// ============================================

function initQuantitySelector() {
    const minusBtn = document.getElementById('qty-minus');
    const plusBtn = document.getElementById('qty-plus');
    const quantityInput = document.getElementById('quantity-input');

    minusBtn.addEventListener('click', function() {
        let currentValue = parseInt(quantityInput.value) || 1;
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
            addQuantityAnimation(quantityInput);
        }
    });

    plusBtn.addEventListener('click', function() {
        let currentValue = parseInt(quantityInput.value) || 1;
        const maxValue = parseInt(quantityInput.max) || 10;
        if (currentValue < maxValue) {
            quantityInput.value = currentValue + 1;
            addQuantityAnimation(quantityInput);
        }
    });

    // Direct input handling
    quantityInput.addEventListener('input', function() {
        let value = parseInt(this.value) || 1;
        const max = parseInt(this.max) || 10;

        if (value < 1) this.value = 1;
        if (value > max) this.value = max;
    });
}

function addQuantityAnimation(element) {
    element.style.transform = 'scale(1.1)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 150);
}

// ============================================
// TAB FUNCTIONALITY
// ============================================

function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const tabName = this.dataset.tab;

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');

            // Add subtle animation
            this.style.transform = 'translateY(-2px)';
            setTimeout(() => {
                this.style.transform = 'translateY(0)';
            }, 100);
        });
    });
}

// ============================================
// WISHLIST/FAVORITE FUNCTIONALITY
// ============================================

function initWishlistButton() {
    const wishlistBtn = document.querySelector('.btn-wishlist');

    wishlistBtn.addEventListener('click', function(e) {
        e.preventDefault();

        this.classList.toggle('active');

        // Add heart-beat animation
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'heartbeat 0.6s ease-in-out';
        }, 10);

        // Store wishlist status
        const isActive = this.classList.contains('active');
        sessionStorage.setItem('wishlisted', isActive);

        console.log(isActive ? 'Added to wishlist' : 'Removed from wishlist');
    });
}

// Heart-beat animation
const style = document.createElement('style');
style.textContent = `
    @keyframes heartbeat {
        0%, 100% { transform: scale(1); }
        25% { transform: scale(1.3); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

// ============================================
// ADD TO CART BUTTON
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const addToCartBtn = document.querySelector('.btn-add-cart');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function(e) {
            e.preventDefault();

            // Get product details from page
            const productName = document.querySelector('.product-title')?.textContent || 'Premium Oversized Wool Coat';
            const productPrice = parseFloat(document.querySelector('.product-price')?.textContent.replace('$', '') || 189.00);
            const productImage = document.getElementById('main-product-image')?.src || 'assets/image/product-1.jpg';
            
            // Collect product data
            const productData = {
                productId: 'product-1',
                name: productName,
                size: sessionStorage.getItem('selectedSize') || 'M',
                color: sessionStorage.getItem('selectedColor') || 'Black',
                quantity: parseInt(document.getElementById('quantity-input').value) || 1,
                price: productPrice,
                image: productImage
            };

            console.log('[v0] Adding to cart:', productData);

            // Add to cart using the global cart object
            if (typeof cart !== 'undefined') {
                cart.addItem(productData);
            }

            // Animate button
            const originalText = this.textContent;
            this.textContent = '✓ Added to Cart!';
            this.style.background = 'var(--primary-color)';
            this.style.opacity = '0.8';

            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '';
                this.style.opacity = '';
            }, 2000);
        });
    }
});

// ============================================
// BUY NOW BUTTON
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const buyNowBtn = document.querySelector('.btn-buy-now');

    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function(e) {
            e.preventDefault();

            // Get product details from page
            const productName = document.querySelector('.product-title')?.textContent || 'Premium Oversized Wool Coat';
            const productPrice = parseFloat(document.querySelector('.product-price')?.textContent.replace('$', '') || 189.00);
            const productImage = document.getElementById('main-product-image')?.src || 'assets/image/product-1.jpg';
            
            // Collect product data
            const productData = {
                productId: 'product-1',
                name: productName,
                size: sessionStorage.getItem('selectedSize') || 'M',
                color: sessionStorage.getItem('selectedColor') || 'Black',
                quantity: parseInt(document.getElementById('quantity-input').value) || 1,
                price: productPrice,
                image: productImage
            };

            console.log('[v0] Buy now - adding to cart:', productData);

            // Add to cart and proceed to checkout
            if (typeof cart !== 'undefined') {
                cart.addItem(productData);
                console.log('[v0] Redirecting to checkout...');
                setTimeout(() => {
                    window.location.href = 'checkout.html';
                }, 500);
            }
        });
    }
});

// ============================================
// CAROUSEL CONTROLS
// ============================================

function initCarouselControls() {
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const carousel = document.querySelector('.related-products-carousel');

    if (!carousel) return;

    const scrollAmount = 320; // Width of one product card + gap

    prevBtn.addEventListener('click', function() {
        carousel.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    nextBtn.addEventListener('click', function() {
        carousel.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    // Update button states based on scroll position
    updateCarouselButtonStates(carousel, prevBtn, nextBtn);

    carousel.addEventListener('scroll', function() {
        updateCarouselButtonStates(carousel, prevBtn, nextBtn);
    });
}

function updateCarouselButtonStates(carousel, prevBtn, nextBtn) {
    const isAtStart = carousel.scrollLeft === 0;
    const isAtEnd = carousel.scrollLeft >= (carousel.scrollWidth - carousel.clientWidth - 10);

    prevBtn.style.opacity = isAtStart ? '0.5' : '1';
    prevBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';

    nextBtn.style.opacity = isAtEnd ? '0.5' : '1';
    nextBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
}

// ============================================
// SMOOTH SCROLL
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href === '#' || href === '') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const headerHeight = 100;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: #2ecc71;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(46, 204, 113, 0.3);
        z-index: 9999;
        animation: slideInUp 0.3s ease-out;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease-in';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(notificationStyle);

// ============================================
// SIZE GUIDE LINK
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const sizeGuideLink = document.querySelector('.size-guide-link');

    if (sizeGuideLink) {
        sizeGuideLink.addEventListener('click', function(e) {
            e.preventDefault();

            // Scroll to sizing tab
            const sizingTabBtn = document.querySelector('[data-tab="sizing"]');
            if (sizingTabBtn) {
                sizingTabBtn.click();
                setTimeout(() => {
                    document.getElementById('sizing').scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
            }
        });
    }
});

// ============================================
// LOAD MORE REVIEWS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const loadMoreBtn = document.querySelector('.btn-secondary[style="margin-top: 2rem;"]');

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function(e) {
            e.preventDefault();

            showNotification('Loading more reviews...');

            // Simulate loading more reviews
            setTimeout(() => {
                showNotification('✓ More reviews loaded!');
            }, 1500);
        });
    }
});

// ============================================
// FAVORITE BUTTON ON CAROUSEL PRODUCTS
// ============================================

function initCarouselFavorites() {
    const favoriteButtons = document.querySelectorAll('.product-card-carousel .favorite-btn');

    favoriteButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            this.classList.toggle('active');

            // Add animation
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'heartbeat 0.6s ease-in-out';
            }, 10);

            const isActive = this.classList.contains('active');
            showNotification(isActive ? '❤ Added to favorites' : '✓ Removed from favorites');
        });
    });
}

// Call function to init favorites on page load
document.addEventListener('DOMContentLoaded', initCarouselFavorites);

// ============================================
// PRODUCT IMAGE LAZY LOADING OBSERVER
// ============================================

function initLazyLoading() {
    const images = document.querySelectorAll('img');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.transition = 'opacity 0.3s ease-in-out';
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

document.addEventListener('DOMContentLoaded', initLazyLoading);

// ============================================
// RESPONSIVE MENU TOGGLE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const accountBtn = document.getElementById('account-btn');

    if (accountBtn) {
        accountBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Account menu opened');
        });
    }
});

// ============================================
// PAGE TRANSITIONS
// ============================================

window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    console.log('Product Detail Page Loaded Successfully ✓');
});

// Initial page opacity
document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '0.95';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', function(e) {
    // E key to scroll to reviews
    if (e.key.toLowerCase() === 'e') {
        const reviewsTab = document.querySelector('[data-tab="reviews"]');
        if (reviewsTab) reviewsTab.click();
    }

    // S key to scroll to sizing
    if (e.key.toLowerCase() === 's') {
        const sizingTab = document.querySelector('[data-tab="sizing"]');
        if (sizingTab) sizingTab.click();
    }
});
