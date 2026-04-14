let inventario = [];
function registrarProducto() {
    const nom = document.getElementById('nombre').value;
    const cat = document.getElementById('categoria').value;
    const compra = parseFloat(document.getElementById('pCompra').value);
    const venta = parseFloat(document.getElementById('pVenta').value);
    const cant = parseInt(document.getElementById('cantidad').value);
    if (!nom || !cat || isNaN(compra) || isNaN(venta) || isNaN(cant)) return;
    const valorTotal = compra * cant;
    const gananciaIndividual = (venta - compra) * cant;
    inventario.push({
        nom,
        cat,
        cant,
        valorTotal,
        gananciaIndividual
    });
    actualizarTabla();
    calcularEstadisticas();
    limpiarCampos();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaInventario tbody');
    tbody.innerHTML = ""; 
    inventario.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.nom}</td>
                <td>${p.cat}</td>
                <td>${p.cant}</td>
                <td>L. ${p.valorTotal.toFixed(2)}</td>
                <td>L. ${p.gananciaIndividual.toFixed(2)}</td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let vTotalInv = 0;
    let gTotalPot = 0;
    let maxProd = inventario[0];
    inventario.forEach(p => {
        vTotalInv += p.valorTotal;
        gTotalPot += p.gananciaIndividual;
        if (p.valorTotal > maxProd.valorTotal) {
            maxProd = p;
        }
    });
    document.getElementById('valorTotalInv').innerText = vTotalInv.toFixed(2);
    document.getElementById('gananciaTotal').innerText = gTotalPot.toFixed(2);
    document.getElementById('mayorValorProd').innerText = `${maxProd.nom} (L. ${maxProd.valorTotal.toFixed(2)})`;
}

function limpiarCampos() {
    document.getElementById('nombre').value = "";
    document.getElementById('categoria').value = "";
    document.getElementById('pCompra').value = "";
    document.getElementById('pVenta').value = "";
    document.getElementById('cantidad').value = "";
    document.getElementById('nombre').focus();
}