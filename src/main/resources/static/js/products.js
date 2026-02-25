/* ============================================
   PRODUCTS PAGE JAVASCRIPT
   ============================================ */

// Sample Products Data
const allProducts = [
    {
        id: 1,
        name: "Premium Black Oversized Coat",
        category: "Coats & Jackets",
        price: 2890,
        originalPrice: 3890,
        sale: true,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1539533057440-7bf4e9bf731d?w=400&h=400&fit=crop",
        sizes: ["XL", "2XL", "3XL", "4XL", "5XL"],
        colors: ["Black", "Navy"]
    },
    {
        id: 2,
        name: "Elegant Midi Dress",
        category: "Dresses",
        price: 1890,
        originalPrice: 2290,
        sale: false,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1595777712802-6b2979ef1a91?w=400&h=400&fit=crop",
        sizes: ["XL", "2XL", "3XL", "4XL", "5XL"],
        colors: ["Black", "Camel", "Beige"]
    },
    {
        id: 3,
        name: "Comfortable Cotton Blouse",
        category: "Tops & Blouses",
        price: 890,
        originalPrice: 1290,
        sale: false,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1596215378519-c21cc028cb38?w=400&h=400&fit=crop",
        sizes: ["XL", "2XL", "3XL", "4XL", "5XL", "6XL"],
        colors: ["White", "Gray", "Navy"]
    },
    {
        id: 4,
        name: "Wide Leg Comfortable Pants",
        category: "Pants & Jeans",
        price: 1290,
        originalPrice: 1690,
        sale: true,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1584195538326-4454daba34c3?w=400&h=400&fit=crop",
        sizes: ["XL", "2XL", "3XL", "4XL", "5XL"],
        colors: ["Black", "Gray", "Navy"]
    },
    {
        id: 5,
        name: "Soft Knit Sweater",
        category: "Sweaters",
        price: 1590,
        originalPrice: 1990,
        sale: false,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1618886849178-da53551fb197?w=400&h=400&fit=crop",
        sizes: ["XL", "2XL", "3XL", "4XL", "5XL"],
        colors: ["Black", "Camel", "Gray"]
    },
    {
        id: 6,
        name: "Chic Leather Jacket",
        category: "Coats & Jackets",
        price: 3490,
        originalPrice: 4290,
        sale: true,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop",
        sizes: ["2XL", "3XL", "4XL", "5XL"],
        colors: ["Black", "Navy", "Brown"]
    },
    {
        id: 7,
        name: "Flowy Summer Dress",
        category: "Dresses",
        price: 1290,
        originalPrice: null,
        sale: false,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?w=400&h=400&fit=crop",
        sizes: ["XL", "2XL", "3XL", "4XL", "5XL", "6XL"],
        colors: ["White", "Beige", "Camel"]
    },
    {
        id: 8,
        name: "Loose Fit T-Shirt",
        category: "Tops & Blouses",
        price: 590,
        originalPrice: null,
        sale: false,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=400&fit=crop",
        sizes: ["XL", "2XL", "3XL", "4XL", "5XL", "6XL"],
        colors: ["Black", "White", "Gray", "Navy"]
    },
    {
        id: 9,
        name: "Tailored Formal Trousers",
        category: "Pants & Jeans",
        price: 1690,
        originalPrice: 2090,
        sale: false,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1609505848912-b7c63b52c5b1?w=400&h=400&fit=crop",
        sizes: ["2XL", "3XL", "4XL", "5XL", "6XL"],
        colors: ["Black", "Gray", "Navy"]
    },
    {
        id: 10,
        name: "Chunky Cable Sweater",
        category: "Sweaters",
        price: 1890,
        originalPrice: 2390,
        sale: true,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1619047646924-04a94d12fada?w=400&h=400&fit=crop",
        sizes: ["XL", "2XL", "3XL", "4XL"],
        colors: ["Camel", "Gray", "Navy"]
    },
    {
        id: 11,
        name: "Quilted Winter Parka",
        category: "Coats & Jackets",
        price: 2290,
        originalPrice: null,
        sale: false,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1544022783-92ab4e4e672c?w=400&h=400&fit=crop",
        sizes: ["XL", "2XL", "3XL", "4XL", "5XL"],
        colors: ["Black", "Navy", "Gray"]
    },
    {
        id: 12,
        name: "Maxi Slip Dress",
        category: "Dresses",
        price: 1690,
        originalPrice: 2090,
        sale: false,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1595938062266-5e2f3f67cdb9?w=400&h=400&fit=crop",
        sizes: ["2XL", "3XL", "4XL", "5XL"],
        colors: ["Black", "White"]
    }
];

// Color mapping for visual representation
const colorMap = {
    "Black": "#000000",
    "White": "#ffffff",
    "Gray": "#808080",
    "Beige": "#f5e6d3",
    "Navy": "#001f3f",
    "Camel": "#c19a6b"
};

