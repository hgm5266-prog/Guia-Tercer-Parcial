let prestamos = [];
function registrarPrestamo() {
    const estudiante = document.getElementById('estudiante').value;
    const libro = document.getElementById('libro').value;
    const dias = parseInt(document.getElementById('dias').value);
    const retraso = parseInt(document.getElementById('diasRetraso').value) || 0;
    if (!estudiante || !libro || isNaN(dias)) return;
    const costoMulta = retraso * 20;
    prestamos.push({ 
        estudiante, 
        libro, 
        dias, 
        retraso, 
        costoMulta 
    });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaBiblioteca tbody');
    tbody.innerHTML = "";
    prestamos.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.estudiante}</td>
                <td>${p.libro}</td>
                <td>${p.dias}</td>
                <td>${p.retraso} días</td>
                <td><strong>L. ${p.costoMulta.toFixed(2)}</strong></td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudadoMultas = 0;
    let librosConteo = {};
    prestamos.forEach(p => {
        recaudadoMultas += p.costoMulta;

        librosConteo[p.libro] = (librosConteo[p.libro] || 0) + 1;
    });
    let maxRepeticiones = 0;
    let libroMasPopular = "--";
    for (let titulo in librosConteo) {
        if (librosConteo[titulo] > maxRepeticiones) {
            maxRepeticiones = librosConteo[titulo];
            libroMasPopular = titulo;
        }
    }
    document.getElementById('totalPrestamos').innerText = prestamos.length;
    document.getElementById('totalMultas').innerText = recaudadoMultas.toFixed(2);
    document.getElementById('libroTop').innerText = 
        prestamos.length > 0 ? `${libroMasPopular} (${maxRepeticiones})` : "--";
}

function limpiar() {
    document.getElementById('estudiante').value = "";
    document.getElementById('libro').value = "";
    document.getElementById('dias').value = "";
    document.getElementById('diasRetraso').value = "";
    document.getElementById('estudiante').focus();
}