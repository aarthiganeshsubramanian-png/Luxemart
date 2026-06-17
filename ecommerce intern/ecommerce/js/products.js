document.addEventListener('DOMContentLoaded', () => {
    // Get container and filters
    const productsContainer = document.getElementById('products-grid');
    const categoryInputs = document.querySelectorAll('input[name="category"]');
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    const sortSelect = document.getElementById('sort-products');
    const searchInput = document.getElementById('search-products');

    let currentProducts = [...products]; // Copy from data.js

    // Initialize
    renderProducts(currentProducts);

    // Event Listeners
    categoryInputs.forEach(input => {
        input.addEventListener('change', filterProducts);
    });

    priceRange.addEventListener('input', (e) => {
        priceValue.textContent = `$${e.target.value}`;
        filterProducts();
    });

    sortSelect.addEventListener('change', sortProducts);

    // Search functionality embedded in products page too
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }

    // Check for URL params (Category from Home page)
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        const checkbox = document.querySelector(`input[name="category"][value="${categoryParam}"]`);
        if (checkbox) {
            checkbox.checked = true;
            filterProducts();
        }
    }

    function filterProducts() {
        // 1. Get Selected Categories
        const selectedCategories = Array.from(categoryInputs)
            .filter(input => input.checked)
            .map(input => input.value);

        // 2. Get Max Price
        const maxPrice = parseFloat(priceRange.value);

        // 3. Get Search Term
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

        // Filter
        currentProducts = products.filter(product => {
            const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
            const matchesPrice = product.price <= maxPrice;
            const matchesSearch = product.name.toLowerCase().includes(searchTerm);

            return matchesCategory && matchesPrice && matchesSearch;
        });

        // Re-sort current products after filtering, based on current sort selection
        sortProducts(null, false); // false = don't re-render yet, render at end

        renderProducts(currentProducts);
    }

    function sortProducts(e, render = true) {
        const sortValue = sortSelect.value;

        if (sortValue === 'price-low') {
            currentProducts.sort((a, b) => a.price - b.price);
        } else if (sortValue === 'price-high') {
            currentProducts.sort((a, b) => b.price - a.price);
        } else if (sortValue === 'rating') {
            currentProducts.sort((a, b) => b.rating - a.rating);
        }

        if (render) renderProducts(currentProducts);
    }

    function renderProducts(items) {
        productsContainer.innerHTML = '';

        if (items.length === 0) {
            productsContainer.innerHTML = '<p class="no-results">No products found matching your criteria.</p>';
            return;
        }

        items.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            // Link to product detail page
            productCard.onclick = (e) => {
                // Prevent navigating if clicking "Add to Cart"
                if (e.target.tagName !== 'BUTTON') {
                    window.location.href = `product-view.html?id=${product.id}`;
                }
            };

            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
                    </div>
                </div>
                <div class="product-info">
                   <div>
                        <div class="product-category">${product.category}</div>
                        <h3 class="product-title">${product.name}</h3>
                        <div class="product-rating">★ ${product.rating}</div>
                   </div>
                    <div class="price-box">
                        <span class="product-price">$${product.price}</span>
                        ${product.originalPrice > 0 ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                    </div>
                </div>
            `;
            productsContainer.appendChild(productCard);
        });
    }
});
