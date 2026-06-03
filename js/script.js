// Cart functionality
function addToCart(productName) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(productName);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(productName + " added to cart!");
    updateCartDisplay();
}

function clearCart() {
    localStorage.removeItem('cart');
    updateCartDisplay();
    alert("Cart cleared!");
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
    }
}

function goToCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert("Your cart is empty. Add products before checkout.");
        return;
    }
    window.location.href = 'checkout.html';
}

function updateCartDisplay() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartText = document.getElementById('cartText');
    const cartList = document.getElementById('cartList');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutButton = document.getElementById('checkoutButton');

    if (cartText) {
        cartText.textContent = "Cart items: " + cart.length;
    }

    if (checkoutButton) {
        checkoutButton.disabled = cart.length === 0;
        checkoutButton.style.opacity = cart.length === 0 ? 0.6 : 1;
    }

    if (cartList && cartEmpty && cartCount && cartTotal) {
        cartList.innerHTML = "";
        if (cart.length === 0) {
            cartEmpty.style.display = "block";
            cartCount.textContent = "0 items";
            cartTotal.textContent = "Total: $0";
        } else {
            cartEmpty.style.display = "none";
            cart.forEach((item, index) => {
                const li = document.createElement('li');
                li.className = "cart-item";
                li.innerHTML = `
                    <span>${item}</span>
                    <button type="button" onclick="removeFromCart(${index})">Remove</button>
                `;
                cartList.appendChild(li);
            });
            cartCount.textContent = cart.length + (cart.length === 1 ? " item" : " items");
            cartTotal.textContent = "Total: $" + (cart.length * 5);
        }
    }
}
function checkoutPageInit() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');
    const checkoutMessage = document.getElementById('checkoutMessage');

    if (checkoutItems && checkoutTotal) {
        checkoutItems.innerHTML = '';
        if (cart.length === 0) {
            checkoutItems.innerHTML = '<li>Your cart is empty.</li>';
            checkoutTotal.textContent = 'Total: $0';
        } else {
            cart.forEach((item) => {
                const li = document.createElement('li');
                li.textContent = item;
                checkoutItems.appendChild(li);
            });
            checkoutTotal.textContent = 'Total: $' + (cart.length * 5);
        }
    }

    if (checkoutMessage) {
        checkoutMessage.textContent = '';
    }
}

function placeOrder(event) {
    event.preventDefault();
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const customerName = document.getElementById('customerName').value.trim();
    const customerEmail = document.getElementById('customerEmail').value.trim();
    const customerAddress = document.getElementById('customerAddress').value.trim();
    const checkoutMessage = document.getElementById('checkoutMessage');

    if (cart.length === 0) {
        alert('Your cart is empty. Add some products first.');
        return;
    }

    if (!customerName || !customerEmail || !customerAddress) {
        if (checkoutMessage) {
            checkoutMessage.textContent = 'Please fill in all fields before placing order.';
            checkoutMessage.style.color = '#a94442';
        }
        return;
    }

    localStorage.removeItem('cart');
    updateCartDisplay();
    if (checkoutMessage) {
        checkoutMessage.style.color = '#2d662d';
        checkoutMessage.textContent = 'Thank you, ' + customerName + '! Your order is placed.';
    }
}
// Login functionality
function loginUser(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const loginText = document.getElementById('loginText');
    
    if (email && password) {
        loginText.textContent = "Login successful! Welcome back.";
        loginText.style.color = "green";
    } else {
        loginText.textContent = "Please fill in all fields.";
        loginText.style.color = "red";
    }
}

// Contact form functionality
function sendMessage(event) {
    event.preventDefault();
    const contactText = document.getElementById('contactText');
    contactText.textContent = "Message sent successfully! We'll get back to you soon.";
    contactText.style.color = "green";
}

// Initialize cart display on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
    if (typeof checkoutPageInit === 'function') {
        checkoutPageInit();
    }
});
