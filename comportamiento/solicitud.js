document.addEventListener("DOMContentLoaded", function() {
    let correoActual = localStorage.getItem("usuarioCorreo");

    if (localStorage.getItem(correoActual + "_prestamoActivo") === "true") {
        let contenedor = document.querySelector(".contenedor-simulador");
        
        if (contenedor) {
            contenedor.innerHTML = `
                <div style="text-align: center; padding: 40px 10px;">
                    <h2 style="color: #dc3545; margin-bottom: 20px;">⚠️ Solicitud Bloqueada</h2>
                    <p style="color: var(--texto-secundario); font-size: 16px; margin-bottom: 30px; line-height: 1.6;">
                        El sistema ha detectado que <strong>ya cuentas con un contrato de crédito vigente</strong>. <br><br>
                        Por estrictas políticas de gestión de riesgo financiero, debes culminar el pago de tu deuda actual antes de procesar un nuevo desembolso.
                    </p>
                    <button onclick="window.location.href='mis_prestamos.html'" class="boton-confirmar" style="width: auto; padding: 15px 40px; border: none; background: #e2b007; color: #000; font-weight: bold; border-radius: 8px; cursor: pointer;">
                        Ver Estado de mi Préstamo
                    </button>
                </div>
            `;
        }
    }
});

const formSimulador = document.getElementById("formSimulador");
const contenedorResultado = document.getElementById("resultado");
const textoResultado = document.getElementById("textoResultado");
const btnConfirmar = document.getElementById("btnConfirmar");

if (formSimulador) {
    formSimulador.addEventListener("submit", function(evento) {
        evento.preventDefault(); 

        let ingresos = parseFloat(document.getElementById("ingresos").value);
        let tipoPrestamo = document.getElementById("tipoPrestamo").value;
        let monto = parseFloat(document.getElementById("monto").value);
        let meses = parseInt(document.getElementById("meses").value);

        let tasaInteres = tipoPrestamo === "pymes" ? 0.012 : 0.018; 

        let interesTotal = monto * tasaInteres * meses;
        let montoTotal = monto + interesTotal;
        let cuotaMensual = montoTotal / meses;

        let capacidadPago = ingresos * 0.40;
        let mensajeAprobacion = "";

        if (cuotaMensual > capacidadPago) {
            mensajeAprobacion = `<strong style="color: #dc3545; font-size: 18px;">❌ Solicitud Observada</strong><br>
            La cuota mensual calculada excede tu capacidad de pago recomendada según los ingresos declarados. Te sugerimos 
            aumentar el plazo de meses o reducir el monto a solicitar.`;
            btnConfirmar.style.display = "none"; 
        } else {
            mensajeAprobacion = `<strong style="color: #198754; font-size: 18px;">✅ ¡Crédito Pre-Aprobado!</strong><br>
            Cumples con los requisitos financieros y tienes capacidad de pago suficiente para este crédito.`;
            btnConfirmar.style.display = "block"; 
        }

        textoResultado.innerHTML = `
            ${mensajeAprobacion}<br><br>
            <strong>Resumen de la Simulación:</strong><br>
            Tipo de Servicio: <strong>${tipoPrestamo === "pymes" ? "Crédito PYMES" : "Préstamo Personal"}</strong><br>
            Monto Solicitado: <strong>S/ ${monto.toFixed(2)}</strong><br>
            Plazo Seleccionado: <strong>${meses} meses</strong><br>
            Tasa de Interés Mensual: <strong>${(tasaInteres * 100).toFixed(1)}%</strong><br>
            <hr style="margin: 10px 0; border: 0; border-top: 1px solid #ccc;">
            Total a Devolver: <strong>S/ ${montoTotal.toFixed(2)}</strong><br>
            Cuota Mensual Fija: <strong style="font-size: 18px; color: #b8860b;">S/ ${cuotaMensual.toFixed(2)}</strong>
        `;

        contenedorResultado.style.display = "block";
        contenedorResultado.scrollIntoView({ behavior: 'smooth' });
    });
}

if (btnConfirmar) {
    btnConfirmar.addEventListener("click", function() {
        let cuenta = document.getElementById("cuenta").value;
        let monto = document.getElementById("monto").value;
        let meses = document.getElementById("meses").value;
        let selectTipo = document.getElementById("tipoPrestamo");
        let tipo = selectTipo.options[selectTipo.selectedIndex].text;
        
        let correoActual = localStorage.getItem("usuarioCorreo");

        localStorage.setItem(correoActual + "_prestamoActivo", "true");
        localStorage.setItem(correoActual + "_prestamoMonto", monto);
        localStorage.setItem(correoActual + "_prestamoMeses", meses);
        localStorage.setItem(correoActual + "_prestamoTipo", tipo);

        alert(`¡Contrato generado con éxito! El desembolso se realizará a la cuenta CCI: ${cuenta} en las próximas horas.`);
        window.location.href = "mis_prestamos.html"; 
    });
}