function calcularEstetica(){

let precioBase = parseInt(document.getElementById("tamano").value);
let total = precioBase;

if(document.getElementById("bano").checked){
total += 50;
}

if(document.getElementById("corte").checked){
total += 80;
}

if(document.getElementById("spa").checked){
total += 120;
}

document.getElementById("resultado").innerHTML =
"Total estética: $" + total;

}

function calcularPension(){

let dias = parseInt(document.getElementById("dias").value);
let precio = parseInt(document.getElementById("precio").value);

let total = dias * precio;

document.getElementById("resultadoPension").innerHTML =
"Total a pagar: $" + total;

}

function calcularTienda(){

let croquetas = parseInt(document.getElementById("croquetas").value);
let juguetes = parseInt(document.getElementById("juguetes").value);
let correas = parseInt(document.getElementById("correas").value);

let total =
(croquetas * 300) +
(juguetes * 80) +
(correas * 120);

document.getElementById("resultadoTienda").innerHTML =
"Total de compra: $" + total;

}

function agendarCita()
{
let dueno = document.getElementById("dueno").value;
let mascota = document.getElementById("mascotaCita").value;
let fecha = document.getElementById("fecha").value;
let hora = document.getElementById("hora").value;

if(dueno == "" || mascota == "" || fecha == "" || hora == ""){
alert("Completa todos los campos 😅");
return;
}

document.getElementById("mensajeCita").innerHTML =
"Cita agendada para " + mascota + " el día " + fecha + " a las " + hora + " 🐶";}
