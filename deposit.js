document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('depositForm');
    const mensaje = document.getElementById('mensajeDeposito');

    formulario.addEventListener('submit', (e) => {
        e.preventDefault();

        // Convertimos el texto ingresado a un número matemático limpio
        const montoADepositar = parseFloat(document.getElementById('depositAmount').value);

        // Validación: que no sea cero ni negativo
        if (montoADepositar <= 0) {
            mensaje.innerHTML = `<div class="alert alert-warning">Ingresa un monto mayor a 0.</div>`;
            return;
        }

        // Sacamos el saldo actual de la libreta, le sumamos el depósito y lo volvemos a anotar
        let saldoActual = parseFloat(localStorage.getItem('saldoWallet'));
        let nuevoSaldo = saldoActual + montoADepositar;
        localStorage.setItem('saldoWallet', nuevoSaldo.toString());

        // Guardamos este movimiento en el historial (Explicado de forma simple en el paso de transacciones)
        registrarOperacion("Depósito", montoADepositar);

        mensaje.innerHTML = `<div class="alert alert-success">¡Depósito exitoso! Saldo actualizado.</div>`;
        
        setTimeout(() => {
            window.location.href = "menu.html";
        }, 1500);
    });
});

// Función auxiliar para registrar el movimiento en una lista oculta
function registrarOperacion(tipo, monto) {
    let historial = JSON.parse(localStorage.getItem('historialWallet')) || [];
    historial.unshift({ tipo: tipo, monto: monto, fecha: new Date().toLocaleDateString() });
    localStorage.setItem('historialWallet', JSON.stringify(historial));
}