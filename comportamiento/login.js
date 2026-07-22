let btnIngresar = document.getElementById("btnIngresar");

if (btnIngresar) {
    btnIngresar.addEventListener("click", validarLogin);
}

function validarLogin() {
    let usuarioIngresado = document.getElementById("usuario").value;
    let claveIngresada = document.getElementById("clave").value;

    if (usuarioIngresado === "" || claveIngresada === "") {
        alert("Ingrese su usuario y contraseña");
        return;
    }

    let claveGuardada = localStorage.getItem(usuarioIngresado + "_clave");
    let nombreGuardado = localStorage.getItem(usuarioIngresado + "_nombre");

    if (claveGuardada === null) {
        alert("El usuario no existe. Verifique el correo ingresado.");
    } else if (claveIngresada === claveGuardada) {
        
    
        localStorage.setItem("usuarioCorreo", usuarioIngresado);
        localStorage.setItem("usuarioNombre", nombreGuardado); 
        
        alert("Bienvenido al sistema, " + nombreGuardado);
        window.location.href = "panel.html"; 
    } else {
        alert("Contraseña incorrecta. Verifique sus credenciales.");
    }
}