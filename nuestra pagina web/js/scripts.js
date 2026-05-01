/*!
* Start Bootstrap - New Age v6.0.7 (https://startbootstrap.com/theme/new-age)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-new-age/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 74,
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});

(function () {
    function ensureUiShell() {
        if (document.getElementById('appUiStyles')) {
            return;
        }

        const style = document.createElement('style');
        style.id = 'appUiStyles';
        style.textContent = `
            .app-ui-toast-stack {
                position: fixed;
                right: 24px;
                bottom: 24px;
                z-index: 3000;
                display: grid;
                gap: 12px;
                width: min(420px, calc(100vw - 32px));
            }
            .app-ui-toast {
                display: grid;
                grid-template-columns: 44px 1fr auto;
                align-items: start;
                gap: 12px;
                padding: 16px 18px;
                border-radius: 20px;
                border: 1px solid rgba(148, 163, 184, 0.22);
                background: rgba(255, 255, 255, 0.96);
                color: #1f2937;
                box-shadow: 0 22px 45px rgba(15, 23, 42, 0.16);
                backdrop-filter: blur(14px);
                transform: translateY(18px);
                opacity: 0;
                transition: opacity 0.22s ease, transform 0.22s ease;
            }
            body.dark-mode .app-ui-toast {
                background: rgba(15, 23, 42, 0.94);
                color: #e5eef9;
                border-color: rgba(148, 163, 184, 0.18);
                box-shadow: 0 24px 50px rgba(0, 0, 0, 0.34);
            }
            .app-ui-toast.show {
                opacity: 1;
                transform: translateY(0);
            }
            .app-ui-toast-icon {
                width: 44px;
                height: 44px;
                border-radius: 14px;
                display: grid;
                place-items: center;
                color: #fff;
                font-size: 1.1rem;
            }
            .app-ui-toast.success .app-ui-toast-icon { background: linear-gradient(135deg, #16a34a, #22c55e); }
            .app-ui-toast.error .app-ui-toast-icon { background: linear-gradient(135deg, #dc2626, #f97316); }
            .app-ui-toast.info .app-ui-toast-icon { background: linear-gradient(135deg, #2563eb, #38bdf8); }
            .app-ui-toast.warning .app-ui-toast-icon { background: linear-gradient(135deg, #d97706, #f59e0b); }
            .app-ui-toast-title {
                margin: 0 0 2px;
                font-size: 0.95rem;
                font-weight: 800;
            }
            .app-ui-toast-text {
                margin: 0;
                font-size: 0.92rem;
                color: inherit;
                opacity: 0.88;
            }
            .app-ui-toast-close {
                border: 0;
                background: transparent;
                color: inherit;
                font-size: 1.1rem;
                opacity: 0.7;
            }
            .app-ui-modal .modal-content {
                border: 1px solid rgba(148, 163, 184, 0.18);
                border-radius: 24px;
                overflow: hidden;
                box-shadow: 0 22px 55px rgba(15, 23, 42, 0.2);
            }
            .app-ui-modal .modal-header {
                border-bottom: 0;
                padding: 1.25rem 1.25rem 0.5rem;
            }
            .app-ui-modal .modal-body {
                padding: 0.5rem 1.25rem 1.25rem;
            }
            .app-ui-modal .modal-footer {
                border-top: 0;
                padding: 0 1.25rem 1.25rem;
            }
        `;
        document.head.appendChild(style);

        const toastStack = document.createElement('div');
        toastStack.id = 'appUiToastStack';
        toastStack.className = 'app-ui-toast-stack';
        document.body.appendChild(toastStack);

        const modal = document.createElement('div');
        modal.className = 'modal fade app-ui-modal';
        modal.id = 'appUiConfirmModal';
        modal.tabIndex = -1;
        modal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="appUiConfirmTitle">Confirmar accion</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                    </div>
                    <div class="modal-body">
                        <p class="mb-0" id="appUiConfirmText"></p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-outline-secondary" data-role="cancel">Cancelar</button>
                        <button type="button" class="btn btn-primary" data-role="confirm">Continuar</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    function getToastTitle(type) {
        if (type === 'success') return 'Listo';
        if (type === 'error') return 'Algo salio mal';
        if (type === 'warning') return 'Atencion';
        return 'Mensaje';
    }

    function getToastIcon(type) {
        if (type === 'success') return 'bi-check2-circle';
        if (type === 'error') return 'bi-x-octagon';
        if (type === 'warning') return 'bi-exclamation-triangle';
        return 'bi-info-circle';
    }

    function notify(message, options) {
        ensureUiShell();
        const settings = Object.assign({ type: 'info', title: '', duration: 3200 }, options || {});
        const stack = document.getElementById('appUiToastStack');
        if (!stack) {
            return;
        }

        const toast = document.createElement('div');
        toast.className = `app-ui-toast ${settings.type}`;
        toast.innerHTML = `
            <div class="app-ui-toast-icon"><i class="bi ${getToastIcon(settings.type)}"></i></div>
            <div>
                <p class="app-ui-toast-title">${settings.title || getToastTitle(settings.type)}</p>
                <p class="app-ui-toast-text">${message}</p>
            </div>
            <button type="button" class="app-ui-toast-close" aria-label="Cerrar"><i class="bi bi-x-lg"></i></button>
        `;

        const removeToast = function () {
            toast.classList.remove('show');
            window.setTimeout(() => toast.remove(), 220);
        };

        toast.querySelector('.app-ui-toast-close').addEventListener('click', removeToast);
        stack.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        window.setTimeout(removeToast, settings.duration);
    }

    function confirm(message, options) {
        ensureUiShell();
        const settings = Object.assign({
            title: 'Confirmar accion',
            confirmText: 'Continuar',
            cancelText: 'Cancelar'
        }, options || {});

        const modalEl = document.getElementById('appUiConfirmModal');
        const titleEl = document.getElementById('appUiConfirmTitle');
        const textEl = document.getElementById('appUiConfirmText');
        const cancelBtn = modalEl.querySelector('[data-role="cancel"]');
        const confirmBtn = modalEl.querySelector('[data-role="confirm"]');
        const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

        titleEl.textContent = settings.title;
        textEl.textContent = message;
        cancelBtn.textContent = settings.cancelText;
        confirmBtn.textContent = settings.confirmText;

        return new Promise(resolve => {
            let settled = false;
            const cleanup = function (value) {
                if (settled) return;
                settled = true;
                cancelBtn.removeEventListener('click', onCancel);
                confirmBtn.removeEventListener('click', onConfirm);
                modalEl.removeEventListener('hidden.bs.modal', onHidden);
                resolve(value);
            };

            const onCancel = function () {
                modal.hide();
                cleanup(false);
            };

            const onConfirm = function () {
                modal.hide();
                cleanup(true);
            };

            const onHidden = function () {
                cleanup(false);
            };

            cancelBtn.addEventListener('click', onCancel);
            confirmBtn.addEventListener('click', onConfirm);
            modalEl.addEventListener('hidden.bs.modal', onHidden, { once: true });
            modal.show();
        });
    }

    window.appUi = { notify, confirm };
    window.ui = window.appUi;
})();
