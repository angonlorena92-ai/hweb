var form = document.getElementById('formularioTenis');
var inputNombre = document.getElementById('form-name');
var msgNombre = '';

function validar_nombre() {
    let entrada = inputNombre.value.trim();
    let divError = document.getElementById('err-name');
    let sinErrores = true;

    divError.innerHTML = '';

    if (entrada === "") {
        msgNombre = "El campo de nombre no puede estar vacío.";
        sinErrores = false;
    } else if (entrada.length > 100) {
        msgNombre = "El nombre no debe exceder los 100 caracteres.";
        sinErrores = false;
    }

    if (!sinErrores) {
        divError.innerHTML = '<span style="color: red;">' + msgNombre + '</span>';
    }

    return sinErrores;
}

var msgEmail = '';

function validar_email() {
    let entrada = document.getElementById("form-email").value.trim();
    let divError = document.getElementById('err-email');
    let sinErrores = true;

    divError.innerHTML = '';

    if (entrada === "") {
        msgEmail = "El campo de e-mail no puede estar vacío.";
        sinErrores = false;
    } else if (entrada.length > 50) {
        msgEmail = "El e-mail no debe exceder los 50 caracteres.";
        sinErrores = false;
    }

    if (!sinErrores) {
        divError.innerHTML = '<span style="color: red;">' + msgEmail + '</span>';
    }

    return sinErrores;
}

var msgTel = '';

function validar_telefono() {
    let entrada = document.getElementById("form-tel").value.trim();
    let divError = document.getElementById('err-tel');
    let sinErrores = true;

    divError.innerHTML = '';

    if (entrada === "") {
        msgTel = "El número telefónico no puede estar vacío.";
        sinErrores = false;
    } else if (!/^\d{10}$/.test(entrada)) {
        msgTel = "El número telefónico debe tener exactamente 10 dígitos.";
        sinErrores = false;
    }

    if (!sinErrores) {
        divError.innerHTML = '<span style="color: red;">' + msgTel + '</span>';
    }

    return sinErrores;
}

var msgStory = '';

function validar_historia() {
    let entrada = document.getElementById("form-story").value.trim();
    let divError = document.getElementById('err-story');
    let sinErrores = true;

    divError.innerHTML = '';

    if (entrada.length > 250) {
        msgStory = "La historia no debe exceder los 250 caracteres.";
        sinErrores = false;
    }

    if (!sinErrores) {
        divError.innerHTML = '<span style="color: red;">' + msgStory + '</span>';
    }

    return sinErrores;
}

var msgColor = '';

function validar_color() {
    let seleccionado = document.querySelector('input[name="color"]:checked');
    let divError = document.getElementById('err-color');
    let sinErrores = true;

    divError.innerHTML = '';

    if (!seleccionado) {
        msgColor = "Debe estar seleccionado un color por defecto.";
        sinErrores = false;
    }

    if (!sinErrores) {
        divError.innerHTML = '<span style="color: red;">' + msgColor + '</span>';
    }

    return sinErrores;
}

var msgFeatures = '';

function validar_caracteristicas() {
    let marcadas = document.querySelectorAll('input[name="features[]"]:checked');
    let divError = document.getElementById('err-features');
    let sinErrores = true;

    divError.innerHTML = '';

    if (marcadas.length === 0) {
        msgFeatures = "Debes seleccionar al menos una característica.";
        sinErrores = false;
    }

    if (!sinErrores) {
        divError.innerHTML = '<span style="color: red;">' + msgFeatures + '</span>';
    }

    return sinErrores;
}

var msgSize = '';

function validar_talla() {
    let talla = document.getElementById("form-size").value;
    let divError = document.getElementById('err-size');
    let sinErrores = true;

    divError.innerHTML = '';

    if (talla === "" || talla === "seleccionar") {
        msgSize = "Debes seleccionar una talla numérica.";
        sinErrores = false;
    }

    if (!sinErrores) {
        divError.innerHTML = '<span style="color: red;">' + msgSize + '</span>';
    }

    return sinErrores;
}


// Eventos onFocus y onBlur del Ejercicio 4
inputNombre.addEventListener('focus', function() {
    document.getElementById('err-name').innerHTML = '';
});

inputNombre.addEventListener('blur', function() {
    validar_nombre();
});

form.addEventListener('submit', function(event) {
    event.preventDefault();
    let hayErrores = false;

    if (!validar_nombre()) {
        hayErrores = true;
    }

    if (!validar_email()) {
        hayErrores = true;
    }

    if (!validar_telefono()) {
        hayErrores = true;
    }
    
    if (!validar_historia()) {
        hayErrores = true;
    }
   
    if (!validar_color()) {
        hayErrores = true;
    }

    if (!validar_caracteristicas()) {
        hayErrores = true;
    }

    if (!validar_talla()) {
        hayErrores = true;
    }

    if (!hayErrores) {
        this.submit();
    }

});