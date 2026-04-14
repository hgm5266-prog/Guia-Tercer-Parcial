let pedidos = [];
function registrarPedido() {
    const cliente = document.getElementById('cliente').value;
    const producto = document.getElementById('producto').value;
    const cantidad = parseInt(document.getElementById('cantidad').value);
    const precio = parseFloat(document.getElementById('precio').value);
    if (!cliente || !producto || isNaN(cantidad) || isNaN(precio)) return;
    const subtotal = cantidad * precio;
    let descuento = 0;
    if (subtotal > 1000) {
        descuento = subtotal * 0.10;
    }
    const total = subtotal - descuento;
    pedidos.push({ cliente, producto, cantidad, subtotal, descuento, total });
    actualizarTabla();
    calcularEstadisticas();
    limpiar();
}

function actualizarTabla() {
    const tbody = document.querySelector('#tablaPedidos tbody');
    tbody.innerHTML = "";
    pedidos.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.cliente}</td>
                <td>${p.producto}</td>
                <td>${p.cantidad}</td>
                <td>L. ${p.subtotal.toFixed(2)}</td>
                <td>L. ${p.descuento.toFixed(2)}</td>
                <td>L. ${p.total.toFixed(2)}</td>
            </tr>`;
    });
}

function calcularEstadisticas() {
    let recaudado = 0;
    let productosConteo = {};
    let clienteMayor = pedidos[0];
    pedidos.forEach(p => {
        recaudado += p.total;
        productosConteo[p.producto] = (productosConteo[p.producto] || 0) + p.cantidad;

        if (p.total > clienteMayor.total) {
            clienteMayor = p;
        }
    });
    let masVendido = Object.keys(productosConteo).reduce((a, b) => 
        productosConteo[a] > productosConteo[b] ? a : b, "--"
    );
    document.getElementById('totalVendido').innerText = recaudado.toFixed(2);
    document.getElementById('productoTop').innerText = masVendido;
    document.getElementById('clienteTop').innerText = 
        pedidos.length > 0 ? `${clienteMayor.cliente} (L. ${clienteMayor.total.toFixed(2)})` : "--";
}

function limpiar() {
    document.getElementById('cliente').value = "";
    document.getElementById('producto').value = "";
    document.getElementById('cantidad').value = "";
    document.getElementById('precio').value = "";
    document.getElementById('cliente').focus();
}