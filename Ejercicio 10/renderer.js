let matriculados = [];
function registrarMatricula() {
    const nombre = document.getElementById('estudiante').value;
    const carrera = document.getElementById('carrera').value;
    const numClases = parseInt(document.getElementById('clases').value);
    const costo = parseFloat(document.getElementById('costoClase').value);
    if (!nombre || isNaN(numClases) || isNaN(costo)) return;
    const subtotal = numClases * costo;
    let descuento = 0;
    if (numClases > 5) {
        descuento = subtotal * 0.10;
    }
    const total = subtotal - descuento;
    matriculados.push({ nombre, carrera, numClases, subtotal, descuento, total });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaMatricula tbody');
    tbody.innerHTML = "";
    matriculados.forEach(m => {
        tbody.innerHTML += `
            <tr>
                <td>${m.nombre}</td>
                <td>${m.carrera}</td>
                <td>${m.numClases}</td>
                <td>L. ${m.subtotal.toFixed(2)}</td>
                <td>L. ${m.descuento.toFixed(2)}</td>
                <td>L. ${m.total.toFixed(2)}</td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudado = 0;
    let conteoCarreras = {};
    matriculados.forEach(m => {
        recaudado += m.total;

        conteoCarreras[m.carrera] = (conteoCarreras[m.carrera] || 0) + 1;
    });
    let maxEst = 0;
    let carreraMasPopular = "--";
    for (let c in conteoCarreras) {
        if (conteoCarreras[c] > maxEst) {
            maxEst = conteoCarreras[c];
            carreraMasPopular = c;
        }
    }
    document.getElementById('totalEst').innerText = matriculados.length;
    document.getElementById('totalRec').innerText = recaudado.toFixed(2);
    document.getElementById('carreraTop').innerText = 
        matriculados.length > 0 ? `${carreraMasPopular} (${maxEst})` : "--";
}

function limpiar() {
    document.getElementById('estudiante').value = "";
    document.getElementById('clases').value = "";
    document.getElementById('costoClase').value = "";
    document.getElementById('estudiante').focus();
}