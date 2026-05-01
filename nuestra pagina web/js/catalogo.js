const CART_KEY = 'pixelCart';

const products = Array.isArray(window.catalogProducts) ? window.catalogProducts : [];

const productsEl = document.getElementById('products');
const emptyStateEl = document.getElementById('emptyState');
const catalogSearchEl = document.getElementById('catalogSearch');
const categoryFilterEl = document.getElementById('categoryFilter');
const sortFilterEl = document.getElementById('sortFilter');
const resetFiltersEl = document.getElementById('resetFilters');
const toastEl = document.getElementById('catalogToast');
const toastTextEl = document.getElementById('catalogToastText');
const searchForm = document.getElementById('searchForm');
const loadingSpinner = document.getElementById('loadingSpinner');
let toastTimeout;

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const cartCountEl = document.getElementById('cartCount');

    if (!cartCountEl) {
        return;
    }

    if (totalItems > 0) {
        cartCountEl.textContent = totalItems;
        cartCountEl.style.display = 'inline';
    } else {
        cartCountEl.style.display = 'none';
    }
}

function showToast(message) {
    toastTextEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toastEl.classList.remove('show');
    }, 3000);
}

function addToCart(productId) {
    const selectedProduct = products.find(product => product.id === productId);
    if (!selectedProduct) {
        return;
    }

    const cart = getCart();
    const existing = cart.find(item => item.name === selectedProduct.name);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            productId: selectedProduct.id,
            name: selectedProduct.name,
            basePrice: selectedProduct.price,
            price: selectedProduct.price,
            qty: 1,
            image: selectedProduct.image
        });
    }

    saveCart(cart);
    updateCartCount();
    showToast(`${selectedProduct.name} fue agregado al carrito.`);
}

// Product Preview Modal Functions
function getProductDetails(name, description) {
    const productMap = {
        'iPhone 15 Pro Max': { delivery: 'Envío gratis 24-48h', status: 'Nuevo sellado', idealFor: 'Usuarios Apple', specs: ['A17 Pro', '256GB', 'Titanio'] },
        'MacBook Pro 16 M3 Max': { delivery: 'Envío gratis 2-3 días', status: 'Nuevo sellado', idealFor: 'Profesionales', specs: ['M3 Max', '36GB RAM', '1TB SSD'] },
        'iPad Pro 12.9" M2': { delivery: 'Envío gratis 24-48h', status: 'Nuevo sellado', idealFor: 'Creativos', specs: ['Chip M2', '256GB', 'Liquid Retina'] },
        'Samsung Galaxy S24 Ultra': { delivery: 'Envío gratis 24-48h', status: 'Nuevo sellado', idealFor: 'Usuarios Android', specs: ['Snapdragon 8 Gen 3', '12GB RAM', '256GB'] },
        'Dell XPS 15 OLED': { delivery: 'Envío gratis 3-5 días', status: 'Nuevo sellado', idealFor: 'Desarrolladores', specs: ['Intel i9', '32GB RAM', '1TB SSD'] },
        'Samsung Galaxy Tab S9 Ultra': { delivery: 'Envío gratis 24-48h', status: 'Nuevo sellado', idealFor: 'Productividad', specs: ['Snapdragon 8 Gen 2', '12GB RAM', '256GB'] },
        'Edicion Especial Pixel Vision': { delivery: 'Envío gratis 24-48h', status: 'Edición limitada', idealFor: 'Entusiastas tech', specs: ['Tensor G3', '12GB RAM', '128GB'] },
        'Audio Max Elite': { delivery: 'Envío gratis 24-48h', status: 'Nuevo', idealFor: 'Audiofilos', specs: ['Cancelación ruido', '30h batería', 'Hi-Res'] },
        'Nova Touch Series': { delivery: 'Envío gratis 3-5 días', status: 'Nuevo', idealFor: 'Estudiantes', specs: ['Intel i7', '16GB RAM', '512GB SSD'] },
        'Sound Capsule Pro': { delivery: 'Envío gratis 24-48h', status: 'Nuevo', idealFor: 'Música daily', specs: ['ANC adaptivo', '24h batería', 'USB-C'] },
        'Apple iPad Air 5th Gen': { delivery: 'Envío gratis 24-48h', status: 'Nuevo sellado', idealFor: 'Estudiantes', specs: ['Chip M1', '64GB', 'Wi-Fi 6'] }
    };

    return productMap[name] || { 
        delivery: 'Envío gratis 24-48h', 
        status: 'Disponible', 
        idealFor: 'Tecnología premium', 
        specs: ['Alta calidad', 'Garantía 1 año', 'Envío rápido'] 
    };
}

