let facturas = [];
function registrarConsumo() {
    const nombre = document.getElementById('nombre').value;
    const kwh = parseFloat(document.getElementById('consumo').value);
    if (!nombre || isNaN(kwh) || kwh < 0) return;
    let tarifa = 0;
    if (kwh <= 100) {
        tarifa = 4.50; 
    } else if (kwh <= 300) {
        tarifa = 5.80; 
    } else {
        tarifa = 7.20; 
    }
    const subtotal = kwh * tarifa;
    const impuesto = subtotal * 0.15;
    const total = subtotal + impuesto;
    facturas.push({ nombre, kwh, subtotal, impuesto, total });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaEnergia tbody');
    tbody.innerHTML = "";
    facturas.forEach(f => {
        tbody.innerHTML += `
            <tr>
                <td>${f.nombre}</td>
                <td>${f.kwh} kWh</td>
                <td>L. ${f.subtotal.toFixed(2)}</td>
                <td>L. ${f.impuesto.toFixed(2)}</td>
                <td>L. ${f.total.toFixed(2)}</td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudado = 0;
    let sumaKwh = 0;
    let max = facturas[0];
    let min = facturas[0];
    facturas.forEach(f => {
        recaudado += f.total;
        sumaKwh += f.kwh;

        if (f.kwh > max.kwh) max = f;
        if (f.kwh < min.kwh) min = f;
    });
    const promedio = sumaKwh / facturas.length;
    document.getElementById('totalFacturado').innerText = recaudado.toFixed(2);
    document.getElementById('promedioConsumo').innerText = promedio.toFixed(2);
    document.getElementById('mayorConsumo').innerText = `${max.nombre} (${max.kwh} kWh)`;
    document.getElementById('menorConsumo').innerText = `${min.nombre} (${min.kwh} kWh)`;
}

function limpiar() {
    document.getElementById('nombre').value = "";
    document.getElementById('consumo').value = "";
    document.getElementById('nombre').focus();
}