$(document).ready(function() {
    // 1. Leer el saldo guardado en el Local Storage y mostrarlo con jQuery
    const saldoGuardado = localStorage.getItem('saldoWallet') || "0";
    $('#saldoTxt').text("$" + saldoGuardado);

    // 2. Crear la función para reutilizar el efecto de redirección
    function irAPagina(nombrePantalla, archivoHtml) {
        // Usamos jQuery para cambiar el texto de la leyenda
        $('#leyendaRedireccion').text("Redirigiendo a " + nombrePantalla + "...");
        
        setTimeout(function() {
            window.location.href = archivoHtml;
        }, 1200);
    }

    // 3. Asignar los eventos del clic a cada botón usando los selectores de jQuery ($)
    $('#btnDepositar').click(function() {
        irAPagina('Depósito', 'deposit.html');
    });

    $('#btnEnviar').click(function() {
        irAPagina('Enviar Dinero', 'sendmoney.html');
    });

    $('#btnMovimientos').click(function() {
        irAPagina('Últimos Movimientos', 'transactions.html');
    });
});