let ventas = [];
function registrarVenta() {
    const nombre = document.getElementById('repuesto').value;
    const precio = parseFloat(document.getElementById('precio').value);
    const cantidad = parseInt(document.getElementById('cantidad').value);
    const tipo = document.getElementById('tipoCliente').value;
    if (!nombre || isNaN(precio) || isNaN(cantidad)) return;
    const subtotal = precio * cantidad;
    let porcentaje = 0;
    if (tipo === "Taller") porcentaje = 0.10;
    else if (tipo === "Distribuidor") porcentaje = 0.20;
    const descuento = subtotal * porcentaje;
    const total = subtotal - descuento;
    ventas.push({ 
        nombre, 
        tipo, 
        cantidad, 
        precio, 
        descuento, 
        total 
    });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaVentas tbody');
    tbody.innerHTML = "";
    ventas.forEach(v => {
        tbody.innerHTML += `
            <tr>
                <td>${v.nombre}</td>
                <td>${v.tipo}</td>
                <td>${v.cantidad}</td>
                <td>L. ${v.precio.toFixed(2)}</td>
                <td>L. ${v.descuento.toFixed(2)}</td>
                <td><strong>L. ${v.total.toFixed(2)}</strong></td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudado = 0;
    let descuentosTotal = 0;
    let ingresosPorRepuesto = {};
    ventas.forEach(v => {
        recaudado += v.total;
        descuentosTotal += v.descuento;

        if (!ingresosPorRepuesto[v.nombre]) {
            ingresosPorRepuesto[v.nombre] = 0;
        }
        ingresosPorRepuesto[v.nombre] += v.total;
    });
    let mayorIngreso = 0;
    let nombreTop = "--";
    for (let nombre in ingresosPorRepuesto) {
        if (ingresosPorRepuesto[nombre] > mayorIngreso) {
            mayorIngreso = ingresosPorRepuesto[nombre];
            nombreTop = nombre;
        }
    }
    document.getElementById('totalVendido').innerText = recaudado.toFixed(2);
    document.getElementById('totalDescuentos').innerText = descuentosTotal.toFixed(2);
    document.getElementById('repuestoTop').innerText = 
        ventas.length > 0 ? `${nombreTop} (L. ${mayorIngreso.toFixed(2)})` : "--";
}

function limpiar() {
    document.getElementById('repuesto').value = "";
    document.getElementById('precio').value = "";
    document.getElementById('cantidad').value = "";
    document.getElementById('repuesto').focus();
}