const CART_KEY = 'pixelCart';
const PRODUCT_MARKUP = 1.12;
const SHIPPING_FEE = 350; // Envío dentro de RD

const t = key => (window.i18n ? window.i18n.t(key) : key);
const ui = window.appUi || {
    notify(message) { window.alert(message); }
};

const cartItemsEl = document.getElementById('cartItems');
const checkoutBtn = document.getElementById('checkoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const darkModeToggle = document.getElementById('darkModeToggle');
const searchForm = document.getElementById('searchForm');
const authModal = document.getElementById('authModal');
const authForm = document.getElementById('authForm');
const authTitle = document.getElementById('authTitle');
const authBtn = document.getElementById('authBtn');
const switchAuth = document.getElementById('switchAuth');
const nameField = document.getElementById('nameField');
const forgotLink = document.getElementById('forgotLink');

let isLogin = true;

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

function setAuthMode(mode) {
    isLogin = mode === 'login';
    authTitle.textContent = t(isLogin ? 'auth.title.login' : 'auth.title.signup');
    authBtn.textContent = t(isLogin ? 'auth.btn.login' : 'auth.btn.signup');
    switchAuth.textContent = t(isLogin ? 'auth.switch.signup' : 'auth.switch.login');
    nameField.classList.toggle('d-none', isLogin);
    forgotLink.classList.toggle('d-none', !isLogin);
}

function applyProductMarkup(price) {
    return Number((parseFloat(price) * PRODUCT_MARKUP).toFixed(2));
}

function normalizeCart(cart) {
    let changed = false;

    const normalized = cart.map(item => {
        const basePrice = parseFloat(item.basePrice ?? item.price);
        const nextItem = { ...item };

        if (!Number.isFinite(basePrice)) {
            return nextItem;
        }

        if (nextItem.basePrice === undefined) {
            nextItem.basePrice = basePrice;
            changed = true;
        }

        const adjustedPrice = applyProductMarkup(basePrice);
        if (parseFloat(nextItem.price) !== adjustedPrice) {
            nextItem.price = adjustedPrice;
            changed = true;
        }

        return nextItem;
    });

    if (changed) {
        saveCart(normalized);
    }

    return normalized;
}

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
        return Array.isArray(cart) ? normalizeCart(cart) : [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatPrice(value) {
    return `RD$${value.toFixed(2)}`;
}

function renderEmptyCart() {
    cartItemsEl.innerHTML = `
        <div class="empty-cart">
            <div class="empty-cart-icon"><i class="bi-cart-x"></i></div>
            <h2 data-i18n="cart.empty_title">${t('cart.empty_title')}</h2>
            <p data-i18n="cart.empty_text">${t('cart.empty_text')}</p>
            <a href="catalogo.html" class="shop-btn" data-i18n="cart.empty_cta">${t('cart.empty_cta')}</a>
        </div>
    `;
    if (window.i18n) {
        window.i18n.applyLanguage(localStorage.getItem('lang') || 'es');
    }
    checkoutBtn.disabled = true;
    updateSummary(0, 0, 0, 0);
    updateCartCount();
}

function createItemMarkup(item, index) {
    const image = item.image || 'https://via.placeholder.com/220x220?text=Producto';
    const unitPrice = parseFloat(item.price);
    const itemSubtotal = unitPrice * item.qty;

    return `
        <article class="cart-item">
            <div class="cart-item-image-wrap">
                <img src="${image}" alt="${item.name}" class="cart-item-image">
            </div>
            <div class="cart-item-content">
                <h2 class="cart-item-title">${item.name}</h2>
                <p class="cart-item-stock">${t('cart.stock')}</p>
                <p class="cart-item-note">${t('cart.delivery_note')}</p>
                <p class="cart-item-soldby">${t('cart.sold_by')} <strong>Technology PIXEL</strong></p>
                <p class="cart-item-subtotal">${t('cart.item_subtotal')} <strong>${formatPrice(itemSubtotal)}</strong></p>

                <div class="cart-item-actions">
                    <div class="quantity-control" aria-label="Control de cantidad">
                        <button class="qty-btn" type="button" onclick="updateQty(${index}, -1)">-</button>
                        <span class="qty-value">${item.qty}</span>
                        <button class="qty-btn" type="button" onclick="updateQty(${index}, 1)">+</button>
                    </div>
                    <button class="action-link" type="button" onclick="removeItem(${index})">${t('cart.remove')}</button>
                </div>
            </div>
            <div class="cart-item-price">${formatPrice(unitPrice)}</div>
        </article>
    `;
}

function renderCart() {
    const cart = getCart();

    if (!cart.length) {
        renderEmptyCart();
        return;
    }

    cartItemsEl.innerHTML = cart.map(createItemMarkup).join('');
    checkoutBtn.disabled = false;
    updateSummaryFromCart(cart);
    updateCartCount();
}

function updateQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) {
        return;
    }

    cart[index].qty = Math.max(1, cart[index].qty + delta);
    saveCart(cart);
    renderCart();
}

