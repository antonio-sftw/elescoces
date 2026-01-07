function makeArray(){
    for(i = 0; i < makeArray.arguments.length; i++)this[i+1] = makeArray.arguments[i]            
}    

const months = new makeArray('Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre');

const date = new Date();
const day = date.getDate();

const month  = date.getMonth()+1;

const year = date.getFullYear();

const section = document.querySelector('.section');
const fecha = document.createElement('H4');
fecha.textContent = "Hoy es "+day+" de "+months[month]+" del "+year;
fecha.classList.add('fecha');
section.appendChild(fecha);