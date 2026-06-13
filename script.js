const products = [
{
id:1,
name:"Gaming Mouse",
price:25,
category:"Accessories",
image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
},

{
id:2,
name:"Mechanical Keyboard",
price:70,
category:"Accessories",
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600"
},

{
id:3,
name:"Mouse Pad",
price:15,
category:"Accessories",
image:"https://images.unsplash.com/photo-1586349906319-48d20e9d17e5?w=600"
},

{
id:4,
name:"USB Hub",
price:30,
category:"Accessories",
image:"https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600"
},

{
id:5,
name:"Gaming Headset",
price:90,
category:"Audio",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
},

{
id:6,
name:"Speaker",
price:120,
category:"Audio",
image:"https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600"
},

{
id:7,
name:"Microphone",
price:80,
category:"Audio"
},

{
id:8,
name:"Earbuds",
price:60,
category:"Audio"
},

{
id:9,
name:"Monitor",
price:250,
category:"Displays"
},

{
id:10,
name:"Webcam",
price:100,
category:"Displays"
},

{
id:11,
name:"Laptop Stand",
price:40,
category:"Displays"
},

{
id:12,
name:"Projector",
price:300,
category:"Displays"
}
];
const productsContainer = document.getElementById("products");

const searchInput = document.getElementById("searchInput");

const allBtn = document.getElementById("allBtn");
const accessoriesBtn = document.getElementById("accessoriesBtn");
const audioBtn = document.getElementById("audioBtn");
const displaysBtn = document.getElementById("displaysBtn");
const darkModeBtn =
document.getElementById("darkModeBtn");
const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "light"){

    document.body.classList.add("light-mode");

}
const sortSelect =
document.getElementById("sortSelect");

const cartCounter =
document.getElementById("cartCounter");

const cartSidebar =
document.getElementById("cartSidebar");

const cartItems =
document.getElementById("cartItems");

const totalPrice =
document.getElementById("totalPrice");

const emptyCart =
document.getElementById("emptyCart");

const toast =
document.getElementById("toast");

const clearCartBtn =
document.getElementById("clearCartBtn");

const closeCart =
document.getElementById("closeCart");
let cartCount =
Number(localStorage.getItem("cartCount")) || 0;

let total =
Number(localStorage.getItem("total")) || 0;
let cartProducts =
JSON.parse(
localStorage.getItem("cartProducts")
) || [];
cartCounter.textContent =
`🛒 Cart (${cartCount})`;

totalPrice.textContent =
`Total: $${total}`;
function displayProducts(productsArray){


productsContainer.innerHTML = "";

productsArray.forEach(product => {

   productsContainer.innerHTML += `
<div class="product-card">
        <img
        src="${product.image || 'https://via.placeholder.com/300x200'}"
        alt="${product.name}">

        <h3>${product.name}</h3>

        <p class="rating">
        ⭐⭐⭐⭐⭐
        </p>

        <p>$${product.price}</p>

        <button onclick="addToCart('${product.name}', ${product.price})">
            Add To Cart
        </button>

    </div>
    `;

});


}

displayProducts(products);

/* Search */

searchInput.addEventListener("input", () => {


const searchValue =
searchInput.value.toLowerCase();

const filteredProducts =
products.filter(product =>
    product.name
    .toLowerCase()
    .includes(searchValue)
);

displayProducts(filteredProducts);


});

/* Filters */

allBtn.addEventListener("click", () => {
displayProducts(products);
});

accessoriesBtn.addEventListener("click", () => {

const filteredProducts =
products.filter(product =>
    product.category === "Accessories"
);

displayProducts(filteredProducts);


});

audioBtn.addEventListener("click", () => {


const filteredProducts =
products.filter(product =>
    product.category === "Audio"
);

displayProducts(filteredProducts);


});

displaysBtn.addEventListener("click", () => {


const filteredProducts =
products.filter(product =>
    product.category === "Displays"
);

displayProducts(filteredProducts);


});

/* Cart */

function addToCart(productName, productPrice){

    cartCount++;

    total += productPrice;
    cartProducts.push({
    name: productName,
    price: productPrice
});

localStorage.setItem(
    "cartProducts",
    JSON.stringify(cartProducts)
);
    emptyCart.style.display = "none";

    localStorage.setItem("cartCount", cartCount);
    localStorage.setItem("total", total);

    cartCounter.textContent =
    `🛒 Cart (${cartCount})`;

    cartItems.innerHTML += `
    <div class="cart-item">

        <span>
        ${productName} - $${productPrice}
        </span>

        <button
        class="delete-btn"
        onclick="removeItem(this, ${productPrice})">
        ❌
        </button>

    </div>
    `;

    totalPrice.textContent =
    `Total: $${total}`;
   
if(cartProducts.length > 0){

    emptyCart.style.display = "none";

}
    toast.textContent =
`✅ ${productName} Added`;

toast.classList.add("show");

setTimeout(() => {

    toast.classList.remove("show");

}, 2000);

}
function removeItem(button, price){


button.parentElement.remove();

cartCount--;
if(cartCount === 0){

    emptyCart.style.display = "block";

}

total -= price;
localStorage.setItem("cartCount", cartCount);

localStorage.setItem("total", total);
cartCounter.textContent =
`🛒 Cart (${cartCount})`;

totalPrice.textContent =
`Total: $${total}`;


}

/* Sidebar */

cartCounter.addEventListener("click", () => {
cartCounter.addEventListener("click", () => {

    cartSidebar.classList.toggle("active");

});
cartSidebar.classList.toggle("active");


});
clearCartBtn.addEventListener("click", () => {

    cartItems.innerHTML = "";

    cartCount = 0;

    total = 0;

    cartProducts = [];

    localStorage.removeItem("cartProducts");

    localStorage.removeItem("cartCount");

    localStorage.removeItem("total");

    cartCounter.textContent =
    "🛒 Cart (0)";

    totalPrice.textContent =
    "Total: $0";

    emptyCart.style.display = "block";

});
sortSelect.addEventListener("change", () => {

let sortedProducts = [...products];

if(sortSelect.value === "low"){

sortedProducts.sort((a,b) =>
a.price - b.price
);

}

else if(sortSelect.value === "high"){

sortedProducts.sort((a,b) =>
b.price - a.price
);

}

else if(sortSelect.value === "name"){

sortedProducts.sort((a,b) =>
a.name.localeCompare(b.name)
);

}

else{

sortedProducts = [...products];

}

displayProducts(sortedProducts);

});
closeCart.addEventListener("click", () => {

    cartSidebar.classList.remove("active");

});
darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("light-mode")
        ? "light"
        : "dark"
    );

});