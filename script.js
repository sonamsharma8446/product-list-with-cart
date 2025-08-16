let desserts = [];
let cart = {};

// Fetch dessert data
fetch("data.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("failed to fetch data");
        }
        return response.json();
    })
    .then(data => {
        desserts = data;
        renderFunction();
    })
    .catch(error => {
        console.log(error);
    });

// Render desserts
function renderFunction() {
    const container = document.querySelector(".grid-container");
    container.innerHTML = "";
    desserts.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <picture>
                <source media="(min-width:1024px)" srcset="${item.image.desktop}">
                <source media="(min-width:769px)" srcset="${item.image.tablet}">
                <source media="(max-width:768px)" srcset="${item.image.mobile}">
                <img src="${item.image.thumbnail}" alt="thumbnail">
            </picture>
            <button class="add-to-cart-btn" onclick="addToCart(${index})">
                Add to Cart
            </button>
            <div class="card-content">
                <div>${item.category}</div>
                <div class="item-name"><strong>${item.name}</strong></div>
                <div class="item-price">$${item.price}</div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Add to cart 
function addToCart(index) {
    const name = desserts[index].name;
    cart[name] = (cart[name] || 0) + 1;

    document.querySelector('.cake-para').classList.add("hidden");

    updateCart();
}

// Update cart display
function updateCart() {
    const cartItems = document.querySelector('.cart-items');
    const cartCount = document.querySelector('.cart-count');
    const cartTotal = document.querySelector('.cart-total');

    cartItems.innerHTML = '';
    let total = 0;
    let count = 0;

    for (let name in cart) {
        const quantity = cart[name];
        const price = desserts.find(d => d.name === name).price;
        total += price * quantity;
        count += quantity;

        const li = document.createElement('li');
        li.innerHTML = `
        <div style="display:flex;">
        <div>
        <div class="item-name">${name}</div>
        <div class="item-details">${quantity}x &nbsp &nbsp @ $${price.toFixed(2)} &nbsp   $${(price * quantity).toFixed(2)}</div>
        </div>
        <img src="assets/images/icon-remove-item.svg" class="delete-btn" data-name="${name}" style="width:10%; height:auto; margin-right:10px; cursor:pointer;">
        </div>
    `;
        cartItems.appendChild(li);
    }

    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const dessertName = e.target.dataset.name;
            delete cart[dessertName];
            updateCart();
        });
    });

    cartCount.textContent = count;
    cartTotal.textContent = total.toFixed(2);

    const imageText = document.querySelector('.cake-para');
    if (Object.keys(cart).length === 0) {
        imageText.classList.remove("hidden");
    }
}

// Popup elements
const confirmBtn = document.querySelector('.confirmBtn');
const startNewOrderBtn = document.querySelector('.startNewOrderBtn');
const showCartItems = document.querySelector('.showCartItems'); // ✅ fixed
const showingData = document.querySelector('.showingData');

// Confirm order → show popup
confirmBtn.addEventListener('click', () => {
    showingData.innerHTML = '';

    for (let name in cart) {
        const quantity = cart[name];
        const price = desserts.find(d => d.name === name).price;

        const li = document.createElement('li');
        li.innerHTML = `
        <div class="item-name">${name}</div>
        <div class="item-details">${quantity}x @ $${price.toFixed(2)} = $${(price * quantity).toFixed(2)}</div>
    `;
        showingData.appendChild(li);
    }
    showCartItems.style.display = 'flex'; // show popup
});

// Start new order → clear cart & hide popup
startNewOrderBtn.addEventListener('click', () => {
    cart = {};
    updateCart();
    showCartItems.style.display = 'none';
});
