let registros = [];
function registrarProduccion() {
    const nombre = document.getElementById('empleado').value;
    const cant = parseInt(document.getElementById('unidades').value);
    const pagoU = parseFloat(document.getElementById('pagoUnidad').value);
    if (!nombre || isNaN(cant) || isNaN(pagoU)) return;
    let bono = 0;
    if (cant > 100) {
        bono = 500;
    }
    const totalPagar = (cant * pagoU) + bono;
    registros.push({ 
        nombre, 
        cant, 
        pagoU, 
        bono, 
        totalPagar 
    });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaProduccion tbody');
    tbody.innerHTML = "";
    registros.forEach(r => {
        tbody.innerHTML += `
            <tr>
                <td>${r.nombre}</td>
                <td>${r.cant}</td>
                <td>L. ${r.pagoU.toFixed(2)}</td>
                <td>L. ${r.bono.toFixed(2)}</td>
                <td><strong>L. ${r.totalPagar.toFixed(2)}</strong></td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let nominaTotal = 0;
    let unidadesTotales = 0;
    let empleadoMax = registros[0];
    let empleadoMin = registros[0];
    registros.forEach(r => {
        nominaTotal += r.totalPagar;
        unidadesTotales += r.cant;
        if (r.cant > empleadoMax.cant) empleadoMax = r;
        if (r.cant < empleadoMin.cant) empleadoMin = r;
    });
    const promedio = unidadesTotales / registros.length;
    document.getElementById('totalNomina').innerText = nominaTotal.toFixed(2);
    document.getElementById('promedioProd').innerText = promedio.toFixed(2);
    document.getElementById('maxProd').innerText = 
        registros.length > 0 ? `${empleadoMax.nombre} (${empleadoMax.cant} u.)` : "--";
    document.getElementById('minProd').innerText = 
        registros.length > 0 ? `${empleadoMin.nombre} (${empleadoMin.cant} u.)` : "--";
}

function limpiar() {
    document.getElementById('empleado').value = "";
    document.getElementById('unidades').value = "";
    document.getElementById('pagoUnidad').value = "";
    document.getElementById('empleado').focus();
}