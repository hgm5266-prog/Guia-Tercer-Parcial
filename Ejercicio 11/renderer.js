let serviciosRealizados = [];
function registrarServicio() {
    const cliente = document.getElementById('cliente').value;
    const servicio = document.getElementById('tipoServicio').value;
    const costo = parseFloat(document.getElementById('costoBase').value);
    const recargo = parseFloat(document.getElementById('recargoUrgencia').value) || 0;
    if (!cliente || isNaN(costo)) return;
    const totalPagar = costo + recargo;
    serviciosRealizados.push({ 
        cliente, 
        servicio, 
        costo, 
        recargo, 
        totalPagar 
    });
    actualizarTabla();
    calcularEstadisticas();
    limpiarCampos();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaServicios tbody');
    tbody.innerHTML = "";
    serviciosRealizados.forEach(s => {
        tbody.innerHTML += `
            <tr>
                <td>${s.cliente}</td>
                <td>${s.servicio}</td>
                <td>L. ${s.costo.toFixed(2)}</td>
                <td>L. ${s.recargo.toFixed(2)}</td>
                <td><strong>L. ${s.totalPagar.toFixed(2)}</strong></td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudado = 0;
    let conteoServicios = {};
    serviciosRealizados.forEach(s => {
        recaudado += s.totalPagar;

        conteoServicios[s.servicio] = (conteoServicios[s.servicio] || 0) + 1;
    });
    let maxFrecuencia = 0;
    let servicioMasPopular = "--";

    for (let tipo in conteoServicios) {
        if (conteoServicios[tipo] > maxFrecuencia) {
            maxFrecuencia = conteoServicios[tipo];
            servicioMasPopular = tipo;
        }
    }
    document.getElementById('totalServicios').innerText = serviciosRealizados.length;
    document.getElementById('totalRecaudado').innerText = recaudado.toFixed(2);
    document.getElementById('servicioTop').innerText = 
        serviciosRealizados.length > 0 ? `${servicioMasPopular} (${maxFrecuencia})` : "--";
}

function limpiarCampos() {
    document.getElementById('cliente').value = "";
    document.getElementById('costoBase').value = "";
    document.getElementById('recargoUrgencia').value = "";
    document.getElementById('cliente').focus();
}