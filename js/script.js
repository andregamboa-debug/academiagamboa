/* =========================================================
   Portafolio — Andre Airton Gamboa Vilcatoma
   JavaScript puro (sin librerías)
   ========================================================= */

// ---------- Menú hamburguesa ----------
const btnMenu = document.getElementById("btn-menu");
const navMenu = document.getElementById("nav-menu");
const iconoMenu = btnMenu.querySelector("i");

btnMenu.addEventListener("click", () => {
    navMenu.classList.toggle("abierto");
    iconoMenu.classList.toggle("fa-bars");
    iconoMenu.classList.toggle("fa-xmark");
});

// Al hacer clic en un enlace del menú, se cierra (en celular)
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("abierto");
        iconoMenu.classList.add("fa-bars");
        iconoMenu.classList.remove("fa-xmark");
    });
});

// ---------- Header con fondo y botón subir al hacer scroll ----------
const header = document.getElementById("header");
const subir = document.getElementById("subir");

function alHacerScroll() {
    const posY = window.scrollY;
    header.classList.toggle("scroll", posY > 50);
    subir.classList.toggle("visible", posY > 400);
}
window.addEventListener("scroll", alHacerScroll);
alHacerScroll();

// ---------- Marcar en el menú la sección que se está viendo ----------
const secciones = document.querySelectorAll("main section[id]");
const enlaces = document.querySelectorAll(".nav-link");

const observadorMenu = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            enlaces.forEach(e => e.classList.toggle("activo", e.getAttribute("href") === "#" + entrada.target.id));
        }
    });
}, { rootMargin: "-45% 0px -50% 0px" });
secciones.forEach(s => observadorMenu.observe(s));

// ---------- Efecto de escritura en el Inicio ----------
const textos = ["Desarrollador Web", "Estudiante en TECSUP", "Diseño y Desarrollo de Software", "Emprendedor"];
const escribiendo = document.getElementById("escribiendo");
let indiceTexto = 0, indiceLetra = 0, borrando = false;

function escribir() {
    const actual = textos[indiceTexto];
    escribiendo.textContent = actual.substring(0, indiceLetra);

    if (!borrando && indiceLetra < actual.length) {
        indiceLetra++;
        setTimeout(escribir, 90);
    } else if (!borrando) {
        borrando = true;
        setTimeout(escribir, 1600);
    } else if (indiceLetra > 0) {
        indiceLetra--;
        setTimeout(escribir, 45);
    } else {
        borrando = false;
        indiceTexto = (indiceTexto + 1) % textos.length;
        setTimeout(escribir, 300);
    }
}
escribir();

// ---------- Animaciones al aparecer (revelar, barras y contadores) ----------
const observadorRevelar = new IntersectionObserver((entradas, obs) => {
    entradas.forEach(entrada => {
        if (!entrada.isIntersecting) return;
        const el = entrada.target;
        el.classList.add("visible");

        // Barras de habilidades
        el.querySelectorAll(".relleno").forEach(barra => {
            barra.style.width = barra.dataset.valor + "%";
        });

        // Contadores
        el.querySelectorAll("[data-meta]").forEach(contar);

        obs.unobserve(el);
    });
}, { threshold: 0.15 });

document.querySelectorAll(".revelar").forEach(el => observadorRevelar.observe(el));

