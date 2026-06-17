document.addEventListener('DOMContentLoaded', () => {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    if (!productId) {
        window.location.href = 'index.html'; // Redirect if no ID
        return;
    }

    // Find Product
    const product = products.find(p => p.id === productId);

    if (!product) {
        document.querySelector('.product-details-container').innerHTML = '<p>Product not found</p>';
        return;
    }

    // Update UI Elements
    document.getElementById('product-image').src = product.image;
    document.getElementById('product-category').textContent = product.category;
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-price').textContent = `$${product.price}`;
    document.getElementById('product-description').textContent = product.description;

    // Original Price
    if (product.originalPrice > 0) {
        const ogPrice = document.getElementById('product-original-price');
        ogPrice.textContent = `$${product.originalPrice}`;
        ogPrice.style.display = 'inline-block';
    }

    // Rating
    document.getElementById('product-rating').textContent = `★ ${product.rating}`;

    // Add to Cart Button Logic
    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
        const qty = parseInt(document.getElementById('product-qty').value) || 1;
        // Logic to add multiple items: modify main.js addToCart to accept qty or loop here
        // For simplicity, just loop calls or improve addToCart. 
        // Let's manually add to localStorage here for custom quantity support

        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const productIndex = cart.findIndex(item => item.id === product.id);

        if (productIndex > -1) {
            cart[productIndex].quantity += qty;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: qty
            });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount(); // Function from main.js
        showToast(`Added ${qty} item(s) to cart!`);
    });

    // Related Products (Same category, exclude current)
    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    const relatedContainer = document.getElementById('related-products');
    relatedProducts.forEach(prod => {
        const prodCard = document.createElement('div');
        prodCard.className = 'product-card';
        prodCard.onclick = () => window.location.href = `product-view.html?id=${prod.id}`;
        prodCard.innerHTML = `
            <div class="product-image">
                <img src="${prod.image}" alt="${prod.name}">
            </div>
            <div class="product-info">
                <div>
                    <div class="product-category">${prod.category}</div>
                    <h3 class="product-title">${prod.name}</h3>
                </div>
                <div class="price-box">
                    <span class="product-price">$${prod.price}</span>
                </div>
            </div>
        `;
        relatedContainer.appendChild(prodCard);
    });
});
