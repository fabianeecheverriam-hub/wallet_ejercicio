$(document).ready(function() {
    
    // 1. Mostrar el saldo actual al cargar la página (Consigna)
    let saldoActual = parseFloat(localStorage.getItem('saldoWallet')) || 0;
    $('#saldoActualDisplay').text('$' + saldoActual);

    // Manejar el envío del formulario con jQuery
    $('#depositForm').submit(function(e) {
        e.preventDefault();

        // Convertimos el valor usando selectores de jQuery
        const montoADepositar = parseFloat($('#depositAmount').val());

        // Validación
        if (montoADepositar <= 0) {
            $('#alert-container').html(`<div class="alert alert-warning">Ingresa un monto mayor a 0.</div>`);
            return;
        }

        // Operación matemática con el saldo
        let nuevoSaldo = saldoActual + montoADepositar;
        localStorage.setItem('saldoWallet', nuevoSaldo.toString());

        // Registramos  historial
        registrarOperacion("deposito", montoADepositar);

        // 2. Agregar leyenda con el monto depositado utilizando jQuery (Consigna)
        $('#leyendaMonto').text('Has depositado de forma exitosa: $' + montoADepositar);

        // 3. Mejoras en el mensaje de éxito usando Bootstrap y #alert-container (Consigna)
        $('#alert-container').html(`<div class="alert alert-success">¡Depósito exitoso! Saldo actualizado correctamente.</div>`);
        
        // 4. Redirigir después de un retraso de 2 segundos 
        setTimeout(function() {
            window.location.href = "menu.html";
        }, 2000); // 2000 milisegundos = 2 segundos
    });
});

function registrarOperacion(tipo, monto) {
    let historial = JSON.parse(localStorage.getItem('historialWallet')) || [];
    historial.unshift({ tipo: tipo, monto: monto, fecha: new Date().toLocaleDateString() });
    localStorage.setItem('historialWallet', JSON.stringify(historial));
}