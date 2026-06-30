$(document).ready(function() {

    // 1. Mostrar y ocultar el formulario de contactos con jQuery (.show() y .hide())
    $('#btnMostrarForm').click(function() {
        $('#formEmergente').show(300); // Se despliega visualmente
    });

    $('#btnCancelarContacto').click(function() {
        $('#formEmergente').hide(300); // Se oculta visualmente
        $('#nuevoContactoForm')[0].reset(); // Resetea el formulario al cancelar
    });

    // 2. Validar y Guardar el nuevo contacto
    $('#nuevoContactoForm').submit(function(e) {
        e.preventDefault();

        const nombre = $('#cNombre').val().trim();
        const run = $('#crun').val().trim();
        const banco = $('#cBanco').val().trim();
        const tipodecuenta = $('#cTipodecuenta').val().trim();
        const nroCuenta = $('#cNumerodecuenta').val().trim();
        const alias = $('#cAlias').val().trim();

        // VALIDACIÓN: Asegurar que el número de cuenta contenga solo números
        if (isNaN(nroCuenta)) {
            alert("Error: El número de cuenta debe contener únicamente números.");
            return;
        }

        // Creamos la opción asegurando que data-nombre y data-alias queden impresos físicamente
        const nuevaOpcion = `<option value="${nroCuenta}" data-nombre="${nombre.toLowerCase()}" data-alias="${alias.toLowerCase()}">
            ${nombre} (Cuenta: ${nroCuenta}) [Alias: ${alias}]
        </option>`;

        // Añadimos a la agenda desplegable
        $('#selectContacto').append(nuevaOpcion);

        alert("Contacto agregado a la lista de forma exitosa");
        $('#nuevoContactoForm')[0].reset();
        $('#formEmergente').hide(300);
    });

    // 3. Realizar búsqueda en la agenda de transferencias (¡ULTIMO INTENTO!!!)
    $('#buscarContacto').on('input', function() {
        // Capturamos lo que escribió el usuario y lo pasamos a minúsculas
        const termino = $(this).val().toLowerCase().trim();

        // Recorremos cada una de las opciones del menú desplegable
        $('#selectContacto option').each(function() {
            const $opcion = $(this);
            const valorOption = $opcion.val();

            // Si es la opción por defecto ("-- Elige un contacto --"), la dejamos siempre visible
            if (valorOption === "") return; 

            // Leemos el nombre y el alias que están guardados en los atributos del HTML
            const nombre = ($opcion.attr('data-nombre') || '').toString().toLowerCase();
            const alias = ($opcion.attr('data-alias') || '').toString().toLowerCase();

            // Comprobamos si el término buscado está dentro del nombre o del alias
            const coincide = nombre.includes(termino) || alias.includes(termino);

            // .toggle(true) muestra la opción; .toggle(false) la oculta
            $opcion.toggle(coincide);

            // Si la opción que se ocultó estaba seleccionada, limpiamos la selección
            if (!coincide && $opcion.is(':selected')) {
                $('#selectContacto').val('');
                $('#btnEnviarDinero').hide(); // Ocultamos el botón de enviar dinero
            }
        });
    });
    // 4. Mostrar y ocultar el botón "Enviar dinero" según selección
    $('#selectContacto').change(function() {
        if ($(this).val() !== "") {
            $('#btnEnviarDinero').show(); // Aparece si hay un contacto seleccionado
        } else {
            $('#btnEnviarDinero').hide(); // Se oculta si no hay nada seleccionado
        }
    });

    // 5. Lógica para enviar el dinero
    $('#envioDineroForm').submit(function(e) {
        e.preventDefault();

        const monto = parseFloat($('#montoEnviar').val());
        let saldoActual = parseFloat(localStorage.getItem('saldoWallet')) || 0;

        if (monto > saldoActual) {
            $('#mensajeEnvio').html(`<div class="alert alert-danger">Error: Fondos insuficientes. Tu saldo actual es menor.</div>`);
            return;
        }

        if (monto <= 0) {
            $('#mensajeEnvio').html(`<div class="alert alert-warning">Monto inválido. Ingrese un valor mayor a cero.</div>`);
            return;
        }

        // Operación y actualización de LocalStorage
        let nuevoSaldo = saldoActual - monto;
        localStorage.setItem('saldoWallet', nuevoSaldo.toString());

        // Guardar en el historial
        let historial = JSON.parse(localStorage.getItem('historialWallet')) || [];
        historial.unshift({ tipo: "transferencia", monto: monto, fecha: new Date().toLocaleDateString() });
        localStorage.setItem('historialWallet', JSON.stringify(historial));

        // Mostrar un mensaje de confirmación después de enviar dinero en la parte inferior
        $('#mensajeEnvio').html(`<div class="alert alert-success">¡Envío realizado con éxito! Redirigiendo...</div>`);
        
        setTimeout(function() {
            window.location.href = "menu.html";
        }, 1500);
    });
});