let empleados = [];
function registrarEmpleado() {
    const nom = document.getElementById('nombre').value;
    const pago = parseFloat(document.getElementById('pagoHora').value);
    const hrs = parseFloat(document.getElementById('horas').value);
    if (!nom || isNaN(pago) || isNaN(hrs)) return;
    let salarioFinal = 0;
    let horasExtra = 0;
    if (hrs > 40) {
        horasExtra = hrs - 40;
        salarioFinal = (40 * pago) + (horasExtra * (pago * 2));
    } else {
        salarioFinal = hrs * pago;
    }
    empleados.push({ 
        nom, 
        hrs, 
        horasExtra, 
        salarioFinal 
    });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaPlanilla tbody');
    tbody.innerHTML = ""; 
    empleados.forEach(e => {
        tbody.innerHTML += `
            <tr>
                <td>${e.nom}</td>
                <td>${e.hrs}</td>
                <td>${e.horasExtra}</td>
                <td>L. ${e.salarioFinal.toFixed(2)}</td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let total = 0;
    let max = empleados[0];
    let min = empleados[0];
    empleados.forEach(e => {
        total += e.salarioFinal;
        if (e.salarioFinal > max.salarioFinal) max = e;
        if (e.salarioFinal < min.salarioFinal) min = e;
    });
    document.getElementById('totalPlanilla').innerText = total.toFixed(2);
    document.getElementById('mayorSalario').innerText = `${max.nom} (L. ${max.salarioFinal.toFixed(2)})`;
    document.getElementById('menorSalario').innerText = `${min.nom} (L. ${min.salarioFinal.toFixed(2)})`;
}

function limpiar() {
    document.getElementById('nombre').value = "";
    document.getElementById('pagoHora').value = "";
    document.getElementById('horas').value = "";
    document.getElementById('nombre').focus();
}