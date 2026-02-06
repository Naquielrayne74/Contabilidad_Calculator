function calcular() {
    const nombre = document.getElementById("nombre").value.trim();
    const salarioNominal = parseFloat(document.getElementById("salario").value);
    const descuentoInput = document.querySelector('input[name="descuentos"]:checked');

    if (!nombre) {
        alert("Ingrese el nombre");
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

    let afp = 0;
    let isss = 0;

    // 👉 Aplicar AFP e ISSS solo si el empleador NO los descuenta
    if (descuento === "no") {
        afp = salarioNominal * 0.0725;
        if (afp > 581.21) afp = 581.21;

        isss = salarioNominal * 0.03;
        if (isss > 30) isss = 30;
    }

    const totalDescuentos = afp + isss;
    const salarioGravado = salarioNominal - totalDescuentos;

    // 👉 ISR MENSUAL SEGÚN TABLA REAL
    let isr = 0;
    let tramo = "";

    if (salarioGravado <= 550.00) {
        tramo = "Tramo I (Exento)";
        isr = 0;
    }
    else if (salarioGravado <= 895.24) {
        tramo = "Tramo II";
        isr = 17.67 + (salarioGravado - 550.00) * 0.10;
    }
    else if (salarioGravado <= 2038.10) {
        tramo = "Tramo III";
        isr = 60.00 + (salarioGravado - 895.24) * 0.20;
    }
    else {
        tramo = "Tramo IV";
        isr = 288.57 + (salarioGravado - 2038.10) * 0.30;
    }

    const salarioNeto = salarioNominal - totalDescuentos - isr;

    const resultado = document.getElementById("resultado");
    resultado.classList.remove("oculto");

    resultado.innerHTML = `
        <p><strong>Nombre</strong><span>${nombre}</span></p>
        <p><strong>Salario nominal</strong><span>$ ${salarioNominal.toFixed(2)}</span></p>

        <p><strong>AFP</strong><span>$ ${afp.toFixed(2)}</span></p>
        <p><strong>ISSS</strong><span>$ ${isss.toFixed(2)}</span></p>

        <p><strong>Total descuentos</strong><span>$ ${totalDescuentos.toFixed(2)}</span></p>
        <p><strong>Renta imponible</strong><span>$ ${salarioGravado.toFixed(2)}</span></p>

        <p><strong>Tramo aplicado</strong><span>${tramo}</span></p>
        <p><strong>ISR</strong><span>$ ${isr.toFixed(2)}</span></p>

        <hr>

        <p class="destacado">
            <strong>Salario neto a recibir</strong>
            <span>$ ${salarioNeto.toFixed(2)}</span>
        </p>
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


const salarioInput = document.getElementById("salario");

salarioInput.addEventListener("keydown", function (e) {
    if (
        e.key === "e" ||
        e.key === "E" ||
        e.key === "+" ||
        e.key === "-"
    ) {
        e.preventDefault();
    }
});


salarioInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9.]/g, "");
});
