// Portfolio SAP · Antonio Cordero Caña
// Menú del móvil, cambio de tema, copiar email y detalles de la cabecera.

// ----- Menú del móvil -----
const botonMenu = document.getElementById('abrir-menu');
const menu = document.getElementById('menu');

botonMenu.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    botonMenu.setAttribute('aria-expanded', abierto);
});

// Cierra el menú al elegir una sección
menu.querySelectorAll('a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
        menu.classList.remove('abierto');
        botonMenu.setAttribute('aria-expanded', 'false');
    });
});

// ----- Modo claro / oscuro -----
const raiz = document.documentElement;
const botonTema = document.getElementById('cambiar-tema');

function temaActual() {
    if (raiz.dataset.theme) return raiz.dataset.theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

botonTema.addEventListener('click', () => {
    const nuevo = temaActual() === 'dark' ? 'light' : 'dark';
    raiz.dataset.theme = nuevo;
    try { localStorage.setItem('tema', nuevo); } catch (e) { /* sin almacenamiento: no pasa nada */ }
});

// ----- Borde de la cabecera al hacer scroll -----
const cabecera = document.getElementById('cabecera');
window.addEventListener('scroll', () => {
    cabecera.classList.toggle('con-borde', window.scrollY > 10);
}, { passive: true });

// ----- Año del pie -----
document.getElementById('anio').textContent = new Date().getFullYear();

// ----- Copiar email -----
const aviso = document.getElementById('aviso');
let temporizadorAviso;
function mostrarAviso(texto) {
    aviso.textContent = texto;
    aviso.classList.add('visible');
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => aviso.classList.remove('visible'), 2200);
}

async function copiarEmail(email) {
    try {
        await navigator.clipboard.writeText(email);
        mostrarAviso(`Email copiado: ${email}`);
    } catch (e) {
        window.prompt('Copia el email:', email);
    }
}

document.getElementById('copiar-email').addEventListener('click', (evento) => {
    copiarEmail(evento.currentTarget.dataset.email);
});

// Los enlaces de email abren el programa de correo y además copian la dirección,
// por si en ese ordenador no hay ningún programa de correo configurado.
document.querySelectorAll('a[href^="mailto:"][data-email]').forEach((enlace) => {
    enlace.addEventListener('click', () => copiarEmail(enlace.dataset.email));
});

// ----- Botón de volver arriba -----
const botonArriba = document.getElementById('arriba');
window.addEventListener('scroll', () => {
    botonArriba.classList.toggle('visible', window.scrollY > 600);
}, { passive: true });

// ----- Menú: marca la sección en la que estás -----
const enlacesMenu = [...menu.querySelectorAll('a')];
const secciones = enlacesMenu.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

if ('IntersectionObserver' in window) {
    const observadorMenu = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            enlacesMenu.forEach((a) => a.classList.toggle('actual', a.getAttribute('href') === '#' + entrada.target.id));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secciones.forEach((s) => observadorMenu.observe(s));

    // ----- Animaciones suaves al hacer scroll -----
    const observadorAparecer = new IntersectionObserver((entradas, obs) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visto');
                obs.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.aparecer').forEach((el) => observadorAparecer.observe(el));
} else {
    document.querySelectorAll('.aparecer').forEach((el) => el.classList.add('visto'));
}