// Filter State
let filterState = {
    priceMin: 0,
    priceMax: 5000,
    categories: [],
    sizes: [],
    colors: [],
    sortBy: "latest"
};

let displayedProducts = [...allProducts];

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    setupEventListeners();
    renderProducts();
    updateProductCount();
});

// Setup Event Listeners
function setupEventListeners() {
    // Price filter
    const priceMinInput = document.querySelector(".price-input:first-child");
    const priceMaxInput = document.querySelector(".price-input:nth-child(3)");
    const applyPriceBtn = document.querySelector(".btn-apply-price");
    const priceSlider = document.querySelector(".price-slider");

    if (priceMinInput) priceMinInput.addEventListener("change", handlePriceInputChange);
    if (priceMaxInput) priceMaxInput.addEventListener("change", handlePriceInputChange);
    if (applyPriceBtn) applyPriceBtn.addEventListener("click", applyPriceFilter);
    if (priceSlider) {
        priceSlider.addEventListener("input", (e) => {
            filterState.priceMax = parseInt(e.target.value);
            applyAllFilters();
        });
    }

    // Category filter - find by looking for the filter-group containing checkboxes
    const categoryCheckboxes = document.querySelectorAll(".filter-group .checkbox-label input");
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("change", handleCategoryChange);
    });

    // Size filter
    const sizeButtons = document.querySelectorAll(".size-filter-btn input");
    sizeButtons.forEach(btn => {
        btn.addEventListener("change", handleSizeChange);
    });

    // Color filter
    const colorButtons = document.querySelectorAll(".color-filter-btn input");
    colorButtons.forEach(btn => {
        btn.addEventListener("change", handleColorChange);
    });

    // Sort
    const sortDropdown = document.querySelector(".sort-dropdown");
    if (sortDropdown) sortDropdown.addEventListener("change", handleSort);

    // Reset
    const resetBtn = document.querySelector(".btn-reset-filters");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    // Load More
    const loadMoreBtn = document.querySelector(".btn-load-more");
    if (loadMoreBtn) loadMoreBtn.addEventListener("click", loadMoreProducts);

    // Mobile filter toggle
    const filterToggleBtn = document.querySelector(".filter-toggle-mobile");
    const filtersToggleClose = document.querySelector(".filters-toggle");
    if (filterToggleBtn) filterToggleBtn.addEventListener("click", toggleMobileSidebar);
    if (filtersToggleClose) filtersToggleClose.addEventListener("click", toggleMobileSidebar);

    // Favorite buttons
    setupFavoriteButtons();
}

// Price Filter Handlers
function handlePriceInputChange(e) {
    const priceMinInput = document.querySelector(".price-input:first-child");
    const priceMaxInput = document.querySelector(".price-input:nth-child(3)");
    
    const min = parseInt(priceMinInput.value) || 0;
    const max = parseInt(priceMaxInput.value) || 5000;

    if (min >= 0 && max <= 5000 && min < max) {
        filterState.priceMin = min;
        filterState.priceMax = max;
    }
}

function applyPriceFilter() {
    applyAllFilters();
}

// Category Filter Handler
function handleCategoryChange(e) {
    const label = e.target.parentElement;
    const categoryName = label.querySelector("span").textContent.trim();
    
    if (e.target.checked) {
        filterState.categories.push(categoryName);
    } else {
        filterState.categories = filterState.categories.filter(cat => cat !== categoryName);
    }
    applyAllFilters();
}

// Size Filter Handler
function handleSizeChange(e) {
    const sizeName = e.target.value;
    
    if (e.target.checked) {
        filterState.sizes.push(sizeName);
    } else {
        filterState.sizes = filterState.sizes.filter(size => size !== sizeName);
    }
    applyAllFilters();
}

// Color Filter Handler
function handleColorChange(e) {
    const colorName = e.target.value;
    
    if (!colorName) return;
    
    if (e.target.checked) {
        filterState.colors.push(colorName);
    } else {
        filterState.colors = filterState.colors.filter(color => color !== colorName);
    }
    applyAllFilters();
}

// Sort Handler
function handleSort(e) {
    filterState.sortBy = e.target.value;
    applyAllFilters();
}

// Apply All Filters
function applyAllFilters() {
    let filtered = [...allProducts];

    // Price filter
    filtered = filtered.filter(product => 
        product.price >= filterState.priceMin && product.price <= filterState.priceMax
    );

    // Category filter
    if (filterState.categories.length > 0) {
        filtered = filtered.filter(product => 
            filterState.categories.includes(product.category)
        );
    }

    // Size filter
    if (filterState.sizes.length > 0) {
        filtered = filtered.filter(product => {
            return filterState.sizes.some(size => product.sizes.includes(size));
        });
    }

    // Color filter
    if (filterState.colors.length > 0) {
        filtered = filtered.filter(product => {
            return filterState.colors.some(color => product.colors.includes(color));
        });
    }

    // Sort
    filtered = sortProducts(filtered, filterState.sortBy);

    displayedProducts = filtered;
    renderProducts();
    updateProductCount();
}

