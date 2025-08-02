// 1. Variables basicas
let nombre = "Manuel";
let edad = 25;
let tieneMascotas = true;

console.log(nombre);
console.log(edad);
console.log(tieneMascotas);

// 2. Operaciones aritmeticas
let num1 = 10;
let num2 = 5;

console.log("Suma:", num1 + num2);
console.log("Resta:", num1 - num2);
console.log("Multiplicacion:", num1 * num2);
console.log("Division:", num1 / num2);

// 3. Funcion de saludo
function saludar(nombre) {
  return `Hola, ${nombre}!`;
}
console.log(saludar("Dani"));

// 4. Array de frutas con bucle for
let frutas = ["Manzana", "Banana", "Naranja", "Pera", "Melon"];
for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}

// 5. Map para multiplicar numeros por 2
let numeros = [1, 2, 3];
let multiplicados = numeros.map(num => num * 2);
console.log(multiplicados);

// 6. Array de objetos con forEach
let personas = [
  { nombre: "Ana", edad: 22 },
  { nombre: "Luis", edad: 25 },
  { nombre: "Pedro", edad: 26 }
];

personas.forEach(persona => {
  console.log(persona.nombre);
});

// 7. Filter para números mayores a 5
let listaNumeros = [2, 6, 3, 9, 1, 7];
let mayoresA5 = listaNumeros.filter(num => num > 5);
console.log(mayoresA5);

// 8. Reduce para obtener la suma total
let sumaTotal = listaNumeros.reduce((acum, num) => acum + num, 0);
console.log("Suma total:", sumaTotal);

// 9. Funcion asincronica con espera de 2 segundos
function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function funcionAsincronica() {
  await esperar(2000);
  return "Mensaje despues de 2 segundos";
}

async function ejecutar() {
  const mensaje = await funcionAsincronica();
  console.log(mensaje);
}

ejecutar();

//desafio
// Lista de pedidos
const pedidos = [
  { id: 1, producto: "Libro", entregado: true },
  { id: 2, producto: "Laptop", entregado: false },
  { id: 3, producto: "Auriculares", entregado: true },
];

// Funcion para simular revision de pedido
function revisarPedido(pedido) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (pedido.entregado) {
        resolve(`Pedido ${pedido.id} (${pedido.producto}) ya fue entregado.`);
      } else {
        reject(`Pedido ${pedido.id} (${pedido.producto}) esta pendiente.`);
      }
    }, 1000); // espera 1 segundo
  });
}

// Funcion async para procesar todos los pedidos
async function procesarPedidos() {
  for (const pedido of pedidos) {
    try {
      const resultado = await revisarPedido(pedido);
      console.log("✅", resultado);
    } catch (error) {
      console.log("❌", error);
    }
  }
}

procesarPedidos();