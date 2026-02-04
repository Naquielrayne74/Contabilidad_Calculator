function calcular() {
    let nombre = document.getElementById("nombre").value;
    let salarioNominal = parseFloat(document.getElementById("salario").value);

    if (!nombre || isNaN(salarioNominal) || salarioNominal <= 0) {
        alert("Ingrese un nombre y un salario válido");
        return;
    }

    // Descuentos automáticos
    let afp = salarioNominal * 0.0725;
    let isss = salarioNominal * 0.03;
    let otros = 0; // IPSFA / Bienestar

    let totalDescuentos = afp + isss + otros;
    let salarioGravado = salarioNominal - totalDescuentos;

    let isr = 0;
    let tramo = "";

    // 🔹 MISMA LÓGICA QUE TU CÓDIGO
    if (salarioGravado <= 472.00) {
        tramo = "Tramo I (Sin retención)";
        isr = 0;
    }
    else if (salarioGravado <= 895.24) {
        tramo = "Tramo II";
        isr = (salarioGravado - 472.00) * 0.10 + 17.67;
    }
    else if (salarioGravado <= 999.99) {
        tramo = "Tramo III";
        isr = (salarioGravado - 895.24) * 0.20 + 60.00;
    }
    else {
        tramo = "ISR fijo especial";
        isr = 30.00;
    }

    let salarioNeto = salarioNominal - totalDescuentos - isr;

    // 🔹 SALIDA PRO (TABLA)
    let resultado = document.getElementById("resultado");
    resultado.classList.remove("oculto");

    resultado.innerHTML = `
        <p><strong>Nombre</strong><span>${nombre}</span></p>
        <p><strong>Salario nominal</strong><span>$ ${salarioNominal.toFixed(2)}</span></p>

        <p><strong>AFP (7.25%)</strong><span>$ ${afp.toFixed(2)}</span></p>
        <p><strong>ISSS (3%)</strong><span>$ ${isss.toFixed(2)}</span></p>
        <p><strong>Otros</strong><span>$ ${otros.toFixed(2)}</span></p>

        <p><strong>Total descuentos</strong><span>$ ${totalDescuentos.toFixed(2)}</span></p>
        <p><strong>Salario gravado</strong><span>$ ${salarioGravado.toFixed(2)}</span></p>

        <p><strong>Tramo aplicado</strong><span>${tramo}</span></p>
        <p><strong>ISR</strong><span>$ ${isr.toFixed(2)}</span></p>

        <p class="destacado">
            <strong>Salario neto a recibir</strong>
            <span>$ ${salarioNeto.toFixed(2)}</span>
        </p>
    `;
}

function limpiar() {
    document.getElementById("nombre").value = "";
    document.getElementById("salario").value = "";

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
    resultado.classList.add("oculto");
}
