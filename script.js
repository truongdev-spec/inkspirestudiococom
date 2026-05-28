// Product Data
const products = [
    {
        id: 1,
        name: "Nature & Outdoor T-Shirt - Mountain View",
        price: 29.99,
        originalPrice: 39.99,
        description: "Embrace the beauty of nature with our Mountain View t-shirt. Made from premium organic cotton, this comfortable tee features a stunning mountain landscape design perfect for outdoor enthusiasts.",
        images: [
            "Products/1/main-image-1.jpeg",
            "Products/1/main-image-2.jpeg",
            "Products/1/main-image-3.jpeg",
            "Products/1/main-image-4.jpeg",
            "Products/1/main-image-5.jpeg",
            "Products/1/main-image-6.jpeg",
            "Products/1/main-image-7.jpeg"
        ],
        variants: ["S", "M", "L", "XL", "XXL"],
        colors: ["White", "Black", "Gray", "Navy"]
    },
    {
        id: 2,
        name: "Nature & Outdoor T-Shirt - Forest Trail",
        price: 27.99,
        originalPrice: 34.99,
        description: "Explore the wilderness with our Forest Trail t-shirt. Featuring a serene forest path design, this shirt is perfect for hiking enthusiasts and nature lovers who appreciate the great outdoors.",
        images: [
            "Products/2/main-image-2.jpeg",
            "Products/2/main-image-3.jpeg",
            "Products/2/main-image-4.jpeg",
            "Products/2/main-image-5.jpeg",
            "Products/2/main-image-6.jpeg",
            "Products/2/main-image-7.jpeg",
            "Products/2/main-image-8.jpeg"
        ],
        variants: ["S", "M", "L", "XL", "XXL"],
        colors: ["Green", "Brown", "Black", "Gray"]
    },
    {
        id: 3,
        name: "Nature & Outdoor T-Shirt - Sunset Valley",
        price: 32.99,
        originalPrice: 42.99,
        description: "Capture the magic of golden hour with our Sunset Valley t-shirt. This beautiful design showcases a breathtaking sunset over a peaceful valley, perfect for those who love nature's most spectacular moments.",
        images: [
            "Products/3/main-image-1.jpeg",
            "Products/3/main-image-2.jpeg",
            "Products/3/main-image-3.jpeg",
            "Products/3/main-image-4.jpeg",
            "Products/3/main-image-5.jpeg",
            "Products/3/main-image-6.jpeg",
            "Products/3/main-image-7.jpeg",
            "Products/3/main-image-8.jpeg",
            "Products/3/main-image-9.jpeg",
            "Products/3/main-image-10.jpeg"
        ],
        variants: ["S", "M", "L", "XL", "XXL"],
        colors: ["Orange", "Purple", "Black", "White"]
    },
    {
        id: 4,
        name: "Nature & Outdoor T-Shirt - Ocean Waves",
        price: 34.99,
        originalPrice: 44.99,
        description: "Feel the rhythm of the ocean with our Ocean Waves t-shirt. This stunning design captures the power and beauty of crashing waves, perfect for beach lovers and ocean enthusiasts.",
        images: [
            "Products/4/main-image-1.jpeg",
            "Products/4/main-image-2.jpeg",
            "Products/4/main-image-3.jpeg",
            "Products/4/main-image-4.jpeg",
            "Products/4/main-image-5.jpeg",
            "Products/4/main-image-6.jpeg",
            "Products/4/main-image-7.jpeg"
        ],
        variants: ["S", "M", "L", "XL", "XXL"],
        colors: ["Blue", "Teal", "White", "Black"]
    },
    {
        id: 5,
        name: "Nature & Outdoor T-Shirt - Desert Dunes",
        price: 26.99,
        originalPrice: 32.99,
        description: "Experience the serene beauty of the desert with our Desert Dunes t-shirt. This minimalist design features rolling sand dunes under a vast sky, perfect for those who appreciate desert landscapes.",
        images: [
            "Products/5/main-image-1.jpeg",
            "Products/5/main-image-2.jpeg",
            "Products/5/main-image-3.jpeg",
            "Products/5/main-image-4.jpeg",
            "Products/5/main-image-5.jpeg",
            "Products/5/main-image-6.jpeg",
            "Products/5/main-image-7.jpeg",
            "Products/5/main-image-8.jpeg"
        ],
        variants: ["S", "M", "L", "XL", "XXL"],
        colors: ["Sand", "Tan", "Brown", "White"]
    },
    {
        id: 6,
        name: "Nature & Outdoor T-Shirt - Alpine Lake",
        price: 31.99,
        originalPrice: 41.99,
        description: "Discover the tranquility of alpine waters with our Alpine Lake t-shirt. This peaceful design features a crystal-clear mountain lake surrounded by peaks, perfect for nature lovers and outdoor adventurers.",
        images: [
            "Products/6/main-image-1.jpeg",
            "Products/6/main-image-2.jpeg",
            "Products/6/main-image-3.jpeg",
            "Products/6/main-image-4.jpeg",
            "Products/6/main-image-5.jpeg",
            "Products/6/main-image-6.jpeg",
            "Products/6/main-image-7.jpeg"
        ],
        variants: ["S", "M", "L", "XL", "XXL"],
        colors: ["Blue", "Green", "Gray", "White"]
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

// Update cart badge
function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'inline' : 'none';
    }
}

