let pagos = [];
function registrarPago() {
    const nombre = document.getElementById('estudiante').value;
    const mensualidad = parseFloat(document.getElementById('mensualidad').value);
    const recargo = parseFloat(document.getElementById('recargo').value) || 0;
    const descuento = parseFloat(document.getElementById('descuento').value) || 0;
    if (!nombre || isNaN(mensualidad)) return;
    const totalEstudiante = mensualidad + recargo - descuento;
    pagos.push({ 
        nombre, 
        mensualidad, 
        recargo, 
        descuento, 
        totalEstudiante 
    });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaPagos tbody');
    tbody.innerHTML = "";
    pagos.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>L. ${p.mensualidad.toFixed(2)}</td>
                <td>L. ${p.recargo.toFixed(2)}</td>
                <td>L. ${p.descuento.toFixed(2)}</td>
                <td><strong>L. ${p.totalEstudiante.toFixed(2)}</strong></td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudado = 0;
    let descOtorgados = 0;
    let max = pagos[0];
    let min = pagos[0];
    pagos.forEach(p => {
        recaudado += p.totalEstudiante;
        descOtorgados += p.descuento;

        if (p.totalEstudiante > max.totalEstudiante) max = p;
        if (p.totalEstudiante < min.totalEstudiante) min = p;
    });
    document.getElementById('totalRecaudado').innerText = recaudado.toFixed(2);
    document.getElementById('totalDescuentos').innerText = descOtorgados.toFixed(2);
    document.getElementById('pagoMax').innerText = 
        pagos.length > 0 ? `${max.nombre} (L. ${max.totalEstudiante.toFixed(2)})` : "--";
    document.getElementById('pagoMin').innerText = 
        pagos.length > 0 ? `${min.nombre} (L. ${min.totalEstudiante.toFixed(2)})` : "--";
}

function limpiar() {
    document.getElementById('estudiante').value = "";
    document.getElementById('mensualidad').value = "";
    document.getElementById('recargo').value = "";
    document.getElementById('descuento').value = "";
    document.getElementById('estudiante').focus();
}