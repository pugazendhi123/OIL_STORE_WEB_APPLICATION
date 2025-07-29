const apiUrl = 'http://localhost:9090/api'; // Update with your actual API URL
let cart = [];

// Event listeners for DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('product-list')) {
        fetchProducts();
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    const checkoutButton = document.getElementById('checkout-button');
    if (checkoutButton) {
        checkoutButton.addEventListener('click', handleCheckout);
    }
});

// Fetch products from the API
function fetchProducts() {
    fetch(`${apiUrl}/products`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(products =>{
            // Log the fetched products
            console.log(products); 
            const productList = document.getElementById('product-list');
            productList.innerHTML = ''; // Clear previous content
            products.forEach(product => {
                const productItem = document.createElement('div');
                productItem.classList.add('product-item');
                productItem.innerHTML = `
                    <h3>${product.name}</h3>
                    <img src="${product.imageUrl}" alt="${product.name}" class="product-image">
                    <p>${product.description}</p>
                    <p>Price: $${product.price.toFixed(2)}</p>
                    <button onclick="addToCart(${product.productId})">Add to Cart</button>
                `;
                productList.appendChild(productItem);
            });
        })
        .catch(error => console.error('Error fetching products:', error));
}

// Handle user login
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    fetch(`${apiUrl}/users/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Login failed');
        }
        return response.json();
    })
    .then(data => {
        alert('Login successful!');
        localStorage.setItem('user', JSON.stringify(data));
        window.location.href = 'products.html'; // Redirect to products page
    })
    .catch(error => {
        document.getElementById('login-error').innerText = error.message;
    });
}

// Handle user registration
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    fetch(`${apiUrl}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Registration failed');
        }
        return response.json();
    })
    .then(data => {
        alert('Registration successful! You can now log in.');
        window.location.href = 'login.html'; // Redirect to login page
    })
    .catch(error => {
        document.getElementById('register-error').innerText = error.message;
    });
}

// Add product to cart
function addToCart(productId) {
    cart.push(productId);
    alert(`Product ${productId} added to cart!`);
}

// Handle checkout
function handleCheckout() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        alert('Please log in to checkout.');
        return;
    }

    const order = {
        userId: user.userId,
        productIds: cart,
    };

    fetch(`${apiUrl}/orders`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(order),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Checkout failed');
        }
        return response.json();
    })
    .then(data => {
        alert('Order placed successfully!');
        cart = []; // Clear cart after checkout
        window.location.href = 'products.html'; // Redirect to products page
    })
    .catch(error => {
        alert(error.message);
    });
}
