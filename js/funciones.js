// Rama natalia: cambio de prueba para el taller de Git
var LLAVE_USUARIOS = 'usuariosBoda';
var LLAVE_SESION = 'sesionBoda';

function obtenerUsuarios() {
  var guardado = localStorage.getItem(LLAVE_USUARIOS);

  if (guardado === null) {
    return [];
  }
  return JSON.parse(guardado);
}

function buscarUsuario(usuario, clave) {
 
  if (usuario.toLowerCase() === usuarioAdmin.usuario && clave === usuarioAdmin.clave) {
    return usuarioAdmin;
  }

  var lista = obtenerUsuarios();
  for (var i = 0; i < lista.length; i++) {
    var mismoUsuario = lista[i].usuario.toLowerCase() === usuario.toLowerCase();
    var mismaClave = lista[i].clave === clave;
    if (mismoUsuario && mismaClave) {
    }
  }

  return null;
}

function usuarioExiste(usuario) {
  if (usuario.toLowerCase() === usuarioAdmin.usuario) {
    return true;
  }

  var lista = obtenerUsuarios();
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].usuario.toLowerCase() === usuario.toLowerCase()) {
      return true;
    }
  }
  return false;
}

function configurarBotonSesion() {
  var boton = document.getElementById('btnSesion');
  var usuario = sessionStorage.getItem(LLAVE_SESION);

  // Si la página no tiene el botón, o nadie ha iniciado sesión, no hago nada
  if (boton === null || usuario === null) {
    return;
  }

  boton.removeAttribute('data-bs-toggle');
  boton.removeAttribute('data-bs-target');

  
  boton.textContent = '';
  var icono = document.createElement('i');
  icono.className = 'bi bi-box-arrow-right me-1';
  boton.appendChild(icono);
  boton.appendChild(document.createTextNode('Cerrar sesión (' + usuario + ')'));

  boton.addEventListener('click', function () {
    sessionStorage.removeItem(LLAVE_SESION);
    window.location.href = 'index.html';
  });
}

function iniciarLogin() {
  var formulario = document.getElementById('formLogin');
  var aviso = document.getElementById('loginError');

 
  if (formulario === null) {
    return;
  }

 
  formulario.addEventListener('submit', function (evento) {
   
    evento.preventDefault();

    
    var usuario = document.getElementById('loginUsuario').value.trim();
    var clave = document.getElementById('loginClave').value;

    
    if (usuario === '' || clave === '') {
      aviso.textContent = 'Ingresa tu usuario y tu contraseña.';
      aviso.classList.remove('d-none');   // d-none es la clase de Bootstrap que oculta
      return;
    }

  
    var encontrado = buscarUsuario(usuario, clave);
    if (encontrado === null) {
      aviso.textContent = 'Usuario o contraseña incorrectos.';
      aviso.classList.remove('d-none');
      return;
    }

    sessionStorage.setItem(LLAVE_SESION, encontrado.usuario);
    window.location.href = 'listado.html';
  });
}

function agregarFila(cuerpo, valores) {
  var fila = document.createElement('tr');

  for (var i = 0; i < valores.length; i++) {
    var celda = document.createElement('td');
    celda.textContent = valores[i];
    fila.appendChild(celda);
  }

  cuerpo.appendChild(fila);
}

function cargarListado() {
  var usuario = sessionStorage.getItem(LLAVE_SESION);

 
  if (usuario === null) {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('bienvenida').textContent = 'Bienvenido(a), ' + usuario;

  var cuerpoListado = document.getElementById('cuerpoListado');
  for (var i = 0; i < listado.length; i++) {
    agregarFila(cuerpoListado, listado[i]);
  }

  
  var cuerpoUsuarios = document.getElementById('cuerpoUsuarios');
  var registrados = obtenerUsuarios();

  if (registrados.length === 0) {

    var fila = document.createElement('tr');
    var celda = document.createElement('td');
    celda.colSpan = 4;                       // la celda ocupa las 4 columnas
    celda.className = 'text-center text-muted';
    celda.textContent = 'Aún no hay usuarios registrados.';
    fila.appendChild(celda);
    cuerpoUsuarios.appendChild(fila);
  } else {
    for (var j = 0; j < registrados.length; j++) {
      var u = registrados[j];
      agregarFila(cuerpoUsuarios, [u.nombre, u.documento, u.correo, u.usuario]);
    }
  }
}


function iniciarRegistro() {
  var formulario = document.getElementById('formRegistro');

  if (formulario === null) {
    return;
  }

  var clave = document.getElementById('regClave');
  var confirmar = document.getElementById('regConfirmar');
  var usuarioInput = document.getElementById('regUsuario');
  var exito = document.getElementById('registroOk');

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    exito.classList.add('d-none');

  
    if (clave.value !== confirmar.value) {
      confirmar.setCustomValidity('No coinciden');
    } else {
      confirmar.setCustomValidity('');
    }

    var mensajeUsuario = usuarioInput.nextElementSibling;   
    if (usuarioExiste(usuarioInput.value.trim())) {
      usuarioInput.setCustomValidity('Usuario en uso');
      mensajeUsuario.textContent = 'Ese usuario ya existe.';
    } else {
      usuarioInput.setCustomValidity('');
      mensajeUsuario.textContent = 'Mínimo 4 caracteres.';
    }

    formulario.classList.add('was-validated');

    if (formulario.checkValidity() === false) {
      return;
    }

    var nuevo = {
      nombre: document.getElementById('regNombre').value.trim(),
      documento: document.getElementById('regDocumento').value.trim(),
      correo: document.getElementById('regCorreo').value.trim(),
      usuario: usuarioInput.value.trim(),
      clave: clave.value
    };

    var lista = obtenerUsuarios();
    lista.push(nuevo);
    localStorage.setItem(LLAVE_USUARIOS, JSON.stringify(lista));

    formulario.reset();
    formulario.classList.remove('was-validated');
    exito.classList.remove('d-none');
  });
}

function iniciarContacto() {
  var formulario = document.getElementById('formContacto');

  if (formulario === null) {
    return;
  }

  var exito = document.getElementById('contactoOk');

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    formulario.classList.add('was-validated');

    if (formulario.checkValidity() === false) {
      exito.classList.add('d-none');
      return;
    }

    formulario.reset();
    formulario.classList.remove('was-validated');
    exito.classList.remove('d-none');
  });
}

function mostrarElementos() {
  var elementos = document.querySelectorAll('.reveal');
  var altoPantalla = window.innerHeight;

  for (var i = 0; i < elementos.length; i++) {
    var distanciaArriba = elementos[i].getBoundingClientRect().top;

   
    if (distanciaArriba < altoPantalla - 60) {
      elementos[i].classList.add('visible');
    }
  }
}

document.addEventListener('DOMContentLoaded', function () {
  // Año actual en el pie de página
  var anio = document.getElementById('anio');
  if (anio !== null) {
    anio.textContent = new Date().getFullYear();
  }

  configurarBotonSesion();
  iniciarLogin();
  iniciarRegistro();
  iniciarContacto();

  mostrarElementos();
  window.addEventListener('scroll', mostrarElementos);

  if (document.body.getAttribute('data-pagina') === 'listado.html') {
    cargarListado();
  }
});
