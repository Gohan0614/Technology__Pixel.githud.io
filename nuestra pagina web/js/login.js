(function () {
    const authPageTitle = document.getElementById('authStatusBox');
    const loginForm = document.getElementById('loginForm');
    const nameField = document.getElementById('pageNameField');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const nameInput = document.getElementById('name');
    const statusBox = document.getElementById('authStatusBox');
    const submitBtn = document.getElementById('authSubmitBtn');
    const showLoginBtn = document.getElementById('showLoginBtn');
    const showSignupBtn = document.getElementById('showSignupBtn');
    const forgotLink = document.getElementById('pageForgotLink');
    const savedUsersList = document.getElementById('savedUsersList');
    const userCountChip = document.getElementById('userCountChip');
    const currentSessionText = document.getElementById('currentSessionText');
    const logoutBtn = document.getElementById('logoutBtn');
    const accountAccessCard = document.getElementById('accountAccessCard');
    const authModeSwitch = document.getElementById('authModeSwitch');
    const savedUsersSection = document.getElementById('savedUsersSection');
    const savedUsersHeader = document.getElementById('savedUsersHeader');
    const currentSessionBar = document.getElementById('currentSessionBar');
    const profileContent = document.getElementById('profileContent');
    const ordersContent = document.getElementById('ordersContent');
    const listsContent = document.getElementById('listsContent');
    const createListForm = document.getElementById('createListForm');
    const newListName = document.getElementById('newListName');
    const catalogProductsDatalist = document.getElementById('catalogProductsDatalist');
    const dashboardTabs = Array.from(document.querySelectorAll('.dashboard-tab'));
    const dashboardPanels = {
        profile: document.getElementById('panelProfile'),
        orders: document.getElementById('panelOrders'),
        lists: document.getElementById('panelLists')
    };

    let isLoginMode = true;

    function t(key, fallback) {
        return window.i18n && typeof window.i18n.t === 'function' ? window.i18n.t(key) : fallback;
    }

    function tp(key, fallback, params) {
        return window.i18n && typeof window.i18n.t === 'function'
            ? window.i18n.t(key, null, params)
            : fallback;
    }

    function escapeHtml(value) {
        return String(value || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function setMode(mode) {
        isLoginMode = mode === 'login';
        submitBtn.textContent = isLoginMode ? t('login.mode.login', 'Iniciar sesion') : t('login.mode.signup', 'Registrarse');
        nameField.classList.toggle('d-none', isLoginMode);
        forgotLink.classList.toggle('d-none', !isLoginMode);
        showLoginBtn.classList.toggle('active', isLoginMode);
        showSignupBtn.classList.toggle('active', !isLoginMode);
    }

    function getCurrentUser() {
        return window.authStore && typeof window.authStore.getCurrentUser === 'function'
            ? window.authStore.getCurrentUser()
            : null;
    }

    function getCatalogProducts() {
        return Array.isArray(window.catalogProducts) ? window.catalogProducts : [];
    }

    function renderProductDatalist() {
        if (!catalogProductsDatalist) {
            return;
        }

        catalogProductsDatalist.innerHTML = getCatalogProducts().map(product => `<option value="${escapeHtml(product.name)}"></option>`).join('');
    }

    function syncAccessState() {
        const currentUser = getCurrentUser();
        const isLoggedIn = !!currentUser;

        if (accountAccessCard) {
            accountAccessCard.classList.toggle('compact', isLoggedIn);
        }

        if (authModeSwitch) {
            authModeSwitch.classList.toggle('d-none', isLoggedIn);
        }

        if (loginForm) {
            loginForm.classList.toggle('d-none', isLoggedIn);
        }

        if (savedUsersSection) {
            savedUsersSection.classList.remove('d-none');
        }

        if (savedUsersHeader) {
            savedUsersHeader.classList.toggle('d-none', isLoggedIn);
        }

        if (savedUsersList) {
            savedUsersList.classList.toggle('d-none', isLoggedIn);
        }

        if (currentSessionBar) {
            currentSessionBar.classList.remove('d-none');
        }

        if (!currentUser) {
            return;
        }

        currentSessionText.textContent = tp('login.users.manage_hint', 'Para volver a ver inicio de sesion o cambiar de cuenta, cierra sesion actual.', {});
    }

    function getSupportTicketCount(user) {
        if (!user) {
            return 0;
        }

        try {
            const tickets = JSON.parse(localStorage.getItem('supportTickets') || '[]');
            return tickets.filter(ticket => (ticket.userEmail || ticket.email || '').toLowerCase() === String(user.email || '').toLowerCase()).length;
        } catch (error) {
            return 0;
        }
    }

    function renderSession() {
        const currentUser = getCurrentUser();

        if (currentUser) {
            statusBox.className = 'alert alert-success py-2 px-3 small';
            statusBox.textContent = tp('login.status.active', 'Sesion activa con ' + currentUser.email + '.', { email: currentUser.email });
        } else {
            statusBox.className = 'alert alert-info py-2 px-3 small';
            statusBox.textContent = t('login.status.none', 'No hay ninguna sesion activa.');
            currentSessionText.textContent = t('login.session.current', 'Sesion actual: ninguna');
        }
    }

    function renderUsers() {
        const users = window.authStore.getUsers();
        const currentUser = getCurrentUser();
        userCountChip.textContent = users.length === 1
            ? tp('login.users.count_one', '1 usuario', { count: users.length })
            : tp('login.users.count_other', users.length + ' usuarios', { count: users.length });

        if (!users.length) {
            savedUsersList.innerHTML = '<div class="empty-block">' + t('login.users.empty', 'Todavia no has guardado usuarios en este navegador.') + '</div>';
            renderSession();
            syncAccessState();
            return;
        }

        savedUsersList.innerHTML = users.map(user => {
            const isCurrent = currentUser && currentUser.email === user.email;
            return `
                <div class="user-list-item${isCurrent ? ' active' : ''}">
                    <div>
                        <strong>${escapeHtml(user.name || 'Usuario sin nombre')}</strong>
                        <p class="mb-0 text-secondary">${escapeHtml(user.email)}</p>
                    </div>
                    <div class="d-flex gap-2 flex-wrap">
                        <button type="button" class="btn btn-outline-primary btn-sm" data-action="fill-login" data-email="${escapeHtml(user.email)}">${t('login.users.use', 'Usar')}</button>
                        <button type="button" class="btn btn-outline-danger btn-sm" data-action="delete-user" data-email="${escapeHtml(user.email)}">${t('login.users.delete', 'Eliminar')}</button>
                    </div>
                </div>
            `;
        }).join('');

        renderSession();
        syncAccessState();
    }

    function renderProfilePanel() {
        const user = getCurrentUser();
        if (!user) {
            profileContent.innerHTML = '<div class="empty-block">' + t('login.dashboard.guest', 'Inicia sesion para ver tu perfil, pedidos y listas.') + '</div>';
            return;
        }

        const supportTicketCount = getSupportTicketCount(user);

        profileContent.innerHTML = `
            <div class="d-grid gap-3">
                <div>
                    <span class="user-chip"><i class="bi-person-check-fill"></i>${escapeHtml(user.name || 'Usuario')}</span>
                </div>
                <div class="row g-3">
                    <div class="col-md-6">
                        <div class="user-list-item h-100">
                            <div>
                                <div class="small text-secondary">${t('login.profile.email', 'Email')}</div>
                                <strong>${escapeHtml(user.email)}</strong>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="user-list-item h-100">
                            <div>
                                <div class="small text-secondary">${t('login.profile.member_since', 'Miembro desde')}</div>
                                <strong>${new Date(user.createdAt).toLocaleDateString()}</strong>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="row g-3">
                    <div class="col-md-4">
                        <div class="user-list-item h-100">
                            <div class="small text-secondary">${t('login.profile.quick_orders', 'Pedidos activos')}</div>
                            <strong>${(user.orders || []).length}</strong>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="user-list-item h-100">
                            <div class="small text-secondary">${t('login.profile.quick_lists', 'Listas guardadas')}</div>
                            <strong>${(user.lists || []).length}</strong>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="user-list-item h-100">
                            <div class="small text-secondary">${t('login.profile.quick_support', 'Tickets de soporte')}</div>
                            <strong>${supportTicketCount}</strong>
                        </div>
                    </div>
                </div>
                <div class="user-list-item">
                    <div>
                        <div class="small text-secondary">${t('login.profile.summary', 'Resumen')}</div>
                        <strong>${tp('login.profile.summary_value', (user.orders || []).length + ' pedidos - ' + (user.lists || []).length + ' listas', {
                            orders: (user.orders || []).length,
                            lists: (user.lists || []).length
                        })}</strong>
                    </div>
                </div>
            </div>
        `;
    }

    function renderOrdersPanel() {
        const user = getCurrentUser();
        if (!user || !user.orders || !user.orders.length) {
            ordersContent.innerHTML = '<div class="empty-block">' + t('login.orders.empty', 'Todavia no hay pedidos para este usuario.') + '</div>';
            return;
        }

        ordersContent.innerHTML = user.orders.map(order => `
            <article class="order-card mb-3">
                <div class="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
                    <div>
                        <div class="small text-secondary">${tp('login.orders.order_id', 'Pedido ' + escapeHtml(order.id), { id: escapeHtml(order.id) })}</div>
                        <strong>${new Date(order.date).toLocaleDateString()}</strong>
                    </div>
                    <span class="order-status"><i class="bi-check2-circle"></i>${escapeHtml(order.status)}</span>
                </div>
                <div class="small text-secondary mb-2">${tp('login.orders.items', order.items.length + ' articulos en este pedido', { count: order.items.length })}</div>
                <div class="small mb-2">${order.items.map(item => `${escapeHtml(item.name)} x${item.qty}`).join(' · ')}</div>
                <strong>${tp('login.orders.total', 'Total: $' + Number(order.total).toFixed(2), { total: Number(order.total).toFixed(2) })}</strong>
            </article>
        `).join('');
    }

    function renderListsPanel() {
        const user = getCurrentUser();
        if (!user || !user.lists || !user.lists.length) {
            listsContent.innerHTML = '<div class="empty-block">' + t('login.lists.empty', 'Todavia no tienes listas guardadas.') + '</div>';
            return;
        }

        listsContent.innerHTML = user.lists.map(list => `
            <article class="list-card mb-3">
                <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                    <strong>${escapeHtml(list.name)}</strong>
                    <button type="button" class="btn btn-outline-danger btn-sm" data-action="delete-list" data-list-id="${escapeHtml(list.id)}">${t('login.users.delete', 'Eliminar')}</button>
                </div>
                <form class="row g-2 mb-3" data-action="add-list-item" data-list-id="${escapeHtml(list.id)}">
                    <div class="col-sm-8">
                        <input class="form-control" name="itemName" type="text" list="catalogProductsDatalist" placeholder="${t('login.lists.pick_product', 'Buscar producto del catalogo')}" />
                    </div>
                    <div class="col-sm-4 d-grid">
                        <button class="btn btn-outline-primary" type="submit">${t('login.lists.add_item', 'Agregar producto')}</button>
                    </div>
                </form>
                <div class="small text-secondary mb-2">${t('login.lists.suggestions', 'Productos sugeridos')}</div>
                <div class="product-suggestions mb-3">
                    ${getCatalogProducts().slice(0, 6).map(product => `
                        <button type="button" class="product-suggestion-btn" data-action="fill-list-item" data-list-id="${escapeHtml(list.id)}" data-product-name="${escapeHtml(product.name)}">
                            ${escapeHtml(product.name)}
                        </button>
                    `).join('')}
                </div>
                <div>
                    ${(list.items || []).length ? (list.items || []).map((item, index) => `
                        <span class="list-item-pill">
                            ${escapeHtml(item)}
                            <button type="button" class="btn btn-link btn-sm p-0 text-danger text-decoration-none" data-action="remove-list-item" data-list-id="${escapeHtml(list.id)}" data-item-index="${index}"><i class="bi-x-lg"></i></button>
                        </span>
                    `).join('') : '<div class="small text-secondary">' + t('login.lists.empty_single', 'Sin productos por ahora.') + '</div>'}
                </div>
            </article>
        `).join('');
    }

    function renderDashboard() {
        renderProfilePanel();
        renderOrdersPanel();
        renderListsPanel();
    }

    function showSection(section) {
        Object.entries(dashboardPanels).forEach(([key, panel]) => {
            panel.hidden = key !== section;
        });
        dashboardTabs.forEach(tab => tab.classList.toggle('active', tab.dataset.section === section));
        window.location.hash = section;
    }

    function syncSectionFromHash() {
        const section = (window.location.hash || '#profile').replace('#', '');
        const validSection = dashboardPanels[section] ? section : 'profile';
        showSection(validSection);
    }

    loginForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const name = nameInput.value.trim();

        const result = isLoginMode
            ? window.authStore.loginUser({ email: email, password: password })
            : window.authStore.registerUser({ name: name, email: email, password: password });

        if (!result.ok) {
            ui.notify(result.message || t('login.alert.action_failed', 'No se pudo completar la accion.'), { type: 'error', title: 'Cuenta' });
            return;
        }

        ui.notify(isLoginMode ? t('login.alert.logged_in', 'Sesion iniciada correctamente.') : t('login.alert.registered', 'Usuario registrado correctamente.'), { type: 'success', title: 'Cuenta' });
        loginForm.reset();
        if (!isLoginMode) {
            setMode('login');
            emailInput.value = result.user.email;
        }
        renderUsers();
        renderDashboard();
        syncSectionFromHash();
    });

    forgotLink.addEventListener('click', function (event) {
        event.preventDefault();
        ui.notify(t('login.alert.password_recovery', 'Por ahora la recuperacion de contrasena es manual.'), { type: 'info', title: 'Recuperacion' });
    });

    showLoginBtn.addEventListener('click', function () { setMode('login'); });
    showSignupBtn.addEventListener('click', function () { setMode('signup'); window.location.hash = 'signup'; });

    logoutBtn.addEventListener('click', function () {
        window.authStore.logoutUser();
        renderUsers();
        renderDashboard();
    });

    savedUsersList.addEventListener('click', async function (event) {
        const button = event.target.closest('button[data-action]');
        if (!button) {
            return;
        }

        const email = button.dataset.email;
        const action = button.dataset.action;

        if (action === 'fill-login') {
            const user = window.authStore.getUsers().find(item => item.email === email);
            if (!user) {
                return;
            }

            const result = window.authStore.loginUser({ email: user.email, password: user.password });
            if (!result.ok) {
                ui.notify(result.message || t('login.alert.action_failed', 'No se pudo completar la accion.'), { type: 'error', title: 'Cuenta' });
                return;
            }

            renderUsers();
            renderDashboard();
            return;
        }

        if (action === 'delete-user') {
            const confirmed = await ui.confirm(tp('login.alert.delete_user', 'Eliminar el usuario ' + email + '?', { email: email }), {
                title: 'Eliminar usuario',
                confirmText: 'Eliminar',
                cancelText: 'Cancelar'
            });
            if (!confirmed) {
                return;
            }

            const result = window.authStore.deleteUser(email);
            if (!result.ok) {
                ui.notify(result.message || 'No se pudo eliminar el usuario.', { type: 'error', title: 'Usuarios' });
                return;
            }

            renderUsers();
            renderDashboard();
        }
    });

    dashboardTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            showSection(tab.dataset.section);
        });
    });

    createListForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const result = window.authStore.addList(newListName.value);
        if (!result.ok) {
            ui.notify(result.message || 'No se pudo crear la lista.', { type: 'error', title: 'Listas' });
            return;
        }
        newListName.value = '';
        renderDashboard();
        showSection('lists');
    });

    listsContent.addEventListener('submit', function (event) {
        const form = event.target.closest('form[data-action="add-list-item"]');
        if (!form) {
            return;
        }

        event.preventDefault();
        const input = form.querySelector('input[name="itemName"]');
        const listId = form.dataset.listId;
        const result = window.authStore.addListItem(listId, input.value);
        if (!result.ok) {
            ui.notify(result.message || 'No se pudo guardar el producto.', { type: 'error', title: 'Listas' });
            return;
        }
        input.value = '';
        renderDashboard();
        showSection('lists');
    });

    listsContent.addEventListener('click', function (event) {
        const button = event.target.closest('button[data-action]');
        if (!button) {
            return;
        }

        const action = button.dataset.action;
        const listId = button.dataset.listId;

        if (action === 'fill-list-item') {
            const productName = button.dataset.productName || '';
            const form = button.closest('.list-card')?.querySelector('form[data-action="add-list-item"]');
            const input = form?.querySelector('input[name="itemName"]');
            if (input) {
                input.value = productName;
                input.focus();
            }
            return;
        }

        if (action === 'delete-list') {
            const result = window.authStore.deleteList(listId);
            if (!result.ok) {
                ui.notify(result.message || 'No se pudo eliminar la lista.', { type: 'error', title: 'Listas' });
                return;
            }
        }

        if (action === 'remove-list-item') {
            const index = Number(button.dataset.itemIndex);
            const result = window.authStore.removeListItem(listId, index);
            if (!result.ok) {
                ui.notify(result.message || 'No se pudo quitar el producto.', { type: 'error', title: 'Listas' });
                return;
            }
        }

        renderDashboard();
        showSection('lists');
    });

    document.addEventListener('authStateChanged', function () {
        renderUsers();
        renderDashboard();
    });

    document.addEventListener('languageChanged', function () {
        setMode(isLoginMode ? 'login' : 'signup');
        renderUsers();
        renderDashboard();
        renderProductDatalist();
    });

    window.addEventListener('hashchange', function () {
        if (window.location.hash === '#signup') {
            setMode('signup');
            return;
        }
        syncSectionFromHash();
    });

    document.addEventListener('DOMContentLoaded', function () {
        if (window.i18n && typeof window.i18n.init === 'function') {
            window.i18n.init();
        }
        if (window.location.hash === '#signup') {
            setMode('signup');
        } else {
            setMode('login');
        }
        renderProductDatalist();
        renderUsers();
        renderDashboard();
        syncSectionFromHash();
    });
})();


