document.addEventListener("DOMContentLoaded", () => {

    /* ---------- MENÚ HAMBURGUESA ---------- */
    const hmbBtn = document.querySelector(".hmb-button");
    const nav = document.querySelector("header nav");

    if (hmbBtn && nav) {
        hmbBtn.addEventListener("click", () => {
            nav.classList.toggle("hidden");
            const isExpanded = !nav.classList.contains("hidden");
            hmbBtn.setAttribute("aria-expanded", String(isExpanded));
        });
    }

    /* ---------- PROMOCIONES: FILTROS ---------- */
    const filtros = document.querySelectorAll(".cp-filter");
    const tarjetas = document.querySelectorAll(".cp-promo-card");

    function aplicarFiltro(categoria) {
        filtros.forEach((f) => {
            f.classList.toggle("cp-active", f.dataset.filter === categoria);
        });

        tarjetas.forEach((card) => {
            const coincide = categoria === "todas" || card.dataset.category === categoria;
            card.classList.toggle("cp-hidden", !coincide);
        });
    }

    if (filtros.length && tarjetas.length) {
        filtros.forEach((filtro) => {
            filtro.addEventListener("click", (e) => {
                e.preventDefault();
                aplicarFiltro(filtro.dataset.filter);
            });
        });

        // Si entran con #almuerzo, #noches, etc. en la URL
        const hash = window.location.hash.replace("#", "");
        const valido = Array.from(filtros).some((f) => f.dataset.filter === hash);
        aplicarFiltro(valido ? hash : "todas");
    }

    /* ---------- CONTACTO: FORMULARIO ---------- */
    const form = document.getElementById("contactForm");
    const estado = document.getElementById("formStatus");

    if (form && estado) {
        const campos = form.querySelectorAll("input, textarea");

        // Quita el error mientras el usuario escribe
        campos.forEach((campo) => {
            campo.addEventListener("input", () => campo.classList.remove("cp-invalid"));
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const nombre = form.name.value.trim();
            const correo = form.email.value.trim();
            const asunto = form.subject.value.trim();
            const mensaje = form.message.value.trim();

            estado.className = "reserva-mensaje mt-05";
            campos.forEach((c) => c.classList.remove("cp-invalid"));

            // Validar campos vacíos
            let hayError = false;
            [form.name, form.email, form.subject, form.message].forEach((campo) => {
                if (!campo.value.trim()) {
                    campo.classList.add("cp-invalid");
                    hayError = true;
                }
            });

            if (hayError) {
                estado.textContent = "Por favor completa todos los campos obligatorios.";
                estado.classList.add("error");
                return;
            }

            // Validar formato de correo
            const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regexCorreo.test(correo)) {
                form.email.classList.add("cp-invalid");
                estado.textContent = "Ingresa un correo electrónico válido.";
                estado.classList.add("error");
                return;
            }

            // Abrir el correo del cliente con el mensaje listo para enviar
            const cuerpo =
                "Nombre: " + nombre + "\n" +
                "Correo: " + correo + "\n\n" +
                mensaje;

            const enlace =
                "mailto:resttoritodanli@gmail.com" +
                "?subject=" + encodeURIComponent(asunto) +
                "&body=" + encodeURIComponent(cuerpo);

            window.location.href = enlace;

            estado.textContent = "¡Gracias, " + nombre + "! Se abrirá tu correo para enviar el mensaje.";
            estado.classList.add("ok");
            form.reset();
        });
    }
});