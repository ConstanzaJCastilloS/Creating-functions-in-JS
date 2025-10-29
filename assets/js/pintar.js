
function pintar(cuadro, color = 'green') {
cuadro.style.backgroundColor = color;
}

const cuadro = document.querySelector("#cuadroUno");

pintar(cuadro);

cuadro.addEventListener('click', () => pintar(cuadro, 'yellow'));


