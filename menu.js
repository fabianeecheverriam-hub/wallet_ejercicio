document.addEventListener('DOMContentLoaded', () => {
    // 1. Leer el saldo guardado en la libreta y mostrarlo en la pantalla
    const saldoGuardado = localStorage.getItem('saldoWallet');
    document.getElementById('saldoTxt').textContent = "$" + saldoGuardado;

    // 2. Capturar los tres botones
    const btnDepositar = document.getElementById('btnDepositar');
    const btnEnviar = document.getElementById('btnEnviar');
    const btnMovimientos = document.getElementById('btnMovimientos');
    const leyenda = document.getElementById('leyendaRedireccion');

    // 3. Crear una función para reutilizar el efecto de redirección solicitado
    function irAPagina(nombrePantalla, archivoHtml) {
        leyenda.textContent = "Redirigiendo a " + nombrePantalla + "...";
        
        setTimeout(() => {
            window.location.href = archivoHtml;
        }, 1200);
    }

    // 4. Asignar los eventos del clic a cada botón
    btnDepositar.addEventListener('click', () => irAPagina('Depósito', 'deposit.html'));
    btnEnviar.addEventListener('click', () => irAPagina('Enviar Dinero', 'sendmoney.html'));
    btnMovimientos.addEventListener('click', () => irAPagina('Últimos Movimientos', 'transactions.html'));
});