(function () {
    function currentLang() {
        return localStorage.getItem('lang') || 'es';
    }

    function profileDropdownMarkup() {
        var user = window.authStore && typeof window.authStore.getCurrentUser === 'function'
            ? window.authStore.getCurrentUser()
            : null;

        if (!user) {
            return [
                '<li><a class="dropdown-item" href="login.html"><i class="bi-box-arrow-in-right me-2"></i><span data-i18n="profile.login">Iniciar sesion</span></a></li>',
                '<li><a class="dropdown-item" href="login.html#signup"><i class="bi-person-plus-fill me-2"></i><span data-i18n="profile.signup">Registrarse</span></a></li>'
            ].join('');
        }

        return [
            '<li><h6 class="dropdown-header">' + (user.name || user.email) + '</h6></li>',
            '<li><a class="dropdown-item" href="login.html#profile"><i class="bi-person-circle me-2"></i><span data-i18n="profile.my_profile">Mi perfil</span></a></li>',
            '<li><a class="dropdown-item" href="login.html#orders"><i class="bi-box-seam me-2"></i><span data-i18n="profile.my_orders">Mis pedidos</span></a></li>',
            '<li><a class="dropdown-item" href="login.html#lists"><i class="bi-list-stars me-2"></i><span data-i18n="profile.my_lists">Listas</span></a></li>',
            '<li><hr class="dropdown-divider"></li>',
            '<li><a class="dropdown-item" href="#" id="logoutMenuAction"><i class="bi-box-arrow-left me-2"></i><span data-i18n="profile.logout">Cerrar sesion</span></a></li>'
        ].join('');
    }

    function createNavMarkup(activePage) {
        return [
            '<nav class="navbar navbar-expand-lg fixed-top shared-nav" id="mainNav" role="navigation" aria-label="Menu principal">',
            '    <div class="container px-4 px-lg-5">',
            '        <a class="navbar-brand fw-bold d-flex align-items-center" href="index.html">',
            '            <img src="assets/img/p-.png" alt="Technology PIXEL Logo" width="40" height="40" class="me-2">',
            '            <span>Technology PIXEL</span>',
            '        </a>',
            '        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false" aria-label="Alternar navegacion">',
            '            Menu <i class="bi-list" aria-hidden="true"></i>',
            '        </button>',
            '        <div class="collapse navbar-collapse" id="navbarResponsive">',
            '            <form class="d-flex ms-auto me-4 shared-nav-search" id="searchForm" role="search" aria-label="Buscar en el sitio">',
            '                <label for="searchInput" class="visually-hidden">Buscar</label>',
            '                <input class="form-control me-2" id="searchInput" type="search" data-i18n="search.placeholder" data-i18n-attr="placeholder" aria-label="Buscar productos">',
            '                <button class="btn btn-outline-primary" type="submit" aria-label="Enviar busqueda"><i class="bi-search" aria-hidden="true"></i></button>',
            '            </form>',
            '            <ul class="navbar-nav me-4 my-3 my-lg-0">',
            '                <li class="nav-item"><a class="nav-link' + (activePage === 'home' ? ' active' : '') + '" href="index.html"><i class="bi-house-fill me-1" aria-hidden="true"></i><span data-i18n="nav.home">Inicio</span></a></li>',
            '                <li class="nav-item"><a class="nav-link' + (activePage === 'catalogo' ? ' active' : '') + '" href="catalogo.html"><i class="bi-grid-fill me-1" aria-hidden="true"></i><span data-i18n="nav.catalog">Catalogo</span></a></li>',
            '                <li class="nav-item"><a class="nav-link' + (activePage === 'cart' ? ' active' : '') + '" href="cart.html"><i class="bi-cart-fill me-1" aria-hidden="true"></i><span data-i18n="nav.cart">Carrito</span><span id="cartCount" class="badge bg-danger ms-1" style="display: none;">0</span></a></li>',
            '                <li class="nav-item"><a class="nav-link' + (activePage === 'support' ? ' active' : '') + '" href="soporte.html"><i class="bi-headset me-1" aria-hidden="true"></i><span data-i18n="nav.support">Soporte</span></a></li>',
            '                <li class="nav-item dropdown user-dropdown">',
            '                    <a class="nav-link dropdown-toggle' + (activePage === 'login' ? ' active' : '') + '" href="#" id="userMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">',
            '                        <i class="bi-person-fill me-1" aria-hidden="true"></i><span data-i18n="nav.profile">Perfil</span>',
            '                    </a>',
            '                    <ul class="dropdown-menu" aria-labelledby="userMenu">',
            profileDropdownMarkup(),
            '                    </ul>',
            '                </li>',
            '            </ul>',
            '            <label for="langToggle" class="visually-hidden">Seleccionar idioma</label>',
            '            <select id="langToggle" class="form-select form-select-sm me-2" aria-label="Seleccionar idioma">',
            '                <option value="es">ES</option>',
            '                <option value="en">EN</option>',
            '            </select>',
            '            <button id="darkModeToggle" class="btn btn-outline-secondary rounded-pill px-3" aria-label="Alternar modo oscuro">',
            '                <i class="bi-moon-stars-fill" aria-hidden="true"></i>',
            '            </button>',
            '        </div>',
            '    </div>',
            '</nav>'
        ].join('');
    }

    function applySavedTheme() {
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }

    function bindDarkModeToggle() {
        var toggle = document.getElementById('darkModeToggle');
        if (!toggle) {
            return;
        }

        toggle.addEventListener('click', function (event) {
            event.preventDefault();
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
        });
    }

    function bindLanguageToggle() {
        var selector = document.getElementById('langToggle');
        if (!selector) {
            return;
        }

        selector.value = currentLang();
        selector.addEventListener('change', function (event) {
            var lang = event.target.value;
            localStorage.setItem('lang', lang);

            if (window.i18n && typeof window.i18n.applyLanguage === 'function') {
                window.i18n.applyLanguage(lang);
                return;
            }

            document.documentElement.setAttribute('data-lang', lang);
            document.dispatchEvent(new CustomEvent('languageChanged', {
                detail: { lang: lang }
            }));
        });
    }

    function bindSearchForm() {
        var searchForm = document.getElementById('searchForm');
        if (!searchForm) {
            return;
        }

        searchForm.addEventListener('submit', function (event) {
            event.preventDefault();
            var input = document.getElementById('searchInput');
            var query = input ? input.value.trim() : '';
            if (!query) {
                return;
            }
            var params = new URLSearchParams();
            params.set('search', query);
            window.location.href = 'catalogo.html?' + params.toString();
        });
    }

    function bindLogoutAction() {
        var logoutAction = document.getElementById('logoutMenuAction');
        if (!logoutAction) {
            return;
        }

        logoutAction.addEventListener('click', function (event) {
            event.preventDefault();
            if (window.authStore && typeof window.authStore.logoutUser === 'function') {
                window.authStore.logoutUser();
            }
            window.location.href = 'login.html';
        });
    }

    function refreshTranslations() {
        if (window.i18n && typeof window.i18n.applyLanguage === 'function') {
            window.i18n.applyLanguage(currentLang());
        }
    }

    function renderSharedNav() {
        var mount = document.getElementById('sharedNav');
        var activePage = document.body ? document.body.dataset.navActive || '' : '';
        var markup = createNavMarkup(activePage);

        if (mount) {
            mount.innerHTML = markup;
        } else {
            var existingNav = document.getElementById('mainNav') || document.querySelector('nav.navbar');
            if (existingNav) {
                existingNav.outerHTML = markup;
            }
        }

        applySavedTheme();
        bindDarkModeToggle();
        bindLanguageToggle();
        bindSearchForm();
        bindLogoutAction();
        refreshTranslations();
    }

    function initSharedNav() {
        renderSharedNav();
        document.addEventListener('authStateChanged', renderSharedNav);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSharedNav);
    } else {
        initSharedNav();
    }
    
    // Also try to initialize immediately in case DOM is already ready
    if (document.getElementById('sharedNav')) {
        initSharedNav();
    }
})();
