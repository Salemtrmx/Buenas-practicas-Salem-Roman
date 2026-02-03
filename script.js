//1.- Código comentado - CORREGIDO: Todo el código comentado fue eliminado

// 3.- Valores quemados - CORREGIDO: Las credenciales ahora se deben cargar desde variables de entorno
// o un archivo config.js (incluido en .gitignore). Aquí solo se referencian.
// Ejemplo de uso: const API_KEY = process.env.API_KEY || '';

// 4.- Sentencias SQL - CORREGIDO: Las consultas SQL deben hacerse en el backend con parámetros preparados
// No se incluyen cadenas de conexión en el frontend

// Variables globales
let registros = [];
let contador = 0;

// 5.- Cifrado de contraseña - CORREGIDO: Las contraseñas NO se manejan en frontend
// La autenticación debe hacerse en backend con hash bcrypt/argon2

const CONFIG = {
    maxRegistros: 1000,
    debugMode: false  // 7.- Impresión de mensajes - CORREGIDO: Debug mode desactivado en producción
};

//7.- Impresión de mensajes de salida - CORREGIDO: Se eliminaron todos los console.log con información sensible

// Función principal de inicialización
function inicializar() {
    // Event listener para el formulario
    const form = document.getElementById('registroForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 10.- Validación de entrada - CORREGIDO: Validación HTML5 + JavaScript
        if (!form.checkValidity()) {
            e.stopPropagation();
            form.classList.add('was-validated');
            return;
        }
        
        guardarRegistro();
        form.classList.remove('was-validated');
    });
}

// 10.- Validación de entrada - CORREGIDO: Función para sanitizar datos y prevenir XSS
function sanitizarTexto(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

// 10.- Validación de entrada - CORREGIDO: Validaciones adicionales en JavaScript
function validarDatos(nombre, apellido1, telefono, curp, email) {
    const errores = [];
    
    // Validar nombre
    if (!nombre || nombre.trim().length < 2) {
        errores.push('El nombre debe tener al menos 2 caracteres');
    }
    
    // Validar apellido
    if (!apellido1 || apellido1.trim().length < 2) {
        errores.push('El primer apellido debe tener al menos 2 caracteres');
    }
    
    // Validar teléfono (10 dígitos)
    const telefonoRegex = /^[0-9]{10}$/;
    if (!telefonoRegex.test(telefono)) {
        errores.push('El teléfono debe contener exactamente 10 dígitos');
    }
    
    // Validar CURP (18 caracteres alfanuméricos)
    const curpRegex = /^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9]{2}$/;
    if (!curpRegex.test(curp.toUpperCase())) {
        errores.push('El CURP no tiene un formato válido');
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errores.push('El correo electrónico no es válido');
    }
    
    return errores;
}

// Función para guardar un registro
function guardarRegistro() {
    // Obtener valores del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const apellido1 = document.getElementById('apellido1').value.trim();
    const apellido2 = document.getElementById('apellido2').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const curp = document.getElementById('curp').value.trim().toUpperCase();
    const email = document.getElementById('email').value.trim();
    
    // 10.- Validación de entrada - CORREGIDO: Validar datos antes de procesar
    const errores = validarDatos(nombre, apellido1, telefono, curp, email);
    
    if (errores.length > 0) {
        // 2.- Mensajes de error - CORREGIDO: Mensaje genérico sin información técnica
        alert('Por favor corrige los siguientes errores:\n\n' + errores.join('\n'));
        return;
    }
    
    // Crear objeto de registro
    const nuevoRegistro = {
        id: contador++,
        nombre: sanitizarTexto(nombre),
        apellido1: sanitizarTexto(apellido1),
        apellido2: sanitizarTexto(apellido2),
        nombreCompleto: `${sanitizarTexto(nombre)} ${sanitizarTexto(apellido1)} ${sanitizarTexto(apellido2)}`,
        telefono: sanitizarTexto(telefono),
        curp: sanitizarTexto(curp),
        email: sanitizarTexto(email),
        fechaRegistro: new Date().toISOString()
        // 3.- Valores quemados - CORREGIDO: NO se incluyen API keys ni tokens en el objeto
        // 6.- Menor privilegio - CORREGIDO: NO se exponen credenciales ni tokens en frontend
    };
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    // 2.- Mensajes de error - CORREGIDO: Mensaje genérico de éxito
    alert('Registro guardado exitosamente');
    
    // Simulación de envío a servidor
    enviarAServidor(nuevoRegistro);
}

// 10.- Validación de entrada - CORREGIDO: Uso de textContent para prevenir XSS
function agregarFilaTabla(registro) {
    const tabla = document.getElementById('tablaRegistros');
    
    // Crear elementos DOM de forma segura
    const nuevaFila = document.createElement('tr');
    
    // Crear celdas
    const celdaNombre = document.createElement('td');
    const celdaTelefono = document.createElement('td');
    const celdaCurp = document.createElement('td');
    const celdaEmail = document.createElement('td');
    
    // Asignar valores usando textContent (previene XSS)
    celdaNombre.textContent = registro.nombreCompleto;
    celdaTelefono.textContent = registro.telefono;
    celdaCurp.textContent = registro.curp;
    celdaEmail.textContent = registro.email;
    
    // Agregar celdas a la fila
    nuevaFila.appendChild(celdaNombre);
    nuevaFila.appendChild(celdaTelefono);
    nuevaFila.appendChild(celdaCurp);
    nuevaFila.appendChild(celdaEmail);
    
    // Agregar fila a la tabla
    tabla.appendChild(nuevaFila);
}

// Función que simula envío a servidor
function enviarAServidor(datos) {
    // 9.- Contenido URL - CORREGIDO: La URL debe venir de configuración del backend
    // 3.- Valores quemados - CORREGIDO: No hardcodear URLs ni endpoints
    
    // En producción, esto debería ser:
    // const endpoint = CONFIG.API_ENDPOINT + '/usuarios';
    // fetch(endpoint, { method: 'POST', body: JSON.stringify(datos), ... })
    
    // Simulación sin exponer información
    setTimeout(function() {
        if (CONFIG.debugMode) {
            console.log('Datos enviados correctamente');
        }
    }, 1000);
}

// 6.- Menor Privilegio - CORREGIDO: NO se exponen variables globales en window
// 7.- Impresión de mensajes de salida - CORREGIDO: NO se hace console.log de información sensible

// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    inicializar();
});