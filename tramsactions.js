$(document).ready(function() {

    // 1. Obtener lista real de LocalStorage o crear lista ficticia si está vacía (Consigna)
    let listaTransacciones = JSON.parse(localStorage.getItem('historialWallet')) || [];

    if (listaTransacciones.length === 0) {
        // Inicializamos con una lista ficticia base si el usuario no ha operado aún
        listaTransacciones = [
            { tipo: 'deposito', monto: 100.00, fecha: new Date().toLocaleDateString() },
            { tipo: 'compra', monto: 50.00, fecha: new Date().toLocaleDateString() },
            { tipo: 'transferencia', monto: 200.00, fecha: new Date().toLocaleDateString() }
        ];
        localStorage.setItem('historialWallet', JSON.stringify(listaTransacciones));
    }

    // 2. Función obligatoria para transformar el tipo a un formato legible (Consigna)
    function getTipoTransaccion(tipo) {
        // Normalizamos a minúsculas por si viene con mayúsculas de otras pantallas
        let tipoNormalizado = tipo.toLowerCase();
        
        if (tipoNormalizado === 'deposito' || tipoNormalizado === 'depósito') return 'Depósito Realizado';
        if (tipoNormalizado === 'transferencia' || tipoNormalizado === 'envío' || tipoNormalizado === 'envio') return 'Transferencia Enviada';
        if (tipoNormalizado === 'compra') return 'Compra en Línea';
        return tipo;
    }

    // 3. Función obligatoria para pintar los movimientos según el filtro (Consigna)
    function mostrarUltimosMovimientos(filtro) {
        const $contenedorLista = $('#listaMovimientos');
        $contenedorLista.empty(); // Limpiamos la lista usando jQuery

        listaTransacciones.forEach((operacion) => {
            // Normalizamos el tipo interno
            let tipoInterno = operacion.tipo.toLowerCase();
            if (tipoInterno === 'envío' || tipoInterno === 'envio') tipoInterno = 'transferencia';
            if (tipoInterno === 'depósito') tipoInterno = 'deposito';

            // Comprobar si el movimiento pasa el filtro seleccionado
            if (filtro === 'todos' || tipoInterno === filtro) {
                const textoTipoLegible = getTipoTransaccion(operacion.tipo);
                
                // Definir colores y signos estéticos según el tipo de movimiento
                let claseColor = (tipoInterno === 'deposito') ? 'text-success' : 'text-danger';
                let signo = (tipoInterno === 'deposito') ? '+' : '-';

                // Crear el elemento de lista de Bootstrap
                const itemHTML = `
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        <span>${operacion.fecha} - ${textoTipoLegible}</span>
                        <span class="${claseColor} font-weight-bold">${signo}$${operacion.monto}</span>
                    </li>
                `;
                
                // Lo agregamos a la lista con jQuery
                $contenedorLista.append(itemHTML);
            }
        });

        // Si después de filtrar no hay elementos que coincidan
        if ($contenedorLista.children().length === 0) {
            $contenedorLista.html('<li class="list-group-item text-muted text-center">No hay movimientos de este tipo.</li>');
        }
    }

    // Cargar todos los movimientos por defecto al abrir la pantalla
    mostrarUltimosMovimientos('todos');

    // 4. Capturar el evento de cambio del filtro usando jQuery (Consigna)
    $('#filtroTipo').change(function() {
        const tipoSeleccionado = $(this).val();
        mostrarUltimosMovimientos(tipoSeleccionado); // Llamamos dinámicamente a la función
    });
});