function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function clearCart() {
    localStorage.removeItem(CART_KEY);
    renderCart();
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

function updateSummary(productCount, subtotal, shipping, total) {
    document.getElementById('cartToolbarSummary').textContent = `${productCount} ${t('cart.items')}`;
    document.getElementById('cartFooterCount').textContent = productCount;
    document.getElementById('cartFooterSubtotal').textContent = formatPrice(subtotal);
    document.getElementById('summaryCount').textContent = productCount;
    document.getElementById('summarySubtotal').textContent = formatPrice(subtotal);
    document.getElementById('productsTotal').textContent = formatPrice(subtotal);
    document.getElementById('shipping').textContent = formatPrice(shipping);
    document.getElementById('total').textContent = formatPrice(total);
}

function updateSummaryFromCart(cart) {
    const productCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + parseFloat(item.price) * item.qty, 0);
    const shipping = cart.length ? SHIPPING_FEE : 0;
    const total = subtotal + shipping;

    updateSummary(productCount, subtotal, shipping, total);
}

function checkout() {
    const cart = getCart();

    if (!cart.length) {
        ui.notify(t('cart.empty_title'), { type: 'warning', title: 'Carrito' });
        return;
    }

    // Show checkout modal
    const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    checkoutModal.show();
    
    // Populate products
    populateCheckoutProducts(cart);
    
    // Calculate totals
    updateCheckoutTotals(cart);
}

function populateCheckoutProducts(cart) {
    const container = document.getElementById('checkoutProducts');
    let html = '';
    
    cart.forEach(item => {
        const price = applyProductMarkup(item.basePrice || item.price);
        html += `
            <div class="d-flex align-items-center mb-2 pb-2 border-bottom">
                <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover;" class="me-3 rounded">
                <div class="flex-grow-1">
                    <div class="fw-medium">${item.name}</div>
                    <div class="small text-muted">Cantidad: ${item.qty}</div>
                </div>
                <div class="fw-bold">$${(price * item.qty).toFixed(2)}</div>
            </div>
        `;
    });
    
    container.innerHTML = html || '<p class="text-muted">No hay productos</p>';
}

function updateCheckoutTotals(cart) {
    const subtotal = cart.reduce((sum, item) => {
        const price = applyProductMarkup(item.basePrice || item.price);
        return sum + (price * item.qty);
    }, 0);
    
    // Shipping fee (flat rate like Amazon)
    const shipping = SHIPPING_FEE;
    
    // Tax (estimated 8%)
const taxRate = 0.18; // ITBIS 18%
    const tax = subtotal * taxRate;
    
    // Total
    const total = subtotal + shipping + tax;
    
    document.getElementById('checkoutShipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('checkoutTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

// Place order handler
document.addEventListener('DOMContentLoaded', function() {
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', function() {
            const form = document.getElementById('addressForm');
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            
            // Save address (in a real app, this would go to a backend)
            const address = {
                country: document.getElementById('country').value,
                fullName: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value,
                address2: document.getElementById('address2').value,
                city: document.getElementById('city').value,
                state: document.getElementById('state').value,
                zipCode: document.getElementById('zipCode').value
            };
            
            localStorage.setItem('pixelUserAddress', JSON.stringify(address));
            
            ui.notify('Pedido realizado con exito. Gracias por tu compra.', { type: 'success', title: 'Pedido' });
            clearCart();
            bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
        });
    }
});

searchForm.addEventListener('submit', event => {
    event.preventDefault();
    const query = document.getElementById('searchInput').value.trim();

    if (!query) {
        ui.notify(t('search.empty'), { type: 'warning', title: 'Busqueda' });
        return;
    }

    const params = new URLSearchParams();
    params.set('search', query);
    window.location.href = `catalogo.html?${params.toString()}`;
});

switchAuth.addEventListener('click', event => {
    event.preventDefault();
    setAuthMode(isLogin ? 'signup' : 'login');
});

authForm.addEventListener('submit', event => {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const name = document.getElementById('name').value || '';

    if (isLogin) {
        const result = window.authStore.loginUser({ email, password });
        if (result.ok) {
            ui.notify(t('alerts.login_success'), { type: 'success', title: 'Cuenta' });
            bootstrap.Modal.getInstance(authModal).hide();
        } else {
            ui.notify(result.message || t('alerts.incorrect'), { type: 'error', title: 'Cuenta' });
        }
    } else {
        const result = window.authStore.registerUser({ name, email, password });
        if (!result.ok) {
            ui.notify(result.message || 'No se pudo registrar.', { type: 'error', title: 'Registro' });
            return;
        }

        ui.notify(t('alerts.registered'), { type: 'success', title: 'Registro' });
        setAuthMode('login');
    }
});

forgotLink.addEventListener('click', event => {
    event.preventDefault();
    ui.notify(t('alerts.sending_recovery'), { type: 'info', title: 'Recuperacion' });
});

clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', checkout);

window.updateQty = updateQty;
window.removeItem = removeItem;
window.setAuthMode = setAuthMode;

renderCart();

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('lang') || 'es';
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.value = savedLang;
    }
    if (window.i18n) {
        window.i18n.applyLanguage(savedLang);
    }
    setAuthMode('login');
    renderCart();
});
