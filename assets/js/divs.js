const azul = document.getElementById('azul');
const rojo = document.getElementById('rojo');
const verde = document.getElementById('verde');
const amarillo = document.getElementById('amarillo');

function cambiarNegro(e) {
  e.target.style.backgroundColor = 'black';
}

azul.addEventListener('click', cambiarNegro);
rojo.addEventListener('click', cambiarNegro);
verde.addEventListener('click', cambiarNegro);
amarillo.addEventListener('click', cambiarNegro);

let color = '';
document.addEventListener('keydown', function(event) {
    const keyDiv = document.getElementById('key');


// Cambiar color según tecla
if (event.key === 'a') color = 'pink';
else if (event.key === 's') color = 'orange';
else if (event.key === 'd') color = 'skyblue';

      
// Cambiar color del div existente
if (['a','s','d'].includes(event.key)) {
    keyDiv.style.backgroundColor = color;
      }

      
// Crear nuevos divs según tecla
if (event.key === 'q') crearDiv('purple');
else if (event.key === 'w') crearDiv('gray');
else if (event.key === 'e') crearDiv('brown');
    });

    function crearDiv(color) {
      const nuevoDiv = document.createElement('div');
      nuevoDiv.style.width = '200px';
      nuevoDiv.style.height = '200px';
      nuevoDiv.style.backgroundColor = color;
      nuevoDiv.style.border = '1px solid black';
      nuevoDiv.style.marginTop = '10px';
      document.body.appendChild(nuevoDiv);
    }