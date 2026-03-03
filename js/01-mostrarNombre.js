//como pedir un dato al usuario y mostrarlo por pantalla
const nombre = prompt("Ingresa tu nombre")
const apellido = prompt("Ingresa tu apellido")

console.log(nombre)
console.log(apellido)

//mostar un mensaje al usuario

// alert("tu nombre y apellido es: " + nombre + " " + apellido)

//document.writeln("tu nombre y apellido es: " + nombre + " " + apellido)
//document.writeln("<p>tu nombre y apellido es: " + nombre + " " + apellido + "</p>" )
document.writeln(`<p>tu nombre y apellido es:  ${nombre} , ${apellido} </p>` )