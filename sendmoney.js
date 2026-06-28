document.addEventListener('DOMContentLoaded', () => {
    const formContacto = document.getElementById('nuevoContactoForm');
    const selectContacto = document.getElementById('selectContacto');
    const formEnvio = document.getElementById('envioDineroForm');
    const mensaje = document.getElementById('mensajeEnvio');

    // 1. Lógica para capturar y agregar el nuevo contacto al desplegable
    formContacto.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('cNombre').value;
        const Run = document.getElementById('crun').value;
        const banco = document.getElementById('cBanco').value;
        const tipodecuenta = document.getElementById('cTipodecuenta').value;
        const cNumerodecuenta = document.getElementById('cNumerodecuenta').value;
        const alias = document.getElementById('cAlias').value;
        

        // Creamos un nuevo elemento de opción para el desplegable (Select)
        const nuevaOpcion = document.createElement('option');
        nuevaOpcion.value = cNumerodecuenta;
        nuevaOpcion.textContent = `${nombre} ${Run} | ${banco} | (tipodecuenta) : ${tipodecuenta}  | cNumerodecuenta: ${cNumerodecuenta}  Alias: ${alias}`;
        
        selectContacto.appendChild(nuevaOpcion);

        alert("Contacto agregado a la lista de forma exitosa");
        formContacto.reset();
        
        // Ocultar el formulario colapsable automáticamente
        $('#formEmergente').collapse('hide');
    });

    // 2. Lógica para enviar el dinero
    formEnvio.addEventListener('submit', (e) => {
        e.preventDefault();

        const monto = parseFloat(document.getElementById('montoEnviar').value);
        let saldoActual = parseFloat(localStorage.getItem('saldoWallet'));

        if (monto > saldoActual) {
            mensaje.innerHTML = `<div class="alert alert-danger">Error: Fondos insuficientes. Tu saldo actual es menor.</div>`;
            return;
        }

        if (monto <= 0) {
            mensaje.innerHTML = `<div class="alert alert-warning">Monto inválido.</div>`;
            return;
        }

        // Modificar saldo restando el envío
        let nuevoSaldo = saldoActual - monto;
        localStorage.setItem('saldoWallet', nuevoSaldo.toString());

        // Guardar en el historial
        let historial = JSON.parse(localStorage.getItem('historialWallet')) || [];
        historial.unshift({ tipo: "Envío", monto: monto, fecha: new Date().toLocaleDateString() });
        localStorage.setItem('historialWallet', JSON.stringify(historial));

        mensaje.innerHTML = `<div class="alert alert-success">¡Confirmado! Dinero enviado con éxito.</div>`;
        
        setTimeout(() => {
            window.location.href = "menu.html";
        }, 1500);
    });
});