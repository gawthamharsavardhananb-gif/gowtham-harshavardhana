const products = [

    {
        id: 1,
        name: "iPhone 16 Pro",
        category: "Smartphone",
        price: 119999,
        icon: "📱",
        rating: "★★★★★"
    },

    {
        id: 2,
        name: "Samsung Galaxy S25",
        category: "Smartphone",
        price: 84999,
        icon: "📱",
        rating: "★★★★★"
    },

    {
        id: 3,
        name: "MacBook Air M4",
        category: "Laptop",
        price: 99999,
        icon: "💻",
        rating: "★★★★★"
    },

    {
        id: 4,
        name: "ASUS ROG Gaming Laptop",
        category: "Gaming Laptop",
        price: 124999,
        icon: "🎮",
        rating: "★★★★★"
    },

    {
        id: 5,
        name: "iPad Pro M4",
        category: "Tablet",
        price: 99999,
        icon: "📲",
        rating: "★★★★★"
    },

    {
        id: 6,
        name: "Apple Watch Series 10",
        category: "Smart Watch",
        price: 46999,
        icon: "⌚",
        rating: "★★★★☆"
    },

    {
        id: 7,
        name: "Sony WH-1000XM5",
        category: "Headphones",
        price: 29990,
        icon: "🎧",
        rating: "★★★★★"
    },

    {
        id: 8,
        name: "AirPods Pro 2",
        category: "Wireless Earbuds",
        price: 24900,
        icon: "🎵",
        rating: "★★★★★"
    },

    {
        id: 9,
        name: "Sony Bravia 55\" 4K",
        category: "Smart TV",
        price: 74990,
        icon: "📺",
        rating: "★★★★★"
    },

    {
        id: 10,
        name: "Samsung 65\" QLED TV",
        category: "Smart TV",
        price: 109999,
        icon: "📺",
        rating: "★★★★★"
    },

    {
        id: 11,
        name: "Sony Soundbar 5.1",
        category: "Home Audio",
        price: 34990,
        icon: "🔊",
        rating: "★★★★☆"
    },

    {
        id: 12,
        name: "JBL PartyBox",
        category: "Bluetooth Speaker",
        price: 42999,
        icon: "🔊",
        rating: "★★★★★"
    },

    {
        id: 13,
        name: "Canon EOS Camera",
        category: "Camera",
        price: 89999,
        icon: "📷",
        rating: "★★★★★"
    },

    {
        id: 14,
        name: "DJI Mini Drone",
        category: "Drone",
        price: 75999,
        icon: "🚁",
        rating: "★★★★★"
    },

    {
        id: 15,
        name: "PlayStation 5",
        category: "Gaming Console",
        price: 54990,
        icon: "🎮",
        rating: "★★★★★"
    },

    {
        id: 16,
        name: "Xbox Series X",
        category: "Gaming Console",
        price: 52990,
        icon: "🎮",
        rating: "★★★★☆"
    },

    {
        id: 17,
        name: "Kindle Paperwhite",
        category: "E-Reader",
        price: 16999,
        icon: "📖",
        rating: "★★★★☆"
    },

    {
        id: 18,
        name: "GoPro HERO",
        category: "Action Camera",
        price: 44999,
        icon: "📹",
        rating: "★★★★★"
    }

];


let cart = [];


/* ================= DISPLAY PRODUCTS ================= */

function displayProducts() {

    const container = document.getElementById("products-container");

    container.innerHTML = "";

    document.getElementById("product-count").textContent =
        products.length;

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">
                ${product.icon}
            </div>

            <h3>${product.name}</h3>

            <p class="product-category">
                ${product.category}
            </p>

            <div class="product-rating">
                ${product.rating}
            </div>

            <div class="product-price">
                ₹${product.price.toLocaleString("en-IN")}
            </div>

            <button
                class="add-btn"
                onclick="addToCart(${product.id})">

                + Add to Cart

            </button>

        `;

        container.appendChild(card);

    });
}


/* ================= ADD TO CART ================= */

function addToCart(id) {

    const product = products.find(item => item.id === id);

    cart.push(product);

    updateCart();

}


/* ================= REMOVE ITEM ================= */

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


/* ================= UPDATE CART ================= */

function updateCart() {

    const wrapper =
        document.getElementById("cart-items-wrapper");

    const count =
        document.getElementById("cart-icon-count");

    const total =
        document.getElementById("cart-total");

    const grandTotal =
        document.getElementById("cart-grand-total");


    count.textContent = cart.length;


    if (cart.length === 0) {

        wrapper.innerHTML = `

            <p class="cart-empty">

                🛍️ Your cart is empty
                <br>

                <small>
                    Add some premium products!
                </small>

            </p>

        `;

        total.textContent = "₹0.00";
        grandTotal.textContent = "₹0.00";

        return;
    }


    wrapper.innerHTML = "";


    let totalPrice = 0;


    cart.forEach((item, index) => {

        totalPrice += item.price;


        const cartItem =
            document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <div class="cart-item-icon">
                ${item.icon}
            </div>

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>
                    ₹${item.price.toLocaleString("en-IN")}
                </p>

            </div>

            <button
                class="remove-btn"
                onclick="removeFromCart(${index})">

                ✕

            </button>

        `;


        wrapper.appendChild(cartItem);

    });


    total.textContent =
        "₹" + totalPrice.toLocaleString("en-IN");

    grandTotal.textContent =
        "₹" + totalPrice.toLocaleString("en-IN");

}


/* ================= CHECKOUT ================= */

function checkout() {

    if (cart.length === 0) {

        alert("🛒 Your cart is empty!");

        return;
    }

    alert(
        "🎉 Order placed successfully!\n\n" +
        "Thank you for shopping with QuickCart!"
    );

    cart = [];

    updateCart();
}


/* ================= START ================= */

displayProducts();
updateCart();