let segundos = 0;
let intervalo = null;
 
const display    = document.getElementById('display');
const btnIniciar = document.getElementById('btn-iniciar');
const btnZerar   = document.getElementById('btn-zerar');
 
function atualizarDisplay() {
    const min = Math.floor(segundos / 60);
    const seg = segundos % 60;
    display.textContent = String(min).padStart(2, '0') + ':' + String(seg).padStart(2, '0');
}
 
btnIniciar.addEventListener('click', function() {
    if (intervalo) {
        clearInterval(intervalo);
        intervalo = null;
        btnIniciar.textContent = '▶️ Continuar';
    } else {
        intervalo = setInterval(function() {
            segundos++;
            atualizarDisplay();
        }, 1000);
        btnIniciar.textContent = '⏸️ Pausar';
    }
});
 
btnZerar.addEventListener('click', function() {
    clearInterval(intervalo);
    intervalo = null;
    segundos = 0;
    atualizarDisplay();
    btnIniciar.textContent = '▶️ Iniciar';
});