// Add to cart
function addToCart(productId, size, color, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => 
        item.id === productId && 
        item.size === size && 
        item.color === color
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.images[0],
            size: size,
            color: color,
            quantity: quantity
        });
    }

    saveCart();
    showToast('Product added to cart!');
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    showToast('Product removed from cart');
}

// Update quantity
function updateQuantity(index, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(index);
        return;
    }
    cart[index].quantity = newQuantity;
    saveCart();
    renderCart();
}

// Render cart
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="text-center">Your cart is empty</p>';
        if (cartTotal) cartTotal.textContent = '$0.00';
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h5 class="cart-item-title">${item.name}</h5>
                    <p class="cart-item-price">$${item.price.toFixed(2)} ${item.originalPrice ? `<span class="product-original-price">$${item.originalPrice.toFixed(2)}</span>` : ''}</p>
                    <p>Size: ${item.size} | Color: ${item.color}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${index}, ${item.quantity - 1})">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity(${index}, parseInt(this.value))">
                        <button class="quantity-btn" onclick="updateQuantity(${index}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });

    cartContainer.innerHTML = html;
    if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Show toast notification
function showToast(message, isError = false) {
    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'error' : ''}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Product detail page functionality
function initProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) return;
    
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Set main image
    const mainImage = document.getElementById('main-product-image');
    if (mainImage) {
        mainImage.src = product.images[0];
        mainImage.alt = product.name;
    }

    // Set thumbnails
    const thumbnailContainer = document.getElementById('thumbnail-container');
    if (thumbnailContainer) {
        let html = '';
        product.images.forEach((image, index) => {
            html += `<img src="${image}" alt="Thumbnail ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${image}', this)">`;
        });
        thumbnailContainer.innerHTML = html;
    }

    // Set product info
    const productName = document.getElementById('product-name');
    const productPrice = document.getElementById('product-price');
    const productOriginalPrice = document.getElementById('product-original-price');
    const productDescription = document.getElementById('product-description');

    if (productName) productName.textContent = product.name;
    if (productPrice) productPrice.textContent = `$${product.price.toFixed(2)}`;
    if (productOriginalPrice) productOriginalPrice.textContent = `$${product.originalPrice.toFixed(2)}`;
    if (productDescription) productDescription.textContent = product.description;

    // Set variants
    const sizeContainer = document.getElementById('size-container');
    if (sizeContainer) {
        let html = '';
        product.variants.forEach(size => {
            html += `<button class="variant-btn" onclick="selectSize(this, '${size}')">${size}</button>`;
        });
        sizeContainer.innerHTML = html;
    }

    // Set colors
    const colorContainer = document.getElementById('color-container');
    if (colorContainer) {
        let html = '';
        product.colors.forEach(color => {
            html += `<button class="variant-btn" onclick="selectColor(this, '${color}')">${color}</button>`;
        });
        colorContainer.innerHTML = html;
    }

    // Add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.onclick = () => {
            const selectedSize = document.querySelector('#size-container .variant-btn.active');
            const selectedColor = document.querySelector('#color-container .variant-btn.active');
            
            if (!selectedSize || !selectedColor) {
                showToast('Please select size and color', true);
                return;
            }
            
            addToCart(productId, selectedSize.textContent, selectedColor.textContent);
        };
    }
}

// Change main image
function changeMainImage(src, thumbnail) {
    const mainImage = document.getElementById('main-product-image');
    if (mainImage) {
        mainImage.src = src;
    }
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');
}

// Select size
function selectSize(btn, size) {
    document.querySelectorAll('#size-container .variant-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Select color
function selectColor(btn, color) {
    document.querySelectorAll('#color-container .variant-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Render products on product list page
function renderProducts() {
    const productContainer = document.getElementById('products-container');
    if (!productContainer) return;

    let html = '';
    products.forEach(product => {
        html += `
            <div class="col-md-4 col-sm-6">
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.images[0]}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-price">
                            $${product.price.toFixed(2)}
                            ${product.originalPrice ? `<span class="product-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                        </p>
                        <a href="product-detail.html?id=${product.id}" class="btn btn-primary">View Details</a>
                        <button class="btn btn-secondary" onclick="addToCart(${product.id}, 'M', 'White')">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    });

    productContainer.innerHTML = html;
}

// Render featured products on home page
function renderFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;

    // Show first 4 products as featured
    const featuredProducts = products.slice(0, 4);
    let html = '';
    
    featuredProducts.forEach(product => {
        html += `
            <div class="col-md-3 col-sm-6">
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.images[0]}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-price">
                            $${product.price.toFixed(2)}
                            ${product.originalPrice ? `<span class="product-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                        </p>
                        <a href="product-detail.html?id=${product.id}" class="btn btn-primary">View Details</a>
                    </div>
                </div>
            </div>
        `;
    });

    featuredContainer.innerHTML = html;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartBadge();
    
    // Check current page and initialize accordingly
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'products.html' || currentPage === '') {
        renderProducts();
    } else if (currentPage === 'product-detail.html') {
        initProductDetail();
    } else if (currentPage === 'cart.html') {
        renderCart();
    } else if (currentPage === 'index.html' || currentPage === '') {
        renderFeaturedProducts();
    }
});

// Contact form submission
function submitContactForm(event) {
    event.preventDefault();
    showToast('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

// Newsletter subscription
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    if (email) {
        showToast('Thank you for subscribing to our newsletter!');
        event.target.reset();
    } else {
        showToast('Please enter a valid email address', true);
    }
}
