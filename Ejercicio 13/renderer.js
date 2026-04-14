let registrosVentas = [];
function registrarVenta() {
    const nombre = document.getElementById('vendedor').value;
    const monto = parseFloat(document.getElementById('monto').value);
    const porcentaje = parseFloat(document.getElementById('porcentaje').value);
    if (!nombre || isNaN(monto) || isNaN(porcentaje)) return;
    const pagoComision = monto * (porcentaje / 100);
    const totalVendedor = monto + pagoComision;
    registrosVentas.push({ 
        nombre, 
        monto, 
        porcentaje, 
        pagoComision, 
        totalVendedor 
    });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaComisiones tbody');
    tbody.innerHTML = "";
    registrosVentas.forEach(r => {
        tbody.innerHTML += `
            <tr>
                <td>${r.nombre}</td>
                <td>L. ${r.monto.toFixed(2)}</td>
                <td>${r.porcentaje}%</td>
                <td>L. ${r.pagoComision.toFixed(2)}</td>
                <td><strong>L. ${r.totalVendedor.toFixed(2)}</strong></td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let ventaGlobal = 0;
    let comisionesGlobal = 0;
    let maxVendedor = registrosVentas[0];
    let minVendedor = registrosVentas[0];
    registrosVentas.forEach(r => {
        ventaGlobal += r.monto;
        comisionesGlobal += r.pagoComision;

        if (r.monto > maxVendedor.monto) maxVendedor = r;
        if (r.monto < minVendedor.monto) minVendedor = r;
    });
    document.getElementById('totalVentaGlobal').innerText = ventaGlobal.toFixed(2);
    document.getElementById('totalComisiones').innerText = comisionesGlobal.toFixed(2);
    document.getElementById('vendedorMax').innerText = 
        registrosVentas.length > 0 ? `${maxVendedor.nombre} (L. ${maxVendedor.monto.toFixed(2)})` : "--";
    document.getElementById('vendedorMin').innerText = 
        registrosVentas.length > 0 ? `${minVendedor.nombre} (L. ${minVendedor.monto.toFixed(2)})` : "--";
}

function limpiar() {
    document.getElementById('vendedor').value = "";
    document.getElementById('monto').value = "";
    document.getElementById('porcentaje').value = "";
    document.getElementById('vendedor').focus();
}