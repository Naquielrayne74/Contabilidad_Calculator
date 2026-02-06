function calcular() {
    const nombre = document.getElementById("nombre").value.trim();
    const salarioNominal = parseFloat(document.getElementById("salario").value);
    const descuentoInput = document.querySelector('input[name="descuentos"]:checked');

    if (!nombre) {
        alert("Ingrese el nombre del trabajador");
        return;
    }

    if (isNaN(salarioNominal) || salarioNominal <= 0) {
        alert("Ingrese un salario válido");
        return;
    }

    if (!descuentoInput) {
        alert("Seleccione si su empleador ya descuenta AFP e ISSS");
        return;
    }

    const descuento = descuentoInput.value;

    /* ===== DESCUENTOS EMPLEADO ===== */
    let afp = 0;
    let isss = 0;

    if (descuento === "no") {
        afp = salarioNominal * 0.0725;
        if (afp > 581.21) afp = 581.21;

        isss = salarioNominal * 0.03;
        if (isss > 30) isss = 30;
    }

    const totalDescuentos = afp + isss;
    const salarioGravado = salarioNominal - totalDescuentos;

    /* ===== ISR ===== */
    let isr = 0;
    let tramo = "";

    if (salarioGravado <= 550.00) {
        tramo = "Tramo I (Exento)";
    } else if (salarioGravado <= 895.24) {
        tramo = "Tramo II";
        isr = 17.67 + (salarioGravado - 550) * 0.10;
    } else if (salarioGravado <= 2038.10) {
        tramo = "Tramo III";
        isr = 60 + (salarioGravado - 895.24) * 0.20;
    } else {
        tramo = "Tramo IV";
        isr = 288.57 + (salarioGravado - 2038.10) * 0.30;
    }

    const salarioNeto = salarioNominal - totalDescuentos - isr;

    /* ===== APORTES PATRONALES ===== */
    let afpPatronal = salarioNominal * 0.0775;
    let isssPatronal = salarioNominal * 0.075;

    if (isssPatronal > 75) isssPatronal = 75;

    const costoEmpresa = salarioNominal + afpPatronal + isssPatronal;

    /* ===== MOSTRAR RESULTADO ===== */
    const resultado = document.getElementById("resultado");
    resultado.classList.remove("oculto");

    resultado.innerHTML = `
        <p><strong>Trabajador:</strong> ${nombre}</p>

        <h4>Salario del Empleado</h4>
        <p>Salario Bruto: $${salarioNominal.toFixed(2)}</p>
        <p>AFP Empleado: $${afp.toFixed(2)}</p>
        <p>ISSS Empleado: $${isss.toFixed(2)}</p>
        <p>Total Descuentos: $${totalDescuentos.toFixed(2)}</p>
        <p>Renta Imponible: $${salarioGravado.toFixed(2)}</p>
        <p>ISR (${tramo}): $${isr.toFixed(2)}</p>

        <p class="destacado">Salario Neto: $${salarioNeto.toFixed(2)}</p>

        <hr>

        <h4>Costo para la Empresa</h4>
        <p>AFP Patronal: $${afpPatronal.toFixed(2)}</p>
        <p>ISSS Patronal: $${isssPatronal.toFixed(2)}</p>
        <p class="destacado">Costo Total Empresa: $${costoEmpresa.toFixed(2)}</p>
    `;
}

function limpiar() {
    document.getElementById("nombre").value = "";
    document.getElementById("salario").value = "";
    document.querySelectorAll('input[name="descuentos"]').forEach(r => r.checked = false);

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
    resultado.classList.add("oculto");
}