function openProductPreview(product) {
    const modalEl = document.getElementById('productPreviewModal');
    if (!modalEl) {
        return;
    }

    const details = getProductDetails(product.name, '');
    document.getElementById('productPreviewTitle').textContent = product.name;
    document.getElementById('productPreviewPrice').textContent = `$${product.price.toLocaleString()}`;
    document.getElementById('productPreviewImage').src = product.image;
    document.getElementById('productPreviewImage').alt = product.name;
    document.getElementById('productPreviewDescription').textContent = `Excelente ${product.category} con calificación de ${product.rating} estrellas. ${product.stock > 10 ? 'Disponible en stock' : 'Stock limitado'}.`;
    document.getElementById('productPreviewDelivery').textContent = details.delivery;
    document.getElementById('productPreviewStatus').textContent = details.status;
    document.getElementById('productPreviewUse').textContent = details.idealFor;
    document.getElementById('productPreviewSpec1').textContent = details.specs[0];
    document.getElementById('productPreviewSpec2').textContent = details.specs[1];
    document.getElementById('productPreviewSpec3').textContent = details.specs[2];

    const addBtn = document.getElementById('productPreviewAddBtn');
    addBtn.onclick = () => {
        addToCart(product.id);
        bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    };

    bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function renderStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let html = '';
    
    for (let i = 0; i < fullStars; i++) {
        html += '<i class="bi-star-fill"></i>';
    }
    if (hasHalfStar) {
        html += '<i class="bi-star-half"></i>';
    }
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        html += '<i class="bi-star"></i>';
    }
    
    return html;
}

function renderProducts(list) {
    productsEl.innerHTML = list.map(product => `
        <article class="product-card" data-product-id="${product.id}" onclick="openProductPreviewFromCard(${product.id})" style="cursor: pointer;">
            ${product.badge ? `<span class="product-card-badge">${product.badge}</span>` : ''}
            <div class="product-card-image-wrap">
                <img src="${product.image}" alt="${product.name}" class="product-card-image" loading="lazy">
            </div>
            <div class="product-card-content">
                <span class="product-card-category">${product.category}</span>
                <h2>${product.name}</h2>
                <div class="product-card-rating">
                    ${renderStarRating(product.rating)}
                    <span>(${product.reviews.toLocaleString()})</span>
                </div>
                <p class="product-meta">
                    <span class="stock-dot"></span>
                    ${product.stock > 10 ? 'En stock' : `Solo ${product.stock} disponibles`}
                </p>
                <p class="product-price">
                    $${product.price.toLocaleString()}
                    ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice.toLocaleString()}</span>` : ''}
                </p>
                <button type="button" onclick="event.stopPropagation(); addToCart(${product.id})">
                    <i class="bi-cart-plus"></i> Agregar al carrito
                </button>
            </div>
        </article>
    `).join('');

    emptyStateEl.hidden = list.length > 0;
}

function openProductPreviewFromCard(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        openProductPreview(product);
    }
}

function applyFilters() {
    const text = catalogSearchEl.value.trim().toLowerCase();
    const category = categoryFilterEl.value;
    const sort = sortFilterEl.value;

    let filtered = products.filter(product => {
        const matchText = product.name.toLowerCase().includes(text);
        const matchCategory = category === 'all' || product.category === category;
        return matchText && matchCategory;
    });

    if (sort === 'low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProducts(filtered);
}

if (searchForm) {
    searchForm.addEventListener('submit', event => {
        event.preventDefault();
        catalogSearchEl.value = document.getElementById('searchInput').value.trim();
        applyFilters();
    });
}

catalogSearchEl.addEventListener('input', applyFilters);
categoryFilterEl.addEventListener('change', applyFilters);
sortFilterEl.addEventListener('change', applyFilters);

resetFiltersEl.addEventListener('click', () => {
    catalogSearchEl.value = '';
    categoryFilterEl.value = 'all';
    sortFilterEl.value = 'default';
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    applyFilters();
});

window.addToCart = addToCart;
window.openProductPreviewFromCard = openProductPreviewFromCard;

// Handle preview parameter from URL (for deals section)
function handlePreviewFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const previewId = urlParams.get('preview');
    
    if (previewId) {
        const productId = parseInt(previewId, 10);
        const product = products.find(p => p.id === productId);
        
        if (product) {
            // Clear the URL parameter without refreshing
            window.history.replaceState({}, document.title, window.location.pathname);
            // Open the preview modal
            setTimeout(() => {
                openProductPreview(product);
            }, 500);
        }
    }
}

// Handle search parameter from URL
function handleSearchFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    
    if (searchQuery) {
        // Set the search input value
        catalogSearchEl.value = searchQuery;
        
        // Also sync with navbar search input if exists
        const navbarSearchInput = document.getElementById('searchInput');
        if (navbarSearchInput) {
            navbarSearchInput.value = searchQuery;
        }
        
        // Apply filters with the search query
        applyFilters();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('lang') || 'es';
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.value = savedLang;
    }
    if (window.i18n) {
        window.i18n.applyLanguage(savedLang);
    }
    updateCartCount();
    // Handle search from URL parameter first
    handleSearchFromURL();
    // Then apply any other filters
    applyFilters();
    handlePreviewFromURL();
});
