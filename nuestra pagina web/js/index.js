// Dark mode
const ui = window.appUi || {
    notify(message) { window.alert(message); }
};

document.getElementById('darkModeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

// Fade-in
document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(20px)';
});

setTimeout(() => {
    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
    });
}, 100);

// Search Form
document.getElementById('searchForm').addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('searchInput').value.trim();

    if (!q) {
        ui.notify(i18n.t('search.empty'), { type: 'warning', title: 'Busqueda' });
        return;
    }

    const params = new URLSearchParams();
    params.set('search', q);
    window.location.href = `catalogo.html?${params.toString()}`;
});

const authModal = document.getElementById('authModal');
const authForm = document.getElementById('authForm');
const authTitle = document.getElementById('authTitle');
const authBtn = document.getElementById('authBtn');
const switchAuth = document.getElementById('switchAuth');
const nameField = document.getElementById('nameField');
const forgotLink = document.getElementById('forgotLink');
let isLogin = true;

function setAuthMode(mode) {
    isLogin = mode === 'login';
    authTitle.textContent = i18n.t(isLogin ? 'auth.title.login' : 'auth.title.signup');
    authBtn.textContent = i18n.t(isLogin ? 'auth.btn.login' : 'auth.btn.signup');
    switchAuth.textContent = i18n.t(isLogin ? 'auth.switch.signup' : 'auth.switch.login');
    nameField.classList.toggle('d-none', isLogin);
    forgotLink.classList.toggle('d-none', !isLogin);
}

switchAuth.addEventListener('click', e => {
    e.preventDefault();
    setAuthMode(isLogin ? 'signup' : 'login');
});

authForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const name = document.getElementById('name').value || '';

    if (isLogin) {
        const result = window.authStore.loginUser({ email, password });
        if (result.ok) {
            ui.notify(i18n.t('alerts.login_success'), { type: 'success', title: 'Cuenta' });
            bootstrap.Modal.getInstance(authModal).hide();
        } else {
            ui.notify(result.message || i18n.t('alerts.incorrect'), { type: 'error', title: 'Cuenta' });
        }
    } else {
        const result = window.authStore.registerUser({ name, email, password });
        if (!result.ok) {
            ui.notify(result.message || 'No se pudo registrar.', { type: 'error', title: 'Registro' });
            return;
        }

        ui.notify(i18n.t('alerts.registered'), { type: 'success', title: 'Registro' });
        switchAuth.click();
    }
});

forgotLink.addEventListener('click', e => {
    e.preventDefault();
    ui.notify(i18n.t('alerts.sending_recovery'), { type: 'info', title: 'Recuperacion' });
});

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
        e.preventDefault();
        ui.notify(i18n.t('newsletter.subscribe'), { type: 'success', title: 'Newsletter' });
    });
}

const CART_KEY = 'pixelCart';
const VIEWED_KEY = 'viewed';
const PRODUCT_MARKUP = 1.12;
const PRODUCT_DETAILS = {
    'iPhone 15 Pro': {
        description: 'Pantalla ProMotion, construccion en titanio y una camara principal lista para fotos nitidas y video cinematografico.',
        delivery: 'Llega entre 24 y 48 horas.',
        status: 'Nuevo y disponible ahora mismo.',
        idealFor: 'Foto, video, redes y uso premium diario.',
        specs: ['A17 Pro', 'Camara Pro', 'Titanio']
    },
    'Samsung Galaxy S24': {
        description: 'Un Android premium con pantalla brillante, rendimiento rapido y bateria preparada para un dia largo.',
        delivery: 'Entrega rapida en todo el pais.',
        status: 'Top ventas esta semana.',
        idealFor: 'Multitarea, contenido y productividad.',
        specs: ['AMOLED 120Hz', 'Galaxy AI', 'Carga rapida']
    },
    'MacBook Pro M3': {
        description: 'Laptop potente para trabajo creativo, edicion, diseno y tareas exigentes con autonomia sobresaliente.',
        delivery: 'Despacho asegurado con empaque premium.',
        status: 'Equipo de alto rendimiento.',
        idealFor: 'Diseno, programacion y edicion profesional.',
        specs: ['Chip M3', 'Pantalla Retina', 'Bateria durable']
    },
    'iPad Pro': {
        description: 'Tablet avanzada con gran pantalla, experiencia fluida y espacio perfecto para trabajar o crear desde cualquier lugar.',
        delivery: 'Disponible para envio inmediato.',
        status: 'Stock limitado.',
        idealFor: 'Ilustracion, estudio y entretenimiento.',
        specs: ['Liquid Retina', 'Apple Pencil', 'Ultrafino']
    },
    'Google Pixel 8': {
        description: 'Experiencia Android limpia con fotografia computacional y funciones inteligentes integradas en el sistema.',
        delivery: 'Entrega express en zonas principales.',
        status: 'Excelente relacion calidad precio.',
        idealFor: 'Fotos, IA y uso comodo diario.',
        specs: ['Pixel Camera', 'Android puro', 'IA integrada']
    },

};

