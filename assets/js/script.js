// Requerimiento 2.2: la función recibe el elemento clickeado como parámetro
// Requerimiento 2.3: recibe color como argumento, verde por defecto
const pintar = (elemento, color = 'green') => {
  elemento.style.backgroundColor = color
}

const ele = document.getElementById('ele1')

// Al cargar la página se aplica el color por defecto (verde)
pintar(ele)

// Al hacer click se pasa el elemento y el color amarillo como argumento
ele.addEventListener('click', function(event) {
  pintar(event.target, 'yellow')
})