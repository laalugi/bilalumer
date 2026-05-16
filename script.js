document.addEventListener('DOMContentLoaded', () => {
    const cartCountElement = document.getElementById('cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    let cart = [];

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.getAttribute('data-name');
            const productPrice = button.getAttribute('data-price');

            // Add item to cart array
            const item = {
                name: productName,
                price: parseInt(productPrice)
            };
            
            cart.push(item);

            // Update UI
            updateCartUI();
            
            // Feedback to user
            alert(`${productName} added to cart!`);
        });
    });

    function updateCartUI() {
        cartCountElement.innerText = cart.length;
    }
});