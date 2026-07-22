const btnModoOscuro = document.getElementById('btnModoOscuro');

btnModoOscuro.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        btnModoOscuro.textContent = ' Modo Claro';
    } else {
        btnModoOscuro.textContent = ' Modo Oscuro';
    }
});