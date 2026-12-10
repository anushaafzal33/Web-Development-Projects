function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    let count = 0;
    cart.forEach(item => count += item.qty);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = count;
}

if (document.querySelector('.product-card')) {
    // Product data (should match your products)
    const products = [
        { name: "Little Turtle Pattern", price: 2000, img: "assests/image1.jpg" },
        { name: "Shy Bear", price: 1500, img: "assests/image2.webp" },
        { name: "Crochet Sweater", price: 5000, img: "assests/image3.webp" },
        { name: "Handy Bag", price: 3500, img: "assests/image4.jpg" }
    ];

    // Add event listeners to all Add to Cart buttons
    document.querySelectorAll('.product-card').forEach((card, idx) => {
        card.querySelector('button').onclick = function() {
            let cart = getCart();
            const prod = products[idx];
            const found = cart.find(item => item.name === prod.name);
            if (found) {
                found.qty += 1;
            } else {
                cart.push({ name: prod.name, price: prod.price, qty: 1 });
            }
            saveCart(cart);
            updateCartCount();
        };
    });

    // Update cart count on page load
    updateCartCount();
}

if (document.getElementById('cart-items')) {
    // Product data for image lookup
    const products = [
        { name: "Little Turtle Pattern", price: 2000, img: "assests/image1.jpg" },
        { name: "Shy Bear", price: 1500, img: "assests/image2.webp" },
        { name: "Crochet Sweater", price: 5000, img: "assests/image3.webp" },
        { name: "Handy Bag", price: 3500, img: "assests/image4.jpg" }
    ];

   

function renderCart() {
    const cart = getCart();
    const cartItems = document.getElementById('cart-items');
    const cartTotals = document.getElementById('cart-totals');
    cartItems.innerHTML = '';
    let totalQty = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartTotals.style.display = "none";
        cartItems.innerHTML = "<p style='text-align:center; color:#888; margin-top:40px;'>Your cart is empty.</p>";
        return;
    } else {
        cartTotals.style.display = "block";
    }

    cart.forEach((item, idx) => {
        totalQty += item.qty;
        totalPrice += item.price * item.qty;

        // Find image for this product
        const prod = products.find(p => p.name === item.name);

        const div = document.createElement('div');
        div.className = 'cart-product';
        div.innerHTML = `
            <img src="${prod ? prod.img : ''}" alt="${item.name}" style="width:100px; height:100px; object-fit:cover; border-radius:8px; display:block; margin-bottom:10px;">
            <div>
                <span style="font-weight:bold;">${item.name}</span><br>
                <span>Price: ${item.price}</span><br>
                <button class="decrease">-</button>
                <span>Qty: ${item.qty}</span>
                <button class="increase">+</button>
            </div>
        `;
        // Increase
        div.querySelector('.increase').onclick = function() {
            item.qty += 1;
            saveCart(cart);
            renderCart();
        };
        // Decrease
        div.querySelector('.decrease').onclick = function() {
            item.qty -= 1;
            if (item.qty <= 0) {
                cart.splice(idx, 1);
            }
            saveCart(cart);
            renderCart();
        };
        cartItems.appendChild(div);
    });

    document.getElementById('total-qty').textContent = totalQty;
    document.getElementById('total-price').textContent = totalPrice;
}


    renderCart();
}

function goToCart() {
    window.location.href = "card.html";
}