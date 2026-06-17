document.addEventListener('DOMContentLoaded', () => {
    const orderItemsContainer = document.getElementById('order-items');
    const orderTotalElement = document.getElementById('order-total');
    const checkoutForm = document.getElementById('checkout-form');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;

    // 1. Render Order Summary
    if (cart.length === 0) {
        window.location.href = 'cart.html'; // Redirect if empty
    }

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'summary-item';
        div.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        orderItemsContainer.appendChild(div);
    });

    orderTotalElement.textContent = `$${subtotal.toFixed(2)}`;

    // 2. Handle Form Submission
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic HTML5 validation already handled by browser

        // Simulate Order Processing
        const orderId = 'ORD-' + Math.floor(Math.random() * 100000);
        const orderData = {
            id: orderId,
            items: cart,
            total: subtotal,
            date: new Date().toLocaleDateString()
        };

        // You could save orderData to localStorage to display on Confirmation page
        localStorage.setItem('lastOrder', JSON.stringify(orderData));

        // Clear Cart
        localStorage.removeItem('cart');

        // Redirect
        window.location.href = 'order-confirmation.html';
    });
});
