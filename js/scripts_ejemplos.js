// SELECCIONAR ELEMENTOS

//querySelector - se limita a 0 o 1 elemento

// document hace referencia a todo el HTML
const heading = document.querySelector('.texto h2');// entre comillas se escoge la clase y el elemento especifico
heading.textContent = 'Nuevo heading' // modificar el HTML con codigo JS
console.log(heading);

//querySelectorAll - desde 0 hasta todos los elementos que concuerden con el selector

const enlaces = document.querySelectorAll('.navegacion a');
console.log(enlaces[1]); // un elemento en especial de la lista 
enlaces[0].href = 'http://google.com'; //modifical el HTML con codigo JS
console.log(enlaces);

//getElementById - funciona similar a los de arriba pero ya es obsoleto

const input = document.getElementById('nombre'); //ID de un elemento en HTML
console.log(input);
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// GENERAR NUEVO CODIGO HTML CON JS
// Generalmente se usa en la validacion de formularios o lo que venga de una BD

//createElement

//Ejemplo: agregar un nuevo enlace
const nuevoEnlace = document.createElement('A'); //el tipo de etiqueta que se va a crear (p,h1,img,etc.)

nuevoEnlace.href = 'nuevo-enlace.html';  //agrega el href
nuevoEnlace.classList.add('navegacion__enlace'); //agrega la clase (ya existente)
nuevoEnlace.textContent = 'Nuevo Enlace con JS'; //agrega el texto

//Agregarlo al documento HTML
const navegacion = document.querySelector('.navegacion'); //la clase ya existente donde se quiere agregar
navegacion.appendChild(nuevoEnlace); //funcion que permite agregar el nuevo codigo HTML

console.log(nuevoEnlace);
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// EVENTOS
// clics, llenado de formularios, scrolls etc. o tambien automaticos

//Ejemplo: agregar un evento al boton ENVIAR del formulario
const imagen = document.querySelector('.contacto-background'); //su clase en HTML, la imagen del formulario

// Metodo para crear eventos
// Evento "cuando alguien de click, vamos a ejecutar la siguiente funcion"
imagen.addEventListener('click', function(evento){
    console.log(evento);
    console.log("TOCASTE LA IMAGEN");
});

//En que caso usar SUBMIT o CLICK? r= Submit en formularios por buenas practicas y click a lo que sea (img,txt,etc)
//El evento click esta asociado al boton solamente, mientras que el evento submit esta asociado a 
//todo el formulario (video 144)

//Evento de Submit
const formulario = document.querySelector('.formulario');

formulario.addEventListener('submit', function(evento){
    console.log(evento);
    evento.preventDefault(); // Especialmente util en validar formularios
    console.log("ENVIANDO FORMULARIO...");
});


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Ejemplo: agregar un evento a los INPUTS Y TEXTAREAS del formulario
// mismo id del input
const nombre = document.querySelector('#nombre'); //usando su id de HTML
const email = document.querySelector('#email'); //usando su id de HTML
const mensaje = document.querySelector('#mensaje'); //usando su id de HTML

//Evento "escribiendo"
nombre.addEventListener('input', funcionLeerTexto);//change: validacion al salir del box - input: validacion en tiempo real
email.addEventListener('input', funcionLeerTexto);
mensaje.addEventListener('input', funcionLeerTexto);

// Validando
const datos = { //objeto datos
    nombre: '',
    email: '',        //mismos id de html
    mensaje: ''
}

function funcionLeerTexto(evento){
    console.log("escribiendo...");

    console.log(evento.target.value);
    //target: contiene el input sobre el cual se esta escribiendo
    //value: va a tener el valor de lo que el usuario escriba

    datos[evento.target.id] = evento.target.value; //lo que se escriba se va guardando en el objeto datos
    console.log(datos);
}
