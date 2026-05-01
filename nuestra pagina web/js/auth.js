(function () {
    const USERS_KEY = 'pixelUsers';
    const SESSION_KEY = 'pixelCurrentUser';

    function normalizeEmail(email) {
        return String(email || '').trim().toLowerCase();
    }

    function buildDefaultOrders(email) {
        return [
            {
                id: 'PX-' + Date.now().toString().slice(-6),
                date: new Date().toISOString(),
                status: 'Entregado',
                total: 1299.99,
                items: [
                    { name: 'iPhone 15 Pro', qty: 1 },
                    { name: 'Sony WH-1000XM5', qty: 1 }
                ],
                email: email
            }
        ];
    }

    function buildDefaultLists() {
        return [
            {
                id: 'list-favorites',
                name: 'Favoritos',
                items: ['MacBook Pro M3', 'iPad Pro']
            },
            {
                id: 'list-save-later',
                name: 'Guardar para despues',
                items: ['Samsung Galaxy S24']
            }
        ];
    }

    function normalizeUserRecord(user) {
        if (!user) {
            return user;
        }

        return {
            ...user,
            orders: Array.isArray(user.orders) ? user.orders : buildDefaultOrders(user.email),
            lists: Array.isArray(user.lists) ? user.lists : buildDefaultLists()
        };
    }

    function readUsers() {
        try {
            const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
            return Array.isArray(users) ? users.filter(user => user && user.email).map(normalizeUserRecord) : [];
        } catch (error) {
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function setLegacySession(user) {
        if (user) {
            localStorage.setItem('user', user.email);
            localStorage.setItem('pass', user.password);
            localStorage.setItem('name', user.name || '');
        } else {
            localStorage.removeItem('user');
            localStorage.removeItem('pass');
            localStorage.removeItem('name');
        }
    }

    function emitAuthState(user) {
        document.dispatchEvent(new CustomEvent('authStateChanged', {
            detail: {
                user: user || null,
                loggedIn: !!user
            }
        }));
    }

    function getCurrentUser() {
        const email = normalizeEmail(localStorage.getItem(SESSION_KEY));
        if (!email) {
            return null;
        }

        return readUsers().find(user => normalizeEmail(user.email) === email) || null;
    }

    function setCurrentUser(user) {
        if (user) {
            localStorage.setItem(SESSION_KEY, normalizeEmail(user.email));
            setLegacySession(user);
        } else {
            localStorage.removeItem(SESSION_KEY);
            setLegacySession(null);
        }

        emitAuthState(user || null);
    }

    function migrateLegacyUser() {
        const legacyEmail = normalizeEmail(localStorage.getItem('user'));
        const legacyPassword = localStorage.getItem('pass');

        if (!legacyEmail || !legacyPassword) {
            return;
        }

        const users = readUsers();
        const exists = users.some(user => normalizeEmail(user.email) === legacyEmail);

        if (!exists) {
            users.push({
                name: (localStorage.getItem('name') || '').trim(),
                email: legacyEmail,
                password: legacyPassword,
                createdAt: new Date().toISOString(),
                orders: buildDefaultOrders(legacyEmail),
                lists: buildDefaultLists()
            });
            saveUsers(users);
        }

        localStorage.setItem(SESSION_KEY, legacyEmail);
    }

    function registerUser(payload) {
        const users = readUsers();
        const email = normalizeEmail(payload.email);
        const password = String(payload.password || '').trim();
        const name = String(payload.name || '').trim();

        if (!email || !password) {
            return { ok: false, message: 'Completa correo y contrasena.' };
        }

        if (users.some(user => normalizeEmail(user.email) === email)) {
            return { ok: false, message: 'Ese correo ya esta registrado.' };
        }

        const user = {
            name,
            email,
            password,
            createdAt: new Date().toISOString(),
            orders: buildDefaultOrders(email),
            lists: buildDefaultLists()
        };

        users.push(user);
        saveUsers(users);
        setCurrentUser(user);
        return { ok: true, user };
    }

    function loginUser(payload) {
        const email = normalizeEmail(payload.email);
        const password = String(payload.password || '').trim();
        const user = readUsers().find(item => normalizeEmail(item.email) === email);

        if (!user || user.password !== password) {
            return { ok: false, message: 'Correo o contrasena incorrectos.' };
        }

        setCurrentUser(user);
        return { ok: true, user };
    }

    function logoutUser() {
        setCurrentUser(null);
        return { ok: true };
    }

    function deleteUser(email) {
        const normalizedEmail = normalizeEmail(email);
        const users = readUsers();
        const nextUsers = users.filter(user => normalizeEmail(user.email) !== normalizedEmail);

        if (nextUsers.length === users.length) {
            return { ok: false, message: 'No se encontro el usuario.' };
        }

        saveUsers(nextUsers);

        const currentUser = getCurrentUser();
        if (currentUser && normalizeEmail(currentUser.email) === normalizedEmail) {
            setCurrentUser(null);
        } else {
            emitAuthState(currentUser);
        }

        return { ok: true };
    }

    function updateCurrentUser(updater) {
        const currentUser = getCurrentUser();
        if (!currentUser) {
            return { ok: false, message: 'No hay una sesion activa.' };
        }

        const users = readUsers();
        const index = users.findIndex(user => normalizeEmail(user.email) === normalizeEmail(currentUser.email));
        if (index === -1) {
            return { ok: false, message: 'No se encontro el usuario actual.' };
        }

        const updatedUser = normalizeUserRecord(updater({ ...users[index] }));
        users[index] = updatedUser;
        saveUsers(users);
        setCurrentUser(updatedUser);
        return { ok: true, user: updatedUser };
    }

    function addList(name) {
        const trimmedName = String(name || '').trim();
        if (!trimmedName) {
            return { ok: false, message: 'Escribe un nombre para la lista.' };
        }

        return updateCurrentUser(user => {
            user.lists = Array.isArray(user.lists) ? user.lists.slice() : [];
            user.lists.push({
                id: 'list-' + Date.now(),
                name: trimmedName,
                items: []
            });
            return user;
        });
    }

    function deleteList(listId) {
        return updateCurrentUser(user => {
            user.lists = (user.lists || []).filter(list => list.id !== listId);
            return user;
        });
    }

    function addListItem(listId, itemName) {
        const trimmedName = String(itemName || '').trim();
        if (!trimmedName) {
            return { ok: false, message: 'Escribe un producto para guardar.' };
        }

        return updateCurrentUser(user => {
            user.lists = (user.lists || []).map(list => {
                if (list.id !== listId) {
                    return list;
                }

                const items = Array.isArray(list.items) ? list.items.slice() : [];
                items.push(trimmedName);
                return { ...list, items };
            });
            return user;
        });
    }

    function removeListItem(listId, itemIndex) {
        return updateCurrentUser(user => {
            user.lists = (user.lists || []).map(list => {
                if (list.id !== listId) {
                    return list;
                }

                const items = Array.isArray(list.items) ? list.items.slice() : [];
                items.splice(itemIndex, 1);
                return { ...list, items };
            });
            return user;
        });
    }

    migrateLegacyUser();
    setLegacySession(getCurrentUser());

    window.authStore = {
        USERS_KEY,
        SESSION_KEY,
        getUsers: readUsers,
        getCurrentUser,
        registerUser,
        loginUser,
        logoutUser,
        deleteUser,
        addList,
        deleteList,
        addListItem,
        removeListItem
    };
})();
