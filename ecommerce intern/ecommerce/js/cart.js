document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-items-container');
    const cartSubtotalElement = document.getElementById('cart-subtotal');
    const cartTotalElement = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    renderCart();

    function renderCart() {
        cartContainer.innerHTML = '';
        let subtotal = 0;

        if (cart.length === 0) {
            cartContainer.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem;">Your cart is empty. <a href="products.html">Start Shopping</a></td></tr>';
            checkoutBtn.disabled = true;
            updateTotals(0);
            return;
        }

        checkoutBtn.disabled = false;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="cart-product-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <p class="cart-product-name">${item.name}</p>
                            <p class="cart-product-price">$${item.price}</p>
                        </div>
                    </div>
                </td>
                <td>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                </td>
                <td class="total-col">$${itemTotal.toFixed(2)}</td>
                <td>
                    <button class="remove-btn" onclick="removeItem(${index})">×</button>
                </td>
            `;
            cartContainer.appendChild(tr);
        });

        updateTotals(subtotal);
    }

    function updateTotals(subtotal) {
        cartSubtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        // For simplicity, free shipping logic or flat rate could be applied.
        // Let's say shipping is free for now (or matches the feature 'Free Delivery')
        cartTotalElement.textContent = `$${subtotal.toFixed(2)}`;
    }

    window.updateQuantity = (index, change) => {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount(); // Update header badge
    };

    window.removeItem = (index) => {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    };
});
