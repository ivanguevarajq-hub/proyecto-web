let btnLogin =
document.getElementById("btnLogin");
 
let btnInfo =
document.getElementById("btnInfo");
 
btnLogin.addEventListener("click", function(){
 
    window.location.href =
    "login.html";
 
});
 
btnInfo.addEventListener("click", function(){
 
    window.location.href =
    "informacion.html";
 
});
 
btnLogin.addEventListener("mouseover", function(){
 
    btnLogin.value =
    "¡Ingresa Ahora!";
 
});
 
btnLogin.addEventListener("mouseout", function(){
 
    btnLogin.value =
    "Iniciar sesión";
 
});
 
btnInfo.addEventListener("mouseover", function(){
 
    btnInfo.value =
    "Conócenos";
 
});
 
btnInfo.addEventListener("mouseout", function(){
 
    btnInfo.value =
    "Mas Información";
 
});
 
// ===== Menú móvil =====
let menuBtn =
document.getElementById("menuBtn");
 
let mobileMenu =
document.getElementById("mobileMenu");
 
menuBtn.addEventListener("click", function(){
 
    let isOpen =
    !mobileMenu.classList.contains("hidden");
 
    mobileMenu.classList.toggle("hidden");
    mobileMenu.classList.toggle("flex");
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
 
});
 
// ===== Toggle de tema claro/oscuro =====
let html =
document.documentElement;
 
let sunPath =
"M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z";
 
let moonPath =
"M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z";
 
let iconPath =
document.getElementById("iconPath");
 
let iconPathMobile =
document.getElementById("iconPathMobile");
 
function updateIcons(){
 
    let currentPath =
    html.classList.contains("dark") ? sunPath : moonPath;
 
    iconPath.setAttribute("d", currentPath);
    iconPathMobile.setAttribute("d", currentPath);
 
}
 
function toggleTheme(){
 
    html.classList.toggle("dark");
    updateIcons();
 
}
 
document.getElementById("themeToggle").addEventListener("click", toggleTheme);
document.getElementById("themeToggleMobile").addEventListener("click", toggleTheme);
 
updateIcons();