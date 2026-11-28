document.addEventListener("DOMContentLoaded", () => {
    const passwordInput = document.getElementById("passwordInput");
    const confirmPasswordInput = document.getElementById("confirmPasswordInput");
    const togglePasswordBtn = document.getElementById("togglePasswordBtn");
    const generatePasswordBtn = document.getElementById("btnGeneratePassword");
    const strengthFill = document.getElementById("passwordStrengthFill");
    const strengthText = document.getElementById("passwordStrengthText");
    const form = document.getElementById("createUserForm");
    const submitBtn = document.getElementById("btnSubmitUser");

    // 1. Mostrar / Ocultar contraseña
    togglePasswordBtn?.addEventListener("click", function () {
        if (!passwordInput) return;
        const isPassword = passwordInput.getAttribute("type") === "password";
        const newType = isPassword ? "text" : "password";

        passwordInput.setAttribute("type", newType);
        if (confirmPasswordInput) {
            confirmPasswordInput.setAttribute("type", newType);
        }

        this.setAttribute("uk-icon", isPassword ? "icon: eye-slash" : "icon: eye");
    });

    // 2. Medidor de seguridad de contraseña en tiempo real
    function evaluatePasswordStrength(pwd) {
        if (!strengthFill || !strengthText) return;

        if (!pwd) {
            strengthFill.style.width = "0%";
            strengthText.textContent = "Mínimo 8 caracteres, incluye mayúsculas y números.";
            strengthText.className = "uk-text-meta uk-text-small uk-margin-xsmall-top";
            return;
        }

        let score = 0;
        if (pwd.length >= 8) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd)) score++;

        const levels = [
            { width: "25%", color: "#d93025", label: "Débil: agrega más caracteres y números", textClass: "uk-text-danger" },
            { width: "50%", color: "#f29900", label: "Regular: incluye mayúsculas o símbolos", textClass: "uk-text-warning" },
            { width: "75%", color: "#1e87f0", label: "Buena: contraseña aceptable", textClass: "uk-text-primary" },
            { width: "100%", color: "#1e8e3e", label: "Excelente: contraseña segura", textClass: "uk-text-success" }
        ];

        const current = levels[Math.max(0, score - 1)];
        strengthFill.style.width = current.width;
        strengthFill.style.backgroundColor = current.color;
        strengthText.textContent = current.label;
        strengthText.className = `uk-text-small uk-margin-xsmall-top ${current.textClass}`;
    }

    passwordInput?.addEventListener("input", (e) => {
        evaluatePasswordStrength(e.target.value);
    });

    // 3. Generador rápido de contraseña segura
    generatePasswordBtn?.addEventListener("click", () => {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";
        let generated = "";
        for (let i = 0; i < 12; i++) {
            generated += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        if (passwordInput) {
            passwordInput.value = generated;
            passwordInput.setAttribute("type", "text");
            evaluatePasswordStrength(generated);
        }
        if (confirmPasswordInput) {
            confirmPasswordInput.value = generated;
            confirmPasswordInput.setAttribute("type", "text");
        }
        if (togglePasswordBtn) {
            togglePasswordBtn.setAttribute("uk-icon", "icon: eye-slash");
        }

        UIkit.notification({
            message: "<span uk-icon='icon: lock'></span> Contraseña segura generada",
            status: "primary",
            pos: "bottom-right",
            timeout: 2000
        });
    });

    // 4. Prevenir doble envío en el formulario
    form?.addEventListener("submit", () => {
        // Verifica si jQuery Validation está activo y si el formulario es válido
        if (typeof $ !== "undefined" && typeof $(form).valid === "function") {
            if (!$(form).valid()) return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span uk-spinner="ratio: 0.6" class="uk-margin-small-right"></span> Guardando...`;
        }
    });
});