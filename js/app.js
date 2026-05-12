
const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const totalContainer = document.getElementById("total");
const searchInput = document.getElementById("searchInput");

let productos = [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

async function cargarProductos(){

const response = await fetch("../data/products.json");

productos = await response.json();

renderProductos(productos);
}

function renderProductos(array){

productsContainer.innerHTML = "";

array.forEach(producto => {

const div = document.createElement("div");

div.classList.add("col-md-4");

div.innerHTML = `
<div class="card h-100">

<img src="${producto.image}" class="card-img-top">

<div class="card-body d-flex flex-column">

<h4>${producto.name}</h4>

<p>${producto.description}</p>

<h5 class="precio">$${producto.price}</h5>

<button class="btn btn-dark mt-auto" onclick="agregarAlCarrito(${producto.id})">
Agregar al carrito
</button>

</div>

</div>
`;

productsContainer.appendChild(div);

});
}

window.agregarAlCarrito = function(id){

const producto = productos.find(p => p.id === id);

carrito.push(producto);

actualizarCarrito();

Swal.fire({
title:"Producto agregado",
text:`${producto.name} agregado al carrito`,
icon:"success",
timer:1000,
showConfirmButton:false
});
}

function actualizarCarrito(){

cartContainer.innerHTML = "";

let total = 0;

carrito.forEach(producto => {

total += producto.price;

const div = document.createElement("div");

div.classList.add("cart-item");

div.innerHTML = `
<p class="mb-1 fw-bold">${producto.name}</p>
<p>$${producto.price}</p>
`;

cartContainer.appendChild(div);

});

totalContainer.textContent = total;

localStorage.setItem("carrito", JSON.stringify(carrito));
}

document.getElementById("vaciar").addEventListener("click", () => {

carrito = [];

actualizarCarrito();

Swal.fire({
title:"Carrito vaciado",
icon:"warning"
});

});

document.getElementById("comprar").addEventListener("click", () => {

if(carrito.length === 0){

Swal.fire({
title:"El carrito está vacío",
icon:"error"
});

return;
}

Swal.fire({
title:"Compra realizada",
text:"Gracias por comprar en Café Magnolia",
icon:"success"
});

carrito = [];

actualizarCarrito();

});

searchInput.addEventListener("input", e => {

const valor = e.target.value.toLowerCase();

const filtrados = productos.filter(producto =>
producto.name.toLowerCase().includes(valor)
);

renderProductos(filtrados);

});

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

button.addEventListener("click", () => {

const category = button.dataset.category;

if(category === "todos"){

renderProductos(productos);

return;
}

const filtrados = productos.filter(producto =>
producto.category === category
);

renderProductos(filtrados);

});

});

cargarProductos();
actualizarCarrito();