function contar(elemento) {
    const meta = parseInt(elemento.dataset.meta, 10);
    const duracion = 1500;
    const inicio = performance.now();

    function paso(ahora) {
        const progreso = Math.min((ahora - inicio) / duracion, 1);
        elemento.textContent = Math.floor(progreso * meta);
        if (progreso < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
}

// ---------- Galería: filtros ----------
const filtros = document.querySelectorAll(".filtro");
const proyectos = document.querySelectorAll(".proyecto");

filtros.forEach(boton => {
    boton.addEventListener("click", () => {
        filtros.forEach(b => b.classList.remove("activo"));
        boton.classList.add("activo");
        const categoria = boton.dataset.filtro;

        proyectos.forEach(p => {
            const mostrar = categoria === "todos" || p.dataset.categoria === categoria;
            p.classList.toggle("oculto-filtro", !mostrar);
        });
    });
});

// ---------- Galería: visor de imágenes (lightbox) ----------
const visor = document.getElementById("visor");
const visorImg = document.getElementById("visor-img");
const visorTitulo = document.getElementById("visor-titulo");
let imagenesVisibles = [];
let indiceVisor = 0;

function abrirVisor(indice) {
    indiceVisor = indice;
    const img = imagenesVisibles[indiceVisor];
    visorImg.src = img.src;
    visorImg.alt = img.alt;
    visorTitulo.textContent = img.alt;
    visor.classList.add("abierto");
    document.body.style.overflow = "hidden";
}

function cerrarVisor() {
    visor.classList.remove("abierto");
    document.body.style.overflow = "";
}

function moverVisor(direccion) {
    indiceVisor = (indiceVisor + direccion + imagenesVisibles.length) % imagenesVisibles.length;
    abrirVisor(indiceVisor);
}

document.querySelectorAll(".proyecto-img").forEach(contenedor => {
    contenedor.addEventListener("click", () => {
        imagenesVisibles = [...document.querySelectorAll(".proyecto:not(.oculto-filtro) .proyecto-img img")];
        abrirVisor(imagenesVisibles.indexOf(contenedor.querySelector("img")));
    });
});

document.getElementById("visor-cerrar").addEventListener("click", cerrarVisor);
document.getElementById("visor-ant").addEventListener("click", () => moverVisor(-1));
document.getElementById("visor-sig").addEventListener("click", () => moverVisor(1));
visor.addEventListener("click", e => { if (e.target === visor) cerrarVisor(); });

document.addEventListener("keyup", e => {
    if (!visor.classList.contains("abierto")) return;
    if (e.key === "Escape") cerrarVisor();
    if (e.key === "ArrowLeft") moverVisor(-1);
    if (e.key === "ArrowRight") moverVisor(1);
});

// ---------- Testimonios: slider automático ----------
const pista = document.getElementById("slider-pista");
const testimonios = pista.querySelectorAll(".testimonio");
const contenedorPuntos = document.getElementById("puntos");
let indiceSlider = 0;
let intervalo;

testimonios.forEach((_, i) => {
    const punto = document.createElement("button");
    punto.className = "punto" + (i === 0 ? " activo" : "");
    punto.setAttribute("aria-label", "Testimonio " + (i + 1));
    punto.addEventListener("click", () => { irA(i); reiniciar(); });
    contenedorPuntos.appendChild(punto);
});
const puntos = contenedorPuntos.querySelectorAll(".punto");

function irA(i) {
    indiceSlider = (i + testimonios.length) % testimonios.length;
    pista.style.transform = `translateX(-${indiceSlider * 100}%)`;
    puntos.forEach((p, j) => p.classList.toggle("activo", j === indiceSlider));
}

function reiniciar() {
    clearInterval(intervalo);
    intervalo = setInterval(() => irA(indiceSlider + 1), 5000);
}

document.getElementById("anterior").addEventListener("click", () => { irA(indiceSlider - 1); reiniciar(); });
document.getElementById("siguiente").addEventListener("click", () => { irA(indiceSlider + 1); reiniciar(); });
reiniciar();

// ---------- Formulario de contactos ----------
const formulario = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");
const btnEnviar = document.getElementById("btn-enviar");

const reglas = {
    nombres: v => v.trim().length >= 3 || "Escribe tus apellidos y nombres.",
    celular: v => /^9\d{8}$/.test(v.trim()) || "El celular debe tener 9 dígitos y empezar con 9.",
    correo: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Escribe un correo válido.",
    mensaje: v => v.trim().length > 0 || "Escribe tu mensaje."
};

function validarCampo(input) {
    const resultado = reglas[input.name](input.value);
    const campo = input.closest(".campo");
    const error = campo.querySelector(".error");
    if (resultado === true) {
        campo.classList.remove("invalido");
        error.textContent = "";
        return true;
    }
    campo.classList.add("invalido");
    error.textContent = resultado;
    return false;
}

Object.keys(reglas).forEach(nombre => {
    const input = formulario.elements[nombre];
    input.addEventListener("blur", () => validarCampo(input));
    input.addEventListener("input", () => {
        if (input.closest(".campo").classList.contains("invalido")) validarCampo(input);
    });
});

// Solo números en el celular
formulario.elements.celular.addEventListener("input", e => {
    e.target.value = e.target.value.replace(/\D/g, "");
});

formulario.addEventListener("submit", async e => {
    e.preventDefault();
    respuesta.className = "respuesta";
    respuesta.textContent = "";

    const todoBien = Object.keys(reglas).map(n => validarCampo(formulario.elements[n])).every(Boolean);
    if (!todoBien) {
        respuesta.classList.add("mal");
        respuesta.textContent = "Revisa los campos marcados en rojo.";
        return;
    }

    // El formulario necesita PHP: no funciona abriendo el archivo con doble clic
    if (location.protocol === "file:" || location.port === "5500" || location.port === "5501") {
        respuesta.classList.add("mal");
        respuesta.textContent = "Abre la página desde http://localhost/portafolio/ con XAMPP (no con Live Server ni doble clic).";
        return;
    }

    btnEnviar.disabled = true;
    btnEnviar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

    try {
        const peticion = await fetch(formulario.action, {
            method: "POST",
            body: new FormData(formulario),
            headers: { "X-Requested-With": "fetch" }
        });
        const texto = await peticion.text();
        let datos;
        try {
            datos = JSON.parse(texto);
        } catch (e) {
            console.error("Respuesta de enviar.php:", texto);
            throw new Error(peticion.status === 404
                ? "No se encontró enviar.php."
                : "enviar.php tuvo un error. Revisa que XAMPP (Apache y MySQL) esté encendido y que exista config.php.");
        }
        respuesta.classList.add(datos.ok ? "ok" : "mal");
        respuesta.textContent = datos.mensaje;
        if (datos.ok) formulario.reset();
    } catch (error) {
        respuesta.classList.add("mal");
        respuesta.textContent = error.message && !error.message.includes("fetch")
            ? error.message
            : "No se pudo conectar con el servidor. Abre la página desde http://localhost/ con XAMPP encendido.";
    } finally {
        btnEnviar.disabled = false;
        btnEnviar.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar mensaje';
    }
});

// ---------- Año actual en el footer ----------
document.getElementById("anio").textContent = new Date().getFullYear();
