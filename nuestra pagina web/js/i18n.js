const i18n = (function () {
    const translations = {
        es: {
            "nav.home": "Inicio",
            "nav.catalog": "Catalogo",
            "nav.cart": "Carrito",
            "nav.profile": "Perfil",
            "nav.support": "Soporte",
            "profile.login": "Iniciar sesion",
            "profile.signup": "Registrarse",
            "profile.my_profile": "Mi perfil",
            "profile.my_orders": "Mis pedidos",
            "profile.my_lists": "Listas",
            "profile.logout": "Cerrar sesion",
            "login.page_title": "Cuenta",
            "login.mode.login": "Iniciar sesion",
            "login.mode.signup": "Registrarse",
            "login.status.none": "No hay ninguna sesion activa.",
            "login.status.active": "Sesion activa con {email}.",
            "login.users.title": "Usuarios guardados",
            "login.users.subtitle": "Puedes verlos, iniciar sesion con ellos y borrarlos cuando quieras.",
            "login.session.current": "Sesion actual: ninguna",
            "login.session.current_user": "Sesion actual: {name} - {email}",
            "login.session.logout": "Cerrar sesion actual",
            "login.form.name": "Nombre",
            "login.form.email": "Correo electronico",
            "login.form.password": "Contrasena",
            "login.form.forgot": "Olvidaste tu contrasena?",
            "login.users.empty": "Todavia no has guardado usuarios en este navegador.",
            "login.users.use": "Usar",
            "login.users.delete": "Eliminar",
            "login.users.count_one": "{count} usuario",
            "login.users.count_other": "{count} usuarios",
            "login.users.manage_hint": "Para volver a ver inicio de sesion o cambiar de cuenta, cierra sesion actual.",
            "login.dashboard.profile": "Mi perfil",
            "login.dashboard.orders": "Mis pedidos",
            "login.dashboard.lists": "Listas",
            "login.dashboard.welcome": "Bienvenido a tu cuenta",
            "login.dashboard.guest": "Inicia sesion para ver tu perfil, pedidos y listas.",
            "login.orders.empty": "Todavia no hay pedidos para este usuario.",
            "login.orders.order_id": "Pedido {id}",
            "login.orders.total": "Total: ${total}",
            "login.orders.items": "{count} articulos en este pedido",
            "login.lists.empty": "Todavia no tienes listas guardadas.",
            "login.lists.create": "Crear lista",
            "login.lists.add_item": "Agregar producto",
            "login.lists.pick_product": "Buscar producto del catalogo",
            "login.lists.suggestions": "Productos sugeridos",
            "login.lists.empty_single": "Sin productos por ahora.",
            "login.profile.email": "Email",
            "login.profile.member_since": "Miembro desde",
            "login.profile.summary": "Resumen",
            "login.profile.summary_value": "{orders} pedidos - {lists} listas",
            "login.profile.quick_orders": "Pedidos activos",
            "login.profile.quick_lists": "Listas guardadas",
            "login.profile.quick_support": "Tickets de soporte",
            "login.alert.action_failed": "No se pudo completar la accion.",
            "login.alert.logged_in": "Sesion iniciada correctamente.",
            "login.alert.registered": "Usuario registrado correctamente.",
            "login.alert.password_recovery": "Por ahora la recuperacion de contrasena es manual.",
            "login.alert.delete_user": "Eliminar el usuario {email}?",
            "search.placeholder": "Buscar productos...",
            "hero.title": "La mejor tecnologia en dispositivos y computadoras",
            "hero.lead": "Descubre innovaciones premium en Republica Dominicana. AR previews y recomendaciones AI.",
            "cta.explore": "Explora Catalogo",
            "deals.title": "Ofertas Especiales",
            "deals.item1.title": "iPhone 15 Pro - 20% Off",
            "deals.item1.desc": "Solo por tiempo limitado!",
            "deals.item2.title": "Samsung Galaxy - Bundle Gratis",
            "deals.item2.desc": "Accesorios incluidos.",
            "deals.buy": "Comprar Ahora",
            "categories.title": "Categorias",
            "categories.phones": "Telefonos",
            "categories.laptops": "Laptops",
            "categories.tablets": "Tablets",
            "btn.view": "Ver",
            "featured.title": "Productos Destacados",
            "product.iphone.title": "iPhone 15 Pro",
            "product.iphone.desc": "Ultimo modelo con tecnologia A17 Pro y camara avanzada.",
            "product.samsung.title": "Samsung Galaxy S24",
            "product.samsung.desc": "Pantalla AMOLED de 120Hz y bateria de larga duracion.",
            "product.mac.title": "MacBook Pro M3",
            "product.mac.desc": "Potencia y rendimiento para profesionales creativos.",
            "btn.add": "Agregar",
            "btn.view_ar": "Ver en AR",
            "recommendations.title": "Recomendaciones para Ti",
            "recommendations.fallback": "Explora productos para recomendaciones.",
            "testimonials.title": "Lo que Dicen Nuestros Clientes",
            "news.title": "Noticias Tech",
            "newsletter.title": "Suscribete a Nuestro Newsletter",
            "newsletter.placeholder": "Tu email",
            "newsletter.subscribe": "Enviar",
            "footer.copy": "© Technology PIXEL. Todos los derechos reservados.",
            "footer.payments": "Pagos Seguros",
            "footer.shipping": "Envios Gratis",
            "footer.eco": "Comprometidos con el planeta: Productos sostenibles",
            "footer.privacy": "Privacidad",
            "footer.terms": "Terminos",
            "footer.help": "Ayuda",
            "auth.title.login": "Iniciar Sesion",
            "auth.title.signup": "Registrarse",
            "auth.email.placeholder": "correo@ejemplo.com",
            "auth.email.label": "Correo Electronico",
            "auth.password.placeholder": "Contrasena",
            "auth.password.label": "Contrasena",
            "auth.name.placeholder": "Nombre",
            "auth.name.label": "Nombre",
            "auth.forgot": "Olvidaste tu contrasena?",
            "auth.btn.login": "Iniciar Sesion",
            "auth.btn.signup": "Registrarse",
            "auth.switch.signup": "No tienes cuenta? Registrate",
            "auth.switch.login": "Ya tienes cuenta? Inicia Sesion",
            "alerts.login_success": "Login exitoso!",
            "alerts.incorrect": "Credenciales incorrectas.",
            "alerts.registered": "Registro exitoso! Ahora inicia sesion.",
            "alerts.sending_recovery": "Enviando email de recuperacion... (simulado)",
            "alerts.search": "Buscando: "
        },
        en: {
            "nav.home": "Home",
            "nav.catalog": "Catalog",
            "nav.cart": "Cart",
            "nav.profile": "Profile",
            "nav.support": "Support",
            "profile.login": "Sign in",
            "profile.signup": "Sign up",
            "profile.my_profile": "My profile",
            "profile.my_orders": "My orders",
            "profile.my_lists": "Lists",
            "profile.logout": "Sign out",
            "login.page_title": "Account",
            "login.mode.login": "Sign in",
            "login.mode.signup": "Sign up",
            "login.status.none": "There is no active session.",
            "login.status.active": "Active session with {email}.",
            "login.users.title": "Saved users",
            "login.users.subtitle": "You can view them, sign in with them and delete them whenever you want.",
            "login.session.current": "Current session: none",
            "login.session.current_user": "Current session: {name} - {email}",
            "login.session.logout": "Sign out current session",
            "login.form.name": "Name",
            "login.form.email": "Email",
            "login.form.password": "Password",
            "login.form.forgot": "Forgot your password?",
            "login.users.empty": "There are no saved users in this browser yet.",
            "login.users.use": "Use",
            "login.users.delete": "Delete",
            "login.users.count_one": "{count} user",
            "login.users.count_other": "{count} users",
            "login.users.manage_hint": "To see sign in options again or switch accounts, sign out first.",
            "login.dashboard.profile": "My profile",
            "login.dashboard.orders": "My orders",
            "login.dashboard.lists": "Lists",
            "login.dashboard.welcome": "Welcome to your account",
            "login.dashboard.guest": "Sign in to view your profile, orders and lists.",
            "login.orders.empty": "There are no orders for this user yet.",
            "login.orders.order_id": "Order {id}",
            "login.orders.total": "Total: ${total}",
            "login.orders.items": "{count} items in this order",
            "login.lists.empty": "You do not have any saved lists yet.",
            "login.lists.create": "Create list",
            "login.lists.add_item": "Add item",
            "login.lists.pick_product": "Search catalog products",
            "login.lists.suggestions": "Suggested products",
            "login.lists.empty_single": "No items yet.",
            "login.profile.email": "Email",
            "login.profile.member_since": "Member since",
            "login.profile.summary": "Summary",
            "login.profile.summary_value": "{orders} orders - {lists} lists",
            "login.profile.quick_orders": "Active orders",
            "login.profile.quick_lists": "Saved lists",
            "login.profile.quick_support": "Support tickets",
            "login.alert.action_failed": "The action could not be completed.",
            "login.alert.logged_in": "Signed in successfully.",
            "login.alert.registered": "User registered successfully.",
            "login.alert.password_recovery": "Password recovery is manual for now.",
            "login.alert.delete_user": "Delete user {email}?",
            "search.placeholder": "Search products...",
            "hero.title": "The best technology in devices and computers",
            "hero.lead": "Discover premium innovations in the Dominican Republic. AR previews and AI recommendations.",
            "cta.explore": "Explore Catalog",
            "deals.title": "Special Offers",
            "deals.item1.title": "iPhone 15 Pro - 20% Off",
            "deals.item1.desc": "Only for a limited time!",
            "deals.item2.title": "Samsung Galaxy - Free Bundle",
            "deals.item2.desc": "Accessories included.",
            "deals.buy": "Buy Now",
            "categories.title": "Categories",
            "categories.phones": "Phones",
            "categories.laptops": "Laptops",
            "categories.tablets": "Tablets",
            "btn.view": "View",
            "featured.title": "Featured Products",
            "product.iphone.title": "iPhone 15 Pro",
            "product.iphone.desc": "Latest model with A17 Pro and advanced camera.",
            "product.samsung.title": "Samsung Galaxy S24",
            "product.samsung.desc": "120Hz AMOLED display and long-lasting battery.",
            "product.mac.title": "MacBook Pro M3",
            "product.mac.desc": "Power and performance for creative professionals.",
            "btn.add": "Add",
            "btn.view_ar": "View in AR",
            "recommendations.title": "Recommendations for You",
            "recommendations.fallback": "Explore products to get recommendations.",
            "testimonials.title": "What Our Customers Say",
            "news.title": "Tech News",
            "newsletter.title": "Subscribe to Our Newsletter",
            "newsletter.placeholder": "Your email",
            "newsletter.subscribe": "Subscribe",
            "footer.copy": "© Technology PIXEL. All rights reserved.",
            "footer.payments": "Secure Payments",
            "footer.shipping": "Free Shipping",
            "footer.eco": "Committed to the planet: Sustainable products",
            "footer.privacy": "Privacy",
            "footer.terms": "Terms",
            "footer.help": "Help",
            "auth.title.login": "Sign In",
            "auth.title.signup": "Sign Up",
            "auth.email.placeholder": "email@example.com",
            "auth.email.label": "Email",
            "auth.password.placeholder": "Password",
            "auth.password.label": "Password",
            "auth.name.placeholder": "Name",
            "auth.name.label": "Name",
            "auth.forgot": "Forgot your password?",
            "auth.btn.login": "Sign In",
            "auth.btn.signup": "Sign Up",
            "auth.switch.signup": "Don't have an account? Sign up",
            "auth.switch.login": "Already have an account? Sign in",
            "alerts.login_success": "Login successful!",
            "alerts.incorrect": "Incorrect credentials.",
            "alerts.registered": "Registered successfully! Now sign in.",
            "alerts.sending_recovery": "Sending recovery email... (simulated)",
            "alerts.search": "Searching: "
        }
    };

    function t(key, lang, params) {
        lang = lang || localStorage.getItem('lang') || document.documentElement.getAttribute('data-lang') || 'es';
        var text = (translations[lang] && translations[lang][key]) || key;

        if (params && typeof text === 'string') {
            Object.keys(params).forEach(function (paramKey) {
                text = text.replace(new RegExp('\\{' + paramKey + '\\}', 'g'), params[paramKey]);
            });
        }

        return text;
    }

    function applyLanguage(lang) {
        localStorage.setItem('lang', lang);
        document.documentElement.setAttribute('data-lang', lang);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const attr = el.getAttribute('data-i18n-attr') || 'text';
            const translation = t(key, lang);

            if (attr === 'placeholder') el.setAttribute('placeholder', translation);
            else if (attr === 'value') el.value = translation;
            else if (attr === 'html') el.innerHTML = translation;
            else el.textContent = translation;
        });

        document.querySelectorAll('[data-i18n-attr][data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const attr = el.getAttribute('data-i18n-attr');
            const translation = t(key, lang);
            if (attr) el.setAttribute(attr, translation);
        });

        document.dispatchEvent(new CustomEvent('languageChanged', {
            detail: { lang: lang }
        }));
    }

    function init() {
        const saved = localStorage.getItem('lang') || document.documentElement.getAttribute('data-lang') || 'es';
        const selector = document.getElementById('langToggle');
        if (selector) selector.value = saved;
        applyLanguage(saved);
        if (selector) selector.addEventListener('change', event => applyLanguage(event.target.value));
    }

    return { init, applyLanguage, t };
})();

window.i18n = i18n;

if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => i18n.init());
}
