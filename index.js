let btn = document.getElementById("btn");
let mob = "01735863818";
let realpin = "2580";

btn.addEventListener('click', function (e) {
    let num = document.getElementById("mobile").value.trim();
    let pin = document.getElementById("pin").value.trim();

    if (num === mob && pin === realpin) {
    
        window.location.href = "home.html";
    } 
    else {
        alert("Invalid Credential");
        e.preventDefault();
    }
});