function applyProductMarkup(price) {
    return Number((parseFloat(price) * PRODUCT_MARKUP).toFixed(2));
}

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(name, price, image, btn) {
    const cart = getCart();
    const existing = cart.find(item => item.name === name);
    const basePrice = parseFloat(price);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, basePrice, price: applyProductMarkup(basePrice), qty: 1, image });
    }

    saveCart(cart);
    updateCartCount();

    const viewed = JSON.parse(localStorage.getItem(VIEWED_KEY) || '[]');
    if (!viewed.includes(name)) {
        viewed.push(name);
        localStorage.setItem(VIEWED_KEY, JSON.stringify(viewed));
    }

    if (btn && btn.classList.contains('btn-add-responsive')) {
        updateButtonToQuantity(btn, name);
    }
}

function getProductDetails(name, fallbackDescription) {
    return PRODUCT_DETAILS[name] || {
        description: fallbackDescription || i18n.t('recommendation.desc'),
        delivery: 'Entrega disponible en 24 a 72 horas.',
        status: 'Disponible para compra.',
        idealFor: 'Uso diario y tecnologia premium.',
        specs: ['Alta demanda', 'Garantia local', 'Envio rapido']
    };
}

function openProductPreview({ name, price, image, description }) {
    const modalEl = document.getElementById('productPreviewModal');
    if (!modalEl) {
        return;
    }

    const details = getProductDetails(name, description);
    document.getElementById('productPreviewTitle').textContent = name;
    document.getElementById('productPreviewPrice').textContent = `$${Number(price).toFixed(2)}`;
    document.getElementById('productPreviewImage').src = image;
    document.getElementById('productPreviewImage').alt = name;
    document.getElementById('productPreviewDescription').textContent = details.description;
    document.getElementById('productPreviewDelivery').textContent = details.delivery;
    document.getElementById('productPreviewStatus').textContent = details.status;
    document.getElementById('productPreviewUse').textContent = details.idealFor;
    document.getElementById('productPreviewSpec1').textContent = details.specs[0];
    document.getElementById('productPreviewSpec2').textContent = details.specs[1];
    document.getElementById('productPreviewSpec3').textContent = details.specs[2];

    const addBtn = document.getElementById('productPreviewAddBtn');
    addBtn.onclick = () => addToCart(name, price, image, addBtn);

    bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const cartCountEl = document.getElementById('cartCount');

    if (totalItems > 0) {
        cartCountEl.textContent = totalItems;
        cartCountEl.style.display = 'inline';
    } else {
        cartCountEl.style.display = 'none';
    }
}

function updateButtonToQuantity(btn, name) {
    const cart = getCart();
    const item = cart.find(cartItem => cartItem.name === name);

    if (item) {
        const container = btn.parentElement;
        container.innerHTML = `
            <div class="quantity-control d-flex align-items-center justify-content-end" data-product-name="${name}">
                <button class="btn btn-outline-secondary btn-sm" onclick="changeQty('${name}', -1)">-</button>
                <span class="mx-2 fw-bold">${item.qty}</span>
                <button class="btn btn-outline-secondary btn-sm" onclick="changeQty('${name}', 1)">+</button>
            </div>
        `;
    }
}

function buildAddButtonMarkup() {
    return `<button class="btn btn-primary btn-sm btn-add-responsive" data-i18n="btn.add">Agregar</button>`;
}

function resetQuantityToAddButton(name) {
    const controls = document.querySelectorAll(`.quantity-control[data-product-name="${name}"]`);
    controls.forEach(control => {
        const container = control.parentElement;
        if (!container) {
            return;
        }

        container.innerHTML = buildAddButtonMarkup();
    });
}

