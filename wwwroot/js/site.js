document.addEventListener("DOMContentLoaded", () => {
    const offcanvasEl = document.getElementById("offcanvas-menu");
    const searchDropEl = document.getElementById("navbar-search-drop");
    const searchInputEl = document.getElementById("navbar-search-input");
    const markReadBtn = document.getElementById("btn-mark-notifications-read");
    const badgeEl = document.getElementById("notification-badge");

    // 1. Enfocar el input automáticamente cuando se despliega la barra de búsqueda
    if (searchDropEl && searchInputEl) {
        UIkit.util.on(searchDropEl, "shown", () => {
            searchInputEl.focus();
        });
    }

    // 2. Cerrar el menú lateral móvil (Off-canvas) automáticamente al hacer clic en un enlace real
    if (offcanvasEl) {
        const mobileLinks = offcanvasEl.querySelectorAll("a[href]:not([href='#'])");
        mobileLinks.forEach(link => {
            link.addEventListener("click", () => {
                UIkit.offcanvas(offcanvasEl).hide();
            });
        });
    }

    // 3. Marcar notificaciones como leídas (ejemplo interactivo en cliente)
    if (markReadBtn && badgeEl) {
        markReadBtn.addEventListener("click", (e) => {
            e.preventDefault();
            badgeEl.classList.add("uk-hidden");
            UIkit.notification({
                message: "<span uk-icon='icon: check'></span> Notificaciones marcadas como leídas",
                status: "primary",
                pos: "bottom-right",
                timeout: 2500
            });
        });
    }
});