const formRegistro = document.getElementById("formRegistro");

if (formRegistro) {
    formRegistro.addEventListener("submit", function(evento) {
        evento.preventDefault(); 

        let nombre = document.getElementById("regNombre").value;
        let correo = document.getElementById("regCorreo").value;
        let clave = document.getElementById("regClave").value;

        if (localStorage.getItem(correo + "_clave") !== null) {
            alert("Este correo ya está registrado en el sistema.");
            return;
        }

        localStorage.setItem(correo + "_nombre", nombre);
        localStorage.setItem(correo + "_clave", clave);

        alert("Registro exitoso. Ya puedes iniciar sesión.");
        window.location.href = "login.html";
    });
}