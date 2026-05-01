(function () {
    const CART_KEY = 'pixelCart';

    function getPixelCart() {
        try {
            return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
        } catch (error) {
            return [];
        }
    }

    function savePixelCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    function normalizeCategory(value) {
        const category = (value || '').toString().trim().toLowerCase();
        const map = {
            telefonos: 'smartphone',
            smartphones: 'smartphone',
            smartphone: 'smartphone',
            laptops: 'laptop',
            laptop: 'laptop',
            tablets: 'tablet',
            tablet: 'tablet'
        };

        return map[category] || category;
    }

    function replaceProducts(apiProducts) {
        if (!Array.isArray(apiProducts)) {
            return;
        }

        const normalized = apiProducts.map(product => ({
            id: product.id,
            name: product.name,
            category: normalizeCategory(product.category),
            price: Number(product.price),
            originalPrice: Number(product.originalPrice ?? product.price),
            stock: Number(product.stock ?? 0),
            rating: Number(product.rating ?? 4.7),
            reviews: Number(product.reviews ?? 0),
            image: product.image || 'https://via.placeholder.com/300x200?text=Producto',
            basePrice: Number(product.basePrice ?? product.price),
            badge: product.badge || null
        }));

        products.splice(0, products.length, ...normalized);
    }

    function syncPriceRange() {
        const priceFilter = document.getElementById('priceFilter');
        if (!priceFilter || !Array.isArray(products)) {
            return;
        }

        const maxProductPrice = Math.max(...products.map(product => Number(product.price) || 0), 0);
        const upperBound = Math.max(2500, Math.ceil(maxProductPrice / 100) * 100);
        priceFilter.max = upperBound;

        if (Number(priceFilter.value) > upperBound) {
            priceFilter.value = upperBound;
        }
    }

    const originalApplyFilters = applyFilters;
    window.applyFilters = function patchedApplyFilters() {
        syncPriceRange();

        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter && categoryFilter.value !== 'all') {
            const selected = normalizeCategory(categoryFilter.value);
            if (selected !== categoryFilter.value) {
                categoryFilter.value = selected;
            }
        }

        return originalApplyFilters();
    };

    async function initCatalogApi() {
        const loadingSpinner = document.getElementById('loadingSpinner');
        if (loadingSpinner) loadingSpinner.classList.add('active');

        try {
            const response = await fetch('/api/productos');
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();
            if (!Array.isArray(data) || !data.length) {
                return;
            }

            replaceProducts(data);
            syncPriceRange();
            window.applyFilters();
        } catch (error) {
            console.warn('No se pudo cargar la API de productos. Se mantienen los datos locales.', error);
        } finally {
            if (loadingSpinner) loadingSpinner.classList.remove('active');
        }
    }

    initCatalogApi();
})();
