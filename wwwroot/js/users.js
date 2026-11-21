document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("filterSearch");
    const roleSelect = document.getElementById("filterRole");
    const statusSelect = document.getElementById("filterStatus");
    const clearBtn = document.getElementById("btnClearFilters");
    const tableBody = document.getElementById("usersTableBody");
    const emptyState = document.getElementById("emptySearchState");
    const visibleCountEl = document.getElementById("visibleUsersCount");

    // Elementos del Modal de Eliminación
    const deleteButtons = document.querySelectorAll(".btn-delete-user");
    const deleteModalUserName = document.getElementById("deleteUserName");
    const deleteModalUserId = document.getElementById("deleteUserIdInput");

    if (!tableBody) return;

    const rows = Array.from(tableBody.querySelectorAll("tr.user-row"));

    function applyFilters() {
        const searchTerm = (searchInput?.value || "").trim().toLowerCase();
        const selectedRole = (roleSelect?.value || "").toLowerCase();
        const selectedStatus = (statusSelect?.value || "").toLowerCase();

        let visibleCount = 0;

        rows.forEach(row => {
            const name = (row.dataset.name || "").toLowerCase();
            const email = (row.dataset.email || "").toLowerCase();
            const role = (row.dataset.role || "").toLowerCase();
            const status = (row.dataset.status || "").toLowerCase();

            const matchesSearch = !searchTerm || name.includes(searchTerm) || email.includes(searchTerm);
            const matchesRole = !selectedRole || role === selectedRole;
            const matchesStatus = !selectedStatus || status === selectedStatus;

            if (matchesSearch && matchesRole && matchesStatus) {
                row.classList.remove("uk-hidden");
                visibleCount++;
            } else {
                row.classList.add("uk-hidden");
            }
        });

        // Actualizar contador visible
        if (visibleCountEl) {
            visibleCountEl.textContent = visibleCount;
        }

        // Mostrar u ocultar mensaje de "Sin resultados"
        if (emptyState) {
            if (visibleCount === 0 && rows.length > 0) {
                emptyState.classList.remove("uk-hidden");
            } else {
                emptyState.classList.add("uk-hidden");
            }
        }
    }

    // Eventos de filtrado en tiempo real
    searchInput?.addEventListener("input", applyFilters);
    roleSelect?.addEventListener("change", applyFilters);
    statusSelect?.addEventListener("change", applyFilters);

    // Limpiar todos los filtros
    clearBtn?.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (roleSelect) roleSelect.value = "";
        if (statusSelect) statusSelect.value = "";
        applyFilters();
        searchInput?.focus();
    });

    // Cargar datos en el Modal de Confirmación antes de abrirlo
    deleteButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const userId = btn.dataset.userId;
            const userName = btn.dataset.userName;

            if (deleteModalUserId) deleteModalUserId.value = userId;
            if (deleteModalUserName) deleteModalUserName.textContent = userName;
        });
    });
});