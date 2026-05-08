const products = [
{
name:"BASIC STREETWEAR REVOLUTION",
price:21990,
images:[
"activos/basic-front.jpg",
"activos/basic-back.jpg",
"activos/guia-tallas.jpg"
]
},
{
name:"LOST TEDDY STREETWEAR REVOLUTION",
price:21990,
images:[
"activos/teddy-front.jpg",
"activos/teddy-back.jpg",
"activos/guia-tallas.jpg"
]
},
{
name:"LOST DICE STREETWEAR REVOLUTION",
price:25990,
images:[
"activos/dice-front.jpg",
"activos/dice-back.jpg",
"activos/guia-tallas.jpg"
]
},
{
name:"REBIRTH STREETWEAR REVOLUTION",
price:25990,
images:[
"activos/rebirth-front.jpg",
"activos/rebirth-back.jpg",
"activos/guia-tallas.jpg"
]
}
];

const productsContainer = document.getElementById("productos");

products.forEach((p,index)=>{
productsContainer.innerHTML += `
<div class="card">
<img src="${p.images[0]}">
<div class="card-content">
<h2>${p.name}</h2>
<div class="price">$${p.price.toLocaleString("es-CL")}</div>
<button onclick="openProduct(${index})">VER</button>
</div>
</div>
`;
});

let currentProduct = null;
let currentSlide = 0;
let selectedSize = "M";

function openProduct(index){
currentProduct = products[index];
currentSlide = 0;

document.getElementById("product-modal").style.display="flex";

document.getElementById("product-title").innerText=currentProduct.name;
document.getElementById("product-price").innerText="$"+currentProduct.price.toLocaleString("es-CL");

updateSlide();
}

function closeModal(){
document.getElementById("product-modal").style.display="none";
}

function updateSlide(){
document.getElementById("slider-image").src=currentProduct.images[currentSlide];
}

function nextSlide(){
currentSlide++;
if(currentSlide >= currentProduct.images.length){
currentSlide = 0;
}
updateSlide();
}

function prevSlide(){
currentSlide--;
if(currentSlide < 0){
currentSlide = currentProduct.images.length - 1;
}
updateSlide();
}

function selectSize(btn){
document.querySelectorAll(".sizes button").forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
selectedSize = btn.innerText;
}

let cart = [];

function addToCart(){
cart.push({
name:currentProduct.name,
price:currentProduct.price,
size:selectedSize
});

renderCart();
}

function renderCart(){
const cartItems = document.getElementById("cart-items");
cartItems.innerHTML="";

let total = 0;

cart.forEach(item=>{
total += item.price;

cartItems.innerHTML += `
<div class="cart-item">
<strong>${item.name}</strong><br>
Talla: ${item.size}<br>
$${item.price.toLocaleString("es-CL")}
</div>
`;
});

document.getElementById("total").innerText="$"+total.toLocaleString("es-CL");
document.getElementById("cart-count").innerText=cart.length;
}

function toggleCart(){
document.getElementById("cart").classList.toggle("open");
}

function buyNow(){
const msg = `Hola REVN quiero comprar %0A${currentProduct.name}%0ATalla: ${selectedSize}%0A$${currentProduct.price.toLocaleString("es-CL")}`;
window.open(`https://wa.me/56942361269?text=${msg}`);
}

function checkoutCart(){
if(cart.length===0)return;

let msg = "Hola REVN quiero comprar:%0A%0A";
let total = 0;

cart.forEach(item=>{
msg += `- ${item.name} | Talla ${item.size} | $${item.price.toLocaleString("es-CL")}%0A`;
total += item.price;
});

msg += `%0ATOTAL: $${total.toLocaleString("es-CL")}`;

window.open(`https://wa.me/56942361269?text=${msg}`);
}
