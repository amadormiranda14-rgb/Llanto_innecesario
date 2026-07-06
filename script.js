// ========================================================
// 1. CONTROL DE LA INTRODUCCIÓN Y MÚSICA
// ========================================================
document.getElementById('start').addEventListener('click', function() {
    const music = document.getElementById('music');
    if (music) {
        music.play().catch(() => console.log("Se requiere interacción previa."));
    }

    const intro = document.querySelector('.intro');
    if (intro) {
        intro.style.transition = 'opacity 1s ease';
        intro.style.opacity = '0';
        setTimeout(() => {
            intro.style.display = 'none';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 1000);
    }
});

// ========================================================
// 2. EFECTO DE PÉTALOS CAYENDO
// ========================================================
function crearPetalo() {
    const petalo = document.createElement('div');
    petalo.classList.add('petal');
    petalo.style.left = Math.random() * 100 + 'vw';
    petalo.style.animationDuration = Math.random() * 3 + 2 + 's';
    petalo.style.opacity = Math.random();
    
    const container = document.getElementById('petals');
    if (container) {
        container.appendChild(petalo);
        setTimeout(() => { petalo.remove(); }, 5000);
    }
}
setInterval(crearPetalo, 300);

// ========================================================
// 3. MOSTRAR FOTOS (Para tus botones showImage)
// ========================================================
window.showImage = function(id) {
    const imagen = document.getElementById(id);
    if (imagen) {
        if (imagen.style.display === 'block') {
            imagen.style.display = 'none';
        } else {
            imagen.style.display = 'block';
        }
    }
};

// ========================================================
// 4. ABRIR CARTAS (Para tus sobres openLetter)
// ========================================================
window.openLetter = function(element) {
    element.classList.toggle('open');
    const card = element.querySelector('.card');
    if (card) {
        card.classList.toggle('active');
    }
};


// ========================================================
// 5. CONTADOR DE TIEMPO TRANSCURRIDO
// ========================================================
const fechaAniversario = new Date(2026, 6, 4, 20, 44, 0);


function actualizarContador() {
    const ahora = new Date();
    const diferencia = ahora - fechaAniversario;

    if (diferencia < 0) {
        const timerElement = document.getElementById('timer');
        if (timerElement) timerElement.innerText = "00:00:00";
        return;
    }

    const horas = Math.floor(diferencia / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    const hDisplay = horas < 10 ? '0' + horas : horas;
    const mDisplay = minutos < 10 ? '0' + minutos : minutos;
    const sDisplay = segundos < 10 ? '0' + segundos : segundos;

    const timerElement = document.getElementById('timer');
    if (timerElement) {
        timerElement.innerText = `${hDisplay}:${mDisplay}:${sDisplay}`;
    }
}

setInterval(actualizarContador, 1000);
actualizarContador();
