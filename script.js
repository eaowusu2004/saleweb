const products = [
    {
        id: 1,
        title: "[24-hour delivery+Cash on delivery]2pcs/set Portable Inflatable Lazy Sofa With Foot Pedal",
        price: 450.00,
        oldPrice: 800.00,
        discount: 44,
        image: "images/WhatsApp Image 2025-12-30 at 07.40.30.jpeg",
        badge: "Save 44%"
    },
    {
        id: 2,
        title: "[24-hour delivery+Cash on delivery] 3M telescopic ladder, aluminum one-touch telescopic foldable ladder",
        price: 1400.00,
        oldPrice: 2200.00,
        discount: 36,
        image: "images/WhatsApp Image 2025-12-30 at 07.40.32.jpeg",
        badge: "Save 36%"
    },
    {
        id: 3,
        title: "[24-hour delivery+Cash on delivery] 50% OFF Super Ergonomic Pillow",
        price: 520.00,
        oldPrice: 780.00,
        discount: 33,
        image: "images/WhatsApp Image 2025-12-30 at 07.40.40.jpeg",
        badge: "Save 33%"
    },
    {
        id: 4,
        title: "45L Motorcycle Trunk - High-Visibility Reflective Strips, Waterproof",
        price: 800.00,
        oldPrice: 1800.00,
        discount: 55,
        image: "images/WhatsApp Image 2025-12-30 at 07.40.41.jpeg",
        badge: "Save 55%"
    },
    {
        id: 5,
        title: "Smart Mouthwash Dispenser - Automatic Sensor, USB Rechargeable",
        price: 500.00,
        oldPrice: 1000.00,
        discount: 50,
        image: "images/WhatsApp Image 2025-12-30 at 07.40.42.jpeg",
        badge: "Save 50%"
    },
    {
        id: 6,
        title: "[24-hour delivery] Portable Ice Maker Machine for Home Countertop",
        price: 1500.00,
        oldPrice: 3000.00,
        discount: 50,
        image: "images/WhatsApp Image 2025-12-30 at 07.40.43.jpeg",
        badge: "Save 50%"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupModalEvents();
});

function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(product => `
        <article class="product-card">
            <div class="product-image-wrapper">
                <span class="discount-badge">${product.badge}</span>
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">
                    <span class="current-price">₵${product.price.toFixed(2)}</span>
                    <span class="old-price">₵${product.oldPrice.toFixed(2)}</span>
                </div>
                <button class="quick-shop-btn" onclick="openQuickShop(${product.id})">Quick Shop</button>
            </div>
        </article>
    `).join('');
}

// Modal Logic
const modal = document.getElementById('quick-shop-modal');
const closeModalBtn = document.querySelector('.close-modal');

window.openQuickShop = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Populate modal
    document.getElementById('modal-img').src = product.image;
    document.getElementById('modal-title').innerText = product.title;
    document.getElementById('modal-price').innerText = `₵${product.price.toFixed(2)}`;
    document.getElementById('modal-old-price').innerText = `₵${product.oldPrice.toFixed(2)}`;
    document.getElementById('modal-discount').innerText = product.badge;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scroll
};

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

closeModalBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Cart Logic (Basic Increment)
const addToCartBtn = document.getElementById('add-to-cart-btn');
const cartCountElement = document.querySelector('.cart-count');
let cartCount = 0;

addToCartBtn.addEventListener('click', () => {
    const qty = parseInt(document.getElementById('qty-input').value) || 1;
    cartCount += qty;
    cartCountElement.innerText = cartCount;

    // Optional feedback
    addToCartBtn.innerText = "Added!";
    setTimeout(() => addToCartBtn.innerText = "Add to cart", 1500);
    closeModal();
});
