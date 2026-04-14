let encomiendas = [];
function registrarEncomienda() {
    const remitente = document.getElementById('remitente').value;
    const destino = document.getElementById('destino').value;
    const peso = parseFloat(document.getElementById('peso').value);
    const tipo = document.getElementById('tipoEnvio').value;
    if (!remitente || !destino || isNaN(peso) || peso <= 0) return;
    let costoTotal = 0;
    if (tipo === "Estandar") {
        costoTotal = peso * 15;
    } else if (tipo === "Express") {
        costoTotal = (peso * 25) + 100;
    }
    encomiendas.push({ remitente, destino, peso, tipo, costoTotal });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaEncomiendas tbody');
    tbody.innerHTML = "";
    encomiendas.forEach(e => {
        tbody.innerHTML += `
            <tr>
                <td>${e.remitente}</td>
                <td>${e.destino}</td>
                <td>${e.peso} lb</td>
                <td>${e.tipo}</td>
                <td><strong>L. ${e.costoTotal.toFixed(2)}</strong></td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudado = 0;
    let conteoTipos = { Estandar: 0, Express: 0 };
    let maxEnvio = encomiendas[0];
    encomiendas.forEach(e => {
        recaudado += e.costoTotal;
        conteoTipos[e.tipo]++;

        if (e.costoTotal > maxEnvio.costoTotal) {
            maxEnvio = e;
        }
    });
    let masFrecuente = Object.keys(conteoTipos).reduce((a, b) => 
        conteoTipos[a] > conteoTipos[b] ? a : b
    );
    document.getElementById('totalEnvios').innerText = encomiendas.length;
    document.getElementById('totalRecaudado').innerText = recaudado.toFixed(2);
    document.getElementById('tipoTop').innerText = 
        encomiendas.length > 0 ? masFrecuente : "--";
    document.getElementById('envioCaro').innerText = 
        encomiendas.length > 0 ? `${maxEnvio.remitente} (L. ${maxEnvio.costoTotal.toFixed(2)})` : "--";
}

function limpiar() {
    document.getElementById('remitente').value = "";
    document.getElementById('destino').value = "";
    document.getElementById('peso').value = "";
    document.getElementById('remitente').focus();
}