// Sort Products
function sortProducts(products, sortBy) {
    const sorted = [...products];

    switch (sortBy) {
        case "latest":
            return sorted.reverse();
        case "popular":
            return sorted.sort((a, b) => b.rating - a.rating);
        case "price-low":
            return sorted.sort((a, b) => a.price - b.price);
        case "price-high":
            return sorted.sort((a, b) => b.price - a.price);
        case "rating":
            return sorted.sort((a, b) => b.rating - a.rating);
        default:
            return sorted;
    }
}

// Render Products
function renderProducts() {
    const productsGrid = document.querySelector(".products-grid");
    if (!productsGrid) return;

    productsGrid.innerHTML = "";

    displayedProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    // Setup favorite buttons for new products
    setupFavoriteButtons();
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement("a");
    card.className = "product-card";
    card.href = "product-detail.html";
    card.style.textDecoration = "none";
    card.style.color = "inherit";
    
    const saleBadge = product.sale ? `<div class="sale-badge">-${Math.round((1 - product.price / product.originalPrice) * 100)}%</div>` : "";
    
    const priceHTML = product.originalPrice 
        ? `<div class="product-price-discount"><span class="original">₫${product.originalPrice.toLocaleString()}</span>₫${product.price.toLocaleString()}</div>`
        : `<div class="product-price">₫${product.price.toLocaleString()}</div>`;

    const starsHTML = `<div class="rating">${"★".repeat(Math.floor(product.rating))}<span>${product.rating}</span></div>`;

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${saleBadge}
            <button class="favorite-btn" onclick="event.stopPropagation(); toggleWishlist(this)">♡</button>
        </div>
        <div class="product-info">
            ${starsHTML}
            <p class="product-name">${product.name}</p>
            <p class="product-category-tag">${product.category}</p>
            ${priceHTML}
        </div>
    `;

    return card;
}

// Update Product Count
function updateProductCount() {
    const countElement = document.querySelector(".products-count");
    if (countElement) {
        countElement.innerHTML = `Showing <strong>${displayedProducts.length}</strong> products`;
    }
}

// Reset Filters
function resetFilters() {
    filterState = {
        priceMin: 0,
        priceMax: 5000,
        categories: [],
        sizes: [],
        colors: [],
        sortBy: "latest"
    };

    // Uncheck all checkboxes and buttons
    document.querySelectorAll(".checkbox-label input, .size-filter-btn input, .color-filter-btn input").forEach(input => {
        input.checked = false;
    });

    // Reset sort dropdown
    const sortDropdown = document.querySelector(".sort-dropdown");
    if (sortDropdown) sortDropdown.value = "latest";

    // Reset price inputs
    const priceMinInput = document.querySelector(".price-input:first-child");
    const priceMaxInput = document.querySelector(".price-input:nth-child(3)");
    const priceSlider = document.querySelector(".price-slider");
    
    if (priceMinInput) priceMinInput.value = "0";
    if (priceMaxInput) priceMaxInput.value = "5000";
    if (priceSlider) priceSlider.value = "5000";

    applyAllFilters();
}

// Load More Products (placeholder for pagination)
function loadMoreProducts() {
    console.log("Load more products clicked");
    // This would typically fetch more products from the server
}

// Toggle Mobile Sidebar
function toggleMobileSidebar() {
    const sidebar = document.querySelector(".filters-sidebar");
    if (sidebar) {
        sidebar.classList.toggle("active");
    }
}

// Toggle Wishlist
function toggleWishlist(btn) {
    btn.classList.toggle("liked");
    btn.textContent = btn.classList.contains("liked") ? "♥" : "♡";
    btn.style.color = btn.classList.contains("liked") ? "#e74c3c" : "#666666";
}

// Setup Favorite Buttons
function setupFavoriteButtons() {
    const favBtns = document.querySelectorAll(".favorite-btn");
    favBtns.forEach(btn => {
        btn.addEventListener("click", function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(this);
        });
    });
}

// Close sidebar when clicking on a product
document.addEventListener("click", (e) => {
    const sidebar = document.querySelector(".filters-sidebar");
    const filterToggleBtn = document.querySelector(".filter-toggle-mobile");
    
    if (sidebar && sidebar.classList.contains("active")) {
        if (!sidebar.contains(e.target) && !filterToggleBtn?.contains(e.target)) {
            sidebar.classList.remove("active");
        }
    }
});
