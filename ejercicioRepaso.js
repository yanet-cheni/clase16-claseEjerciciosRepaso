
//const prompt = require('prompt-sync')(); 
// Ejercicio 1

let nacimiento = parseInt(prompt("Ingrese su año de nacimiento"));

let anioActual = new Date().getFullYear();

let edad = anioActual - nacimiento;

console.log(`Tiene ${edad} años`);

// Ejercicio 2

let edadDeUsuario = parseInt(prompt("Ingrese su edad"));

let descuentoPorEdad = () => {
    if(edadDeUsuario >= 65 ){
        console.log('15% de descuento')
    }else{
        console.log('No recibe descuento')
    }
}

descuentoPorEdad();

// Ejercicio 3

let montoEnDolares = parseFloat(prompt("Ingrese el monto en dólares"));

let tasaDeCambioPeso = parseFloat(prompt("Ingrese la tasa de cambio"));

let conversionPeso = () => {
    montoEnDolares * tasaDeCambioPeso

    console.log(`El monto corresponde a $${conversionPeso()}`)
}

//Ejercicio 4

let nombreMascota = prompt('Ingesa el nombre de tu mascota');
let estadoVacuna = prompt(`¿${nombreMascota} esta vacunado? Ingrese SI o NO`);

let estadoVacunacio = ( ) => {
    if(estadoVacuna.toUpperCase() === 'SI'){
        console.log(`${nombreMascota} se encuentra vacunado`)
    } else{
        console.log(`Anda a vacunar a ${nombreMascota}, y sea un poquito más responsable`)
    }
}

console.log(estadoVacunacio);

// ejercicio 5

let numeroAzar = Math.floor(Math.random * 10) + 1;
let numeroUsuario = parseInt(prompt('Ingrese un número'));

while (numeroUsuario !== numeroAzar) {
    numeroUsuario = parseInt (prompt('Lo siento, ¡intentenuevamente!'))
    
}
console.log('Felecitaciones, ¡Ese era!')

// Ejercicio 6 

let numeroNatural = parseInt (prompt('Ingrese un número natural hasta 2 cifras'));

if (numeroNatural < 0){
    console.log('No puede ingresar un numero negativo')
} else if (numeroNatural < 10 ){
    console.log(`Falta ${10 - numeroNatural} para ser un número de 2 cifras`)
} else if (numeroNatural < 100 ){
    console.log(`Falta ${100 - numeroNatural} para ser un número de 3 cifras`)
}else{
    console.log('No se puede ingresa un número mayor a 2 cifras')
}

// Ejercicio 7

let numeroLimite = parseInt(prompt("Ingrese el número límite N: "));

let suma = 0;

for (let i = 1; i <= numeroLimite; i++) {
    suma += i;
}

console.log(`La suma de los primeros ${numeroLimite} números naturales es: ${suma}`);

