//  Ejercicio 1: Crea un nuevo array con los cuadrados de los números

let listaNum = [2, 4, 6, 8];

let numAlCuadrado = listaNum.map(function (numero){
    return numero ** 2;
})

console.log(numAlCuadrado);

// Ejercicio 2: Filtra los números pares de una lista

let listaNum1 = [1, 2, 3, 4, 5, 6];

let listaNumPares = listaNum1.filter(function (num) {
    return num % 2 === 0 
})

console.log("Lista de número pares: " +  listaNumPares)

// Ejercicio 3: Encuentra el primer número mayor a 10

let listaNum3 = [5, 8, 12, 20, 3];

let numMayor = listaNum3.filter(function(num3){
    let numMayor = num3 > 10
    return numMayor ;
})


console.log(numMayor[0]);


// Ejercicio 4: Calcula la suma total de los números

let listaNum4 = [1, 2, 3, 4];

let sumaNum = listaNum4.reduce(function (acumulador ,  num4) {
    return acumulador + num4
})

console.log(sumaNum);

// Ejercicio 5: Recorre una lista e imprime cada elemento

let listaFrutas = ['manzana', 'banana', 'cereza'];

listaFrutas.forEach(function (frutas) {
    console.log(frutas);
})

// Ejercicio 6: Agrega un prefijo y un sufijo a cada palabra

let listaPalabras = ['hola', 'mundo', 'javascript'];

listaPalabras.forEach(function (palabra) {
    console.log("¡" + palabra + "!");
})

// Ejercicio 7: Filtra nombres que empiecen con la letra 'A'

let listaNombres = ['Ana', 'Luis', 'Andrea', 'María'];

let nombresConA = listaNombres.filter(function(nombre){
    
    return nombre[0] === 'A' ;
})
    
console.log(nombresConA);

// Ejercicio 8: Busca un nombre específico

let listaNombres8 =  ['Carlos', 'Daniel', 'Laura', 'Ana'];

let buscadorNombre = listaNombres8.filter(function (name) {
    return name === 'Laura'
})

console.log(buscadorNombre);

// Ejercicio 9: Cuenta la cantidad total de letras en una lista de palabras


let listPalabra = ['sol', 'luna', 'estrella'];

let sumaCantidadLetras = listPalabra.reduce(function (acumulador ,  palabra) {
    return acumulador + palabra.length;
}, 0); // hay que usar el reduce iniciando con 0 para que tome el conteo a partir de sol

console.log(sumaCantidadLetras); 

// Ejercicio 10: Construye una frase a partir de una lista de palabras

let oracionEnLista =  ['Me', 'gusta', 'aprender', 'JavaScript'];

let oracion = oracionEnLista.reduce(function(acumulador,palabra){
    return acumulador + ' ' + palabra ;
})

console.log(oracion);

// Ejercicios Extra : Encuentra los nombres más cortos y transforma su formato

let listNombres = ['Lucía', 'Ana', 'María', 'Luis', 'José', 'Pablo'];
 
let buscadorNombreCon5Letras = listNombres.filter(function (name) {
    return name.length === 5;
})

console.log(buscadorNombreCon5Letras);

let nomEnMayuscula = buscadorNombreCon5Letras.map(function (name) {
        return name.toUpperCase();
    });

console.log(nomEnMayuscula)

let nombre = buscadorNombreCon5Letras;
let frase = "Los nombres seleccionados son: " + nombre.join(", ");

console.log(frase);


// Calcula el total de ventas de productos seleccionados

const products = [
 { name: 'Laptop', price: 1000 },
 { name: 'Mouse', price: 25 },
 { name: 'Teclado', price: 50 },
 { name: 'Monitor', price: 200 },
 { name: 'Audífonos', price: 75 }
];

let productoSegunValor = products.filter(function(precio) {
  return precio.price >= 50;
});

let nombresProductos = productoSegunValor.map(function(producto) {
  return producto.name;
});

let precioTotal = productoSegunValor.reduce(function(acumulador, producto) {
  return acumulador + producto.price;
}, 0);

console.log("Los productos seleccionados son: " + nombresProductos.join(", "));
console.log("El precio total de productos seleccionados: $" + precioTotal);

// Encuentra la película más corta y analiza los títulos largos

const movies = [
  { title: 'El Señor de los Anillos', duration: 200 },
  { title: 'Inception', duration: 148 },
  { title: 'Matrix', duration: 136 },
  { title: 'Toy Story', duration: 81 },
  { title: 'Coco', duration: 105 }
];


let peliculaMasCorta = movies.reduce(function (min, movie) {

    if (movie.duration < min.duration){
        return movie;
    } else{
        return min;
    }

});

let peliculasRestantes = movies.filter(function (movie) {
  return movie.title !== peliculaMasCorta.title;
});


let titulosLargos = peliculasRestantes.filter(function (movie) {
  return movie.title.length > 10;
});



let titulosLargosMinusculas = titulosLargos.map(function (movie) {
  return movie.title.toLowerCase();
});


console.log("La película más corta es: " + peliculaMasCorta.title);
console.log(titulosLargos);
console.log("Los títulos largos en minúsculas son: ", titulosLargosMinusculas);