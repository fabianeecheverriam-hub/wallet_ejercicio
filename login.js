$(document).ready(function() {

    // Inicializamos el saldo en el Local Storage si no existe
    if (!localStorage.getItem('saldoWallet')) {
        localStorage.setItem('saldoWallet', '600000');
    }

    // Escuchamos cuando el usuario envía el formulario
    $('#loginForm').submit(function(evento) {
        evento.preventDefault(); // Evita que la página se recargue solo

        // Capturamos lo que escribió el usuario usando jQuery
        const correoIngresado = $('#email').val().trim();
        const claveIngresada = $('#password').val().trim();

        // Comparamos los datos tal cual me pediste
        if (correoIngresado === "usuario@wallet.com" && claveIngresada === "123456") {
            
            // Inyectamos el aviso de Bootstrap exitoso
            $('#mensajeAlerta').html('<div class="alert alert-success">¡Perfecto! Credenciales correctas. Redirigiendo a tu cuenta...</div>');
            
            // Esperamos un segundo y medio y redirigimos
            setTimeout(function() {
                window.location.href = "menu.html"; 
            }, 1500);

        } else {
            // Inyectamos el aviso de error
            $('#mensajeAlerta').html('<div class="alert alert-danger">Error: Email o contraseña incorrectos.</div>');
        }
    });
});