let pacientes = [];
function registrarPaciente() {
    const nombre = document.getElementById('nombre').value;
    const edad = parseInt(document.getElementById('edad').value);
    const tipo = document.getElementById('tipoConsulta').value;
    if (!nombre || isNaN(edad)) return;
    let costoBase = 0;
    if (tipo === "General") costoBase = 400;
    else if (tipo === "Especialista") costoBase = 800;
    else if (tipo === "Urgencia") costoBase = 1200;
    let descuento = 0;
    if (edad >= 60) {
        descuento = costoBase * 0.25;
    }
    const total = costoBase - descuento;
    pacientes.push({ nombre, edad, tipo, costoBase, descuento, total });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaPacientes tbody');
    tbody.innerHTML = "";
    pacientes.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.edad}</td>
                <td>${p.tipo}</td>
                <td>L. ${p.costoBase.toFixed(2)}</td>
                <td>L. ${p.descuento.toFixed(2)}</td>
                <td>L. ${p.total.toFixed(2)}</td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudado = 0;
    let cGen = 0, cEsp = 0, cUrg = 0;
    pacientes.forEach(p => {
        recaudado += p.total;
        if (p.tipo === "General") cGen++;
        else if (p.tipo === "Especialista") cEsp++;
        else if (p.tipo === "Urgencia") cUrg++;
    });
    document.getElementById('totalPacientes').innerText = pacientes.length;
    document.getElementById('totalRecaudado').innerText = recaudado.toFixed(2);
    document.getElementById('countGen').innerText = cGen;
    document.getElementById('countEsp').innerText = cEsp;
    document.getElementById('countUrg').innerText = cUrg;
}

function limpiar() {
    document.getElementById('nombre').value = "";
    document.getElementById('edad').value = "";
    document.getElementById('nombre').focus();
}