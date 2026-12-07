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

    /* ---------- RESERVAS: FORMULARIO ---------- */

    (function () {
    const form = document.getElementById("reserva-form");
    if (!form) return; // solo se ejecuta en reservas.html

    const mensaje = document.getElementById("reserva-mensaje");
    const hoy = new Date().toLocaleDateString("en-CA"); // AAAA-MM-DD
    form.fecha.min = hoy;

    // Cada regla devuelve true si es válido, o el texto del error
    const reglas = {
        nombre: v => v.length >= 3 || "Ingresa tu nombre completo.",
        telefono: v => /^\d{4}-?\d{4}$/.test(v) || "Ingresa un teléfono de 8 dígitos (9999-9999).",
        correo: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Ingresa un correo válido.",
        fecha: v => v >= hoy || "Elige una fecha de hoy en adelante.",
        hora: v => (v >= "11:00" && v <= "21:00") || "Elige una hora entre 11:00 a.m. y 9:00 p.m.",
        personas: v => (Number.isInteger(+v) && +v >= 1 && +v <= 20) || "Indica entre 1 y 20 personas.",
        zona: () => true,
        ocasion: () => true,
        comentarios: v => v.length >= 3 || "Escribe un comentario."
    };

    function mostrarError(campo, texto) {
        const contenedor = campo.closest(".reserva-field");
        let aviso = contenedor.querySelector(".reserva-error");
        if (!aviso) {
            aviso = document.createElement("span");
            aviso.className = "reserva-error";
            contenedor.appendChild(aviso);
        }
        aviso.textContent = texto;
        contenedor.classList.toggle("invalid", texto !== "");
    }

    function validarCampo(nombre) {
        const campo = form.elements[nombre];
        const valor = campo.value.trim();
        const resultado = valor === "" ? "Este campo es obligatorio." : reglas[nombre](valor);
        mostrarError(campo, resultado === true ? "" : resultado);
        return resultado === true;
    }

    // Limpia el error en cuanto la persona corrige el campo
    Object.keys(reglas).forEach(function (nombre) {
        const campo = form.elements[nombre];
        campo.addEventListener("blur", function () { validarCampo(nombre); });
        campo.addEventListener("input", function () {
            if (campo.closest(".reserva-field").classList.contains("invalid")) validarCampo(nombre);
        });
    });

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        mensaje.className = "reserva-mensaje";

        let primerError = null;
        Object.keys(reglas).forEach(function (nombre) {
            if (!validarCampo(nombre) && !primerError) primerError = form.elements[nombre];
        });

        if (primerError) {
            mensaje.textContent = "Revisa los campos marcados en rojo.";
            mensaje.classList.add("error");
            primerError.focus();
            return;
        }

        mensaje.textContent = "¡Gracias, " + form.nombre.value.trim() +
            "! Tu reserva para " + form.personas.value + " persona(s) el " +
            form.fecha.value + " a las " + form.hora.value + " fue registrada.";
        mensaje.classList.add("ok");
        form.reset();
        form.personas.value = 2;
    });
})();
});