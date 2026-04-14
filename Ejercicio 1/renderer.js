let lista = [];
function registrar() {
    const nom = document.getElementById('nombre').value;
    const v1 = parseFloat(document.getElementById('n1').value);
    const v2 = parseFloat(document.getElementById('n2').value);
    const v3 = parseFloat(document.getElementById('n3').value);
    if (!nom || isNaN(v1) || isNaN(v2) || isNaN(v3)) return;
    const promedio = (v1 + v2 + v3) / 3;
    const estado = promedio >= 65 ? "Aprobado" : "Reprobado";
    lista.push({ nom, promedio, estado });
    actualizarTabla();
    calcularEstadisticas();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tabla tbody');
    tbody.innerHTML = ""; 
    lista.forEach(e => {
        tbody.innerHTML += `
            <tr>
                <td>${e.nom}</td>
                <td>${e.promedio.toFixed(2)}</td>
                <td>${e.estado}</td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let suma = 0, ap = 0, re = 0;
    let mejor = lista[0], peor = lista[0];
    lista.forEach(e => {
        suma += e.promedio;
        if (e.promedio >= 65) ap++; else re++;
        if (e.promedio > mejor.promedio) mejor = e;
        if (e.promedio < peor.promedio) peor = e;
    });
    document.getElementById('promG').innerText = (suma / lista.length).toFixed(2);
    document.getElementById('aprob').innerText = ap;
    document.getElementById('repr').innerText = re;
    document.getElementById('mejor').innerText = mejor.nom;
    document.getElementById('peor').innerText = peor.nom;
}