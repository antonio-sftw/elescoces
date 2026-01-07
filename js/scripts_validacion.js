// ASI ESTRUCTURÓ SU CODIGO EL WEY 

const datos = { //objeto datos
    nombre: '',
    email: '',        //mismos id de html
    mensaje: ''
}

const nombre = document.querySelector('#nombre'); //usando su id de HTML
const email = document.querySelector('#email'); //usando su id de HTML
const mensaje = document.querySelector('#mensaje'); //usando su id de HTML
const formulario = document.querySelector('.formulario');

// VALIDACION EN TIEMPO REAL POR BOX

const uno = document.querySelector('.uno');
const dos = document.querySelector('.dos');
const tres = document.querySelector('.tres');

const errnombre = document.createElement('P');
const erremail = document.createElement('P');
const errmensaje = document.createElement('P');

// Expresion regual para correos
emailRegex = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{3,63}$/i;

nombre.addEventListener('input', function(evento){
    errnombre.classList.add('individual');
    if(evento.target.value.length < 8){
        errnombre.textContent = "Campo incompleto, faltan " + (8 - evento.target.value.length) + " caracteres";
        uno.appendChild(errnombre);
        nombre.classList.remove('verde');
        nombre.classList.add('rojo');
    }
    if(evento.target.value === ''){
        errnombre.remove();
        nombre.classList.remove('rojo');
        nombre.classList.remove('verde');
    }
    if(evento.target.value.length >= 8){
        errnombre.remove();
        nombre.classList.remove('rojo');
        nombre.classList.add('verde');
    }
});

email.addEventListener('input', function(evento){
    erremail.classList.add('individual');
    if(emailRegex.test(evento.target.value)){
        erremail.remove();
        email.classList.remove('rojo');
        email.classList.add('verde');
    }
    if(!emailRegex.test(evento.target.value)){
        erremail.textContent = "Ingresa un email válido";
        dos.appendChild(erremail);
        email.classList.remove('verde');
        email.classList.add('rojo');
    }
    if(evento.target.value === ''){
        erremail.remove();
        email.classList.remove('rojo');
        email.classList.remove('verde');
    }
});

mensaje.addEventListener('input', function(evento){
    errmensaje.classList.add('individual');
    if(evento.target.value.length < 10){
        errmensaje.textContent = "Campo incompleto, faltan " + (10 - evento.target.value.length) + " caracteres";
        tres.appendChild(errmensaje);
        mensaje.classList.remove('verde');
        mensaje.classList.add('rojo');
    }
    if(evento.target.value === ''){
        errmensaje.remove();
        mensaje.classList.remove('rojo');
        mensaje.classList.remove('verde');
    }
    if(evento.target.value.length >= 10){
        errmensaje.remove();
        mensaje.classList.remove('rojo');
        mensaje.classList.add('verde');
    }
});

// VALIDACION AL ENVIAR

nombre.addEventListener('input', funcionLeerTexto); //change: validacion al salir del box - input: validacion en tiempo real
email.addEventListener('input', funcionLeerTexto);
mensaje.addEventListener('input', funcionLeerTexto);

function funcionLeerTexto(evento){
    // console.log(evento.target.value);
    datos[evento.target.id] = evento.target.value; //lo que se escriba se va guardando en el objeto datos
    // console.log(datos);
}

// El Evento de Submit
formulario.addEventListener('submit', function(evento){
    evento.preventDefault(); // Especialmente util en validar formularios
    
    // VALIDAR EL FORMULARIO
    
    const {nombre, email, mensaje} = datos; //DESTRUCTURING del objeto datos

    if(nombre === '' || email === '' || mensaje === '' || nombre.length < 8 || mensaje.length < 10 || !emailRegex.test(email)){ // Si estan vacios o incompletos...
        // Se llama la funcion y se le pasan sus parametros
        mostrarAlerta("Existen campos vacios o incompletos, favor de llenarlos.", error = true); 
        return; // corta la ejecucion del codigo de abajo si se cumple alguna condicion
    }

    // ENVIAR EL FORMULARIO
    
    mostrarAlerta("¡Gracias por contactarnos!");

});

// VALIDAR FORMULARIO 
const alerta = document.createElement('P'); //creando codigo HTML (parrafo)

function mostrarAlerta(mensaje, error = false){ //inicializando el parametro error
    alerta.textContent = mensaje;
    if(error === true){
        alerta.classList.remove('valido'); //quita la clase
        alerta.classList.add('error'); //agrega la clase del nuevo parrafo para darle estilo en CSS
    }else{
        alerta.classList.remove('error');
        alerta.classList.add('valido');
    }
    formulario.appendChild(alerta); //agrega el parrafo al HTML
    setTimeout( () => { // funcion para que el parrafo desaparezca despues de 3 segundos
        alerta.remove();
    }, 3000);
}