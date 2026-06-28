document.addEventListener('DOMContentLoaded', () => {
    

    if (!localStorage.getItem('saldoWallet')) {
        localStorage.setItem('saldoWallet', '600000');
    }

    const formulario = document.getElementById('loginForm');
    const alerta = document.getElementById('mensajeAlerta');

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault(); // Evita que la página se recargue automáticamente

        const correoIngresado = document.getElementById('email').value;
        const claveIngresada = document.getElementById('password').value;

        // usuario y clave  para la prueba
        if (correoIngresado === "usuario@wallet.com" && claveIngresada === "123456") {
            
            // Alerta si está todo correcto
            alerta.innerHTML = `<div class="alert alert-success">¡Perfecto! Credenciales correctas. Redirigiendo a tu cuenta...</div>`;
            
            // tiempo de espera para reenviar al menú
            setTimeout(() => {
                window.location.href = "menu.html";
            }, 1500);

        } else {
            // mensaje de alerta si está incorrecto 
            alerta.innerHTML = `<div class="alert alert-danger">Error: Email o contraseña incorrectos.</div>`;
        }
    });
});