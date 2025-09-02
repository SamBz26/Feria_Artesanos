const API_URL_A = "http://localhost:3000/api/ARTESANO";

fetch(API_URL_A)
    .then(res => res.json())

    .then(data => {
        const tbody = document.querySelector("#tablaartesanos tbody");

        data.forEach(ARTESANO => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
        <td>${ARTESANO.ID_ARTESANO}</td>
        <td>${ARTESANO.NOMBRES}</td>
        <td>${ARTESANO.TELEFONO}</td>
        `;

        tbody.appendChild(fila);
        });
    });
const API_URL_P = "http://localhost:3000/api/PRODUCTO";
    fetch(API_URL_P)
    .then(resp => resp.json())
    .then(datapr => {
        const tsbody = document.querySelector("#tablaproductos tbody");

        datapr.forEach(PRODUCTO => {
        const filap = document.createElement("tr");

        filap.innerHTML = `
        <td>${PRODUCTO.ID_PRODUCTO}</td>
        <td>${PRODUCTO.NOMBRE_PR}</td>
        <td>${PRODUCTO.PRECIO_UNI}</td>
        <td>${PRODUCTO.CANTIDAD_DS}</td>
        `;

        tsbody.appendChild(filap);
        });
    })
const API_URL_V = "http://localhost:3000/api/VENTA";
    fetch(API_URL_V)
    .then(resp => resp.json())
    .then(datapr => {
        const tsbody = document.querySelector("#tablaventas tbody");

        datapr.forEach(VENTA => {
        const filap = document.createElement("tr");

        filap.innerHTML = `
        <td>${VENTA.ID_VENTA}</td>
        <td>${VENTA.FECHA_DE_VT}</td>
        <td>${VENTA.ID_ARTESANO}</td>
        `;

        tsbody.appendChild(filap);
        });
    })

    const API_URL_DV = "http://localhost:3000/api/DETALLE_VENTAS";
    fetch(API_URL_DV)
    .then(resp => resp.json())
    .then(datapr => {
        const tsbody = document.querySelector("#tabladetalleventas tbody");

        datapr.forEach(DETALLE_VENTAS => {
        const filap = document.createElement("tr");

        filap.innerHTML = `
        <td>${DETALLE_VENTAS.ID_DETALLE_VENTAS}</td>
        <td>${DETALLE_VENTAS.PRECIO_DV}</td>
        <td>${DETALLE_VENTAS.ID_PRODUCTO}</td>
        <td>${DETALLE_VENTAS.ID_VENTA}</td>
        `;

        tsbody.appendChild(filap);
        });
    })