function handleRecommendationAdd(btn) {
    const card = btn.closest('.card');
    if (!card) {
        return;
    }

    const name = card.querySelector('.card-title').textContent;
    const priceText = card.querySelector('.h5').textContent;
    const price = priceText.replace('$', '');
    const image = card.querySelector('.card-img-top').src;
    addToCart(name, price, image, btn);
}

function changeQty(name, delta) {
    const cart = getCart();
    const item = cart.find(cartItem => cartItem.name === name);

    if (item) {
        item.qty = Math.max(0, item.qty + delta);

        if (item.qty === 0) {
            const index = cart.indexOf(item);
            cart.splice(index, 1);
            resetQuantityToAddButton(name);
        } else {
            const controls = document.querySelectorAll(`.quantity-control[data-product-name="${name}"]`);
            controls.forEach(control => {
                const span = control.querySelector('span');
                if (span) {
                    span.textContent = item.qty;
                }
            }); 
        }

        saveCart(cart);
        updateCartCount();
    }
}

window.changeQty = changeQty;
window.setAuthMode = setAuthMode;
window.handleRecommendationAdd = handleRecommendationAdd;

document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-add-responsive');
    if (!btn) {
        const card = e.target.closest('.product-preview-card, #recommendations .card');
        if (!card || e.target.closest('a, button')) {
            return;
        }

        const nameEl = card.querySelector('.card-title');
        const priceEl = card.querySelector('.h5');
        const imageEl = card.querySelector('.card-img-top');
        const descriptionEl = card.querySelector('.card-text');

        if (!nameEl || !priceEl || !imageEl) {
            return;
        }

        openProductPreview({
            name: nameEl.textContent.trim(),
            price: priceEl.textContent.replace('$', '').trim(),
            image: imageEl.src,
            description: descriptionEl ? descriptionEl.textContent.trim() : ''
        });
        return;
    }

    e.preventDefault();
    handleRecommendationAdd(btn);
});

updateCartCount();

function getRecommendations() {
    const cart = getCart();
    const allProducts = [
        { name: 'iPhone 15 Pro', price: 999.99, image: 'https://www.apple.com/newsroom/images/2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/article/Apple-iPhone-15-Pro-lineup-hero-230912_Full-Bleed-Image.jpg.large.jpg' },
        { name: 'Samsung Galaxy S24', price: 899.99, image: 'https://images.samsung.com/levant/smartphones/galaxy-s24-ultra/images/galaxy-s24-ultra-highlights-color-titanium-blue-back-mo.jpg?imbypass=true' },
        { name: 'MacBook Pro M3', price: 1999.99, image: 'https://www.apple.com/newsroom/images/2023/10/apple-unveils-new-macbook-pro-featuring-m3-chips/tile/Apple-MacBook-Pro-2up-231030.jpg.landing-big_2x.jpg' },
        { name: 'iPad Pro', price: 1099.99, image: 'https://cdn.wccftech.com/wp-content/uploads/2023/04/M2-iPad-Pro-series-1.jpg' },
        { name: 'Google Pixel 8', price: 799.99, image: 'https://www.androidheadlines.com/wp-content/uploads/2023/09/Google-Pixel-8-Pro-High-Quality-Renders-jpg.webp' }
    ];

    const cartNames = cart.map(item => item.name);
    return allProducts.filter(product => !cartNames.includes(product.name)).slice(0, 3);
}

const recsContainer = document.querySelector('#recommendations .row');
const recs = getRecommendations();

recsContainer.innerHTML = recs.map(product => `
    <div class="col-md-4">
        <div class="card h-100 product-preview-card" data-product-name="${product.name}">
            <img src="${product.image}" class="card-img-top" alt="${product.name}" loading="lazy">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title fw-bold">${product.name}</h5>
                <p class="card-text">${i18n.t('recommendation.desc')}</p>
                <div class="d-flex justify-content-between align-items-center mt-auto">
                    <span class="h5 text-primary fw-bold">$${product.price.toFixed(2)}</span>
                    <button class="btn btn-primary btn-sm btn-add-responsive" data-i18n="btn.add" onclick="handleRecommendationAdd(this)">Agregar</button>
                </div>
            </div>
        </div>
    </div>
`).join('') || `<p class="text-center text-same">${i18n.t('recommendations.fallback')}</p>`;

i18n.applyLanguage();
