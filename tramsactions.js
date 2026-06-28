document.addEventListener('DOMContentLoaded', () => {
    const contenedorLista = document.getElementById('listaMovimientos');
    
    // Leemos el historial guardado en la libreta digital
    let historial = JSON.parse(localStorage.getItem('historialWallet')) || [];

    // Si la libreta está vacía, ponemos unos ejemplos por defecto
    if (historial.length === 0) {
        contenedorLista.innerHTML = `
            <li class="list-group-item text-muted text-center">No has realizado movimientos nuevos en esta sesión.</li>
            <li class="list-group-item">Compra en línea (Ejemplo) - $50.00</li>
            <li class="list-group-item">Depósito Inicial (Ejemplo) - $100.00</li>
        `;
        return;
    }

    // Si tiene datos, los recorremos uno por uno y los dibujamos en pantalla
    contenedorLista.innerHTML = ""; // Limpiamos la lista
    historial.forEach((operacion) => {
        const item = document.createElement('li');
        item.className = "list-group-item d-flex justify-content-between align-items-center";
        
        // Dependiendo de si es depósito o envío, cambiamos el color del texto
        if (operacion.tipo === "Depósito") {
            item.innerHTML = `<span>${operacion.fecha} - ${operacion.tipo}</span> <span class="text-success font-weight-bold">+$${operacion.monto}</span>`;
        } else {
            item.innerHTML = `<span>${operacion.fecha} - ${operacion.tipo}</span> <span class="text-danger font-weight-bold">-$${operacion.monto}</span>`;
        }
        
        contenedorLista.appendChild(item);
    });
});