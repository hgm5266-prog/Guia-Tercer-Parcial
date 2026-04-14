let registros = [];
function registrarAlquiler() {
    const nombre = document.getElementById('nombre').value;
    const tipo = document.getElementById('tipoHabitacion').value;
    const dias = parseInt(document.getElementById('dias').value);
    if (!nombre || isNaN(dias) || dias <= 0) return;
    let tarifa = 0;
    if (tipo === "Sencilla") tarifa = 500;
    else if (tipo === "Doble") tarifa = 800;
    else if (tipo === "Suite") tarifa = 1500;
    const subtotal = tarifa * dias;
    const impuesto = subtotal * 0.15;
    const total = subtotal + impuesto;
    registros.push({ nombre, tipo, dias, subtotal, impuesto, total });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaAlquiler tbody');
    tbody.innerHTML = "";
    registros.forEach(r => {
        tbody.innerHTML += `
            <tr>
                <td>${r.nombre}</td>
                <td>${r.tipo}</td>
                <td>${r.dias}</td>
                <td>L. ${r.subtotal.toFixed(2)}</td>
                <td>L. ${r.impuesto.toFixed(2)}</td>
                <td>L. ${r.total.toFixed(2)}</td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudado = 0;
    let conteoTipos = { Sencilla: 0, Doble: 0, Suite: 0 };
    registros.forEach(r => {
        recaudado += r.total;
        conteoTipos[r.tipo]++;
    });
    let masSolicitada = Object.keys(conteoTipos).reduce((a, b) => 
        conteoTipos[a] > conteoTipos[b] ? a : b
    );
    document.getElementById('totalClientes').innerText = registros.length;
    document.getElementById('totalRecaudado').innerText = recaudado.toFixed(2);
    document.getElementById('habitacionTop').innerText = 
        registros.length > 0 ? masSolicitada : "--";
}

function limpiar() {
    document.getElementById('nombre').value = "";
    document.getElementById('dias').value = "";
    document.getElementById('nombre').focus();
}