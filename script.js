/* ==========================================
            LOADER
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 800);

});


/* ==========================================
            SELECT ELEMENTS
========================================== */

const navbar = document.querySelector("header");

const scrollTopBtn = document.getElementById("scrollTop");

const searchOverlay = document.getElementById("searchOverlay");

const productModal = document.getElementById("productModal");

const closeModal = document.querySelector(".close-modal");

const closeCart = document.getElementById("closeCart");

const closeWishlist = document.getElementById("closeWishlist");

const cartSidebar = document.getElementById("cartSidebar");

const wishlistSidebar = document.getElementById("wishlistSidebar");


/* ==========================================
            NAVBAR SCROLL
========================================== */

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        navbar.style.background = "#050505";

        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.45)";

    }

    else{

        navbar.style.background = "rgba(10,10,10,.45)";

        navbar.style.boxShadow = "none";

    }

});


/* ==========================================
            SCROLL TO TOP
========================================== */

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        scrollTopBtn.classList.add("active");

    }

    else{

        scrollTopBtn.classList.remove("active");

    }

});


scrollTopBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/* ==========================================
            SEARCH OVERLAY
========================================== */

const searchIcon = document.querySelector(".fa-magnifying-glass");

searchIcon.addEventListener("click",()=>{

    searchOverlay.classList.add("active");

});


searchOverlay.addEventListener("click",(e)=>{

    if(e.target===searchOverlay){

        searchOverlay.classList.remove("active");

    }

});


document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        searchOverlay.classList.remove("active");

    }

});


/* ==========================================
            PRODUCT MODAL
========================================== */

const productCards = document.querySelectorAll(".product-card");

productCards.forEach((card)=>{

    card.addEventListener("click",()=>{

        productModal.classList.add("active");

    });

});


closeModal.addEventListener("click",()=>{

    productModal.classList.remove("active");

});


productModal.addEventListener("click",(e)=>{

    if(e.target===productModal){

        productModal.classList.remove("active");

    }

});


/* ==========================================
            SIDEBARS
========================================== */

closeCart.addEventListener("click",()=>{

    cartSidebar.classList.remove("active");

});

closeWishlist.addEventListener("click",()=>{

    wishlistSidebar.classList.remove("active");

});


/* ==========================================
            SCROLL ANIMATION
========================================== */

const fadeElements = document.querySelectorAll(

".product-card,.category-card,.feature,.testimonial-card,.brand,.collection-content,.newsletter-content"

);


const reveal = ()=>{

    fadeElements.forEach((item)=>{

        const top = item.getBoundingClientRect().top;

        const screen = window.innerHeight - 100;

        if(top < screen){

            item.classList.add("fade-up");

        }

    });

};


window.addEventListener("scroll",reveal);

reveal();




console.log("LUXE Premium Store Loaded");

/* ==========================================
            PRODUCT DATABASE
========================================== */

const products = [

{
    id:1,
    name:"Premium Sneakers",
    price:149,
    image:"https://picsum.photos/500/600?random=1",
    category:"Shoes"
},

{
    id:2,
    name:"Luxury Hoodie",
    price:89,
    image:"https://picsum.photos/500/600?random=2",
    category:"Men"
},

{
    id:3,
    name:"Classic Jacket",
    price:199,
    image:"https://picsum.photos/500/600?random=3",
    category:"Men"
},

{
    id:4,
    name:"Oversized T-Shirt",
    price:59,
    image:"https://picsum.photos/500/600?random=4",
    category:"Women"
},

{
    id:5,
    name:"Premium Watch",
    price:299,
    image:"https://picsum.photos/500/600?random=5",
    category:"Accessories"
},

{
    id:6,
    name:"Leather Bag",
    price:179,
    image:"https://picsum.photos/500/600?random=6",
    category:"Accessories"
}

];


/* ==========================================
        GENERATE PRODUCTS
========================================== */

const productGrid = document.querySelector(".product-grid");

function displayProducts(){

productGrid.innerHTML="";

products.forEach(product=>{

productGrid.innerHTML += `

<div class="product-card">

<div class="product-image">

<img src="${product.image}" alt="${product.name}">

<button class="wishlist-btn">

<i class="fa-regular fa-heart"></i>

</button>

</div>

<div class="product-info">

<h3>${product.name}</h3>

<p class="price">$${product.price}</p>

<button class="cart-btn">

Add To Cart

</button>

</div>

</div>

`;

});

}

displayProducts();


/* ==========================================
            SEARCH
========================================== */

const searchInput = document.querySelector(".search-box-large input");

searchInput.addEventListener("keyup",()=>{

const value = searchInput.value.toLowerCase();

const cards = document.querySelectorAll(".product-card");

cards.forEach(card=>{

const title = card.querySelector("h3").textContent.toLowerCase();

if(title.includes(value)){

card.style.display="block";

}
else{

card.style.display="none";

}

});

});


/* ==========================================
        CATEGORY FILTER
========================================== */

const categoryCards=document.querySelectorAll(".category-card");

categoryCards.forEach(card=>{

card.addEventListener("click",()=>{

const category=card.innerText.trim();

const cards=document.querySelectorAll(".product-card");

cards.forEach((product,index)=>{

if(products[index].category===category){

product.style.display="block";

}
else{

product.style.display="none";

}

});

});

});
/* ==========================================
            SHOPPING CART
========================================== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-total h3");

/* ==========================================
            SAVE CART
========================================== */

function saveCart(){

    localStorage.setItem("cart", JSON.stringify(cart));

}

/* ==========================================
            UPDATE TOTAL
========================================== */

function updateTotal(){

    let total = 0;

    cart.forEach(item=>{

        total += item.price * item.quantity;

    });

    cartTotal.textContent = `$${total.toFixed(2)}`;

}

/* ==========================================
            RENDER CART
========================================== */

function renderCart(){

    cartItems.innerHTML = "";

    if(cart.length===0){

        cartItems.innerHTML = `

            <p style="text-align:center;margin-top:60px;color:#aaa;">

                Your cart is empty.

            </p>

        `;

        updateTotal();

        return;

    }

    cart.forEach((item,index)=>{

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" width="70">

            <div class="cart-info">

                <h4>${item.name}</h4>

                <p>$${item.price}</p>

                <div class="qty-box">

                    <button class="minus" data-index="${index}">-</button>

                    <span>${item.quantity}</span>

                    <button class="plus" data-index="${index}">+</button>

                </div>

            </div>

            <button class="remove-item" data-index="${index}">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

    });

    updateTotal();

    saveCart();

}

renderCart();

/* ==========================================
            ADD TO CART
========================================== */

document.addEventListener("click",(e)=>{

    if(e.target.classList.contains("cart-btn")){

        const card = e.target.closest(".product-card");

        const name = card.querySelector("h3").innerText;

        const price = Number(

            card.querySelector(".price")

            .innerText.replace("$","")

        );

        const image = card.querySelector("img").src;

        const existing = cart.find(item=>item.name===name);

        if(existing){

            existing.quantity++;

        }

        else{

            cart.push({

                name,

                price,

                image,

                quantity:1

            });

        }

        renderCart();

        cartSidebar.classList.add("active");

    }

});

/* ==========================================
            REMOVE ITEM
========================================== */

cartItems.addEventListener("click",(e)=>{

    if(e.target.closest(".remove-item")){

        const index = e.target.closest(".remove-item").dataset.index;

        cart.splice(index,1);

        renderCart();

    }

});

/* ==========================================
            PLUS
========================================== */

cartItems.addEventListener("click",(e)=>{

    if(e.target.classList.contains("plus")){

        const index=e.target.dataset.index;

        cart[index].quantity++;

        renderCart();

    }

});

/* ==========================================
            MINUS
========================================== */

cartItems.addEventListener("click",(e)=>{

    if(e.target.classList.contains("minus")){

        const index=e.target.dataset.index;

        cart[index].quantity--;

        if(cart[index].quantity<=0){

            cart.splice(index,1);

        }

        renderCart();

    }

});

/* ==========================================
            OPEN CART
========================================== */

const cartIcon=document.querySelector(".fa-bag-shopping");

cartIcon.addEventListener("click",()=>{

    cartSidebar.classList.add("active");

});

/* ==========================================
            WISHLIST
========================================== */

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistItems = document.querySelector(".wishlist-items");

/* ==========================================
            SAVE WISHLIST
========================================== */

function saveWishlist(){

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

}

/* ==========================================
            RENDER WISHLIST
========================================== */

function renderWishlist(){

    wishlistItems.innerHTML = "";

    if(wishlist.length === 0){

        wishlistItems.innerHTML = `

            <p style="text-align:center;margin-top:60px;color:#aaa;">

                Wishlist is empty.

            </p>

        `;

        return;

    }

    wishlist.forEach((item,index)=>{

        wishlistItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" width="70">

            <div class="cart-info">

                <h4>${item.name}</h4>

                <p>$${item.price}</p>

            </div>

            <button class="remove-wishlist"

            data-index="${index}">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

    });

    saveWishlist();

}

renderWishlist();

/* ==========================================
        ADD TO WISHLIST
========================================== */

document.addEventListener("click",(e)=>{

    const btn = e.target.closest(".wishlist-btn");

    if(!btn) return;

    const card = btn.closest(".product-card");

    if(!card) return;

    const name = card.querySelector("h3").innerText;

    const price = Number(

        card.querySelector(".price")

        .innerText.replace("$","")

    );

    const image = card.querySelector("img").src;

    const exists = wishlist.find(

        item => item.name === name

    );

    if(exists){

        alert("Already in wishlist");

        return;

    }

    wishlist.push({

        name,

        price,

        image

    });

    renderWishlist();

    wishlistSidebar.classList.add("active");

});

/* ==========================================
        REMOVE WISHLIST ITEM
========================================== */

wishlistItems.addEventListener("click",(e)=>{

    const btn = e.target.closest(".remove-wishlist");

    if(!btn) return;

    const index = btn.dataset.index;

    wishlist.splice(index,1);

    renderWishlist();

});

/* ==========================================
        OPEN WISHLIST
========================================== */

const heartIcon = document.querySelector(".fa-heart");

heartIcon.addEventListener("click",()=>{

    wishlistSidebar.classList.add("active");

});

/* ==========================================
        PRODUCT QUICK VIEW
========================================== */

const modalImage = document.querySelector(".modal-image img");

const modalTitle = document.querySelector(".modal-content h2");

const modalPrice = document.querySelector(".modal-content h3");

const modalDescription = document.querySelector(".modal-content p");

document.addEventListener("click",(e)=>{

    const card = e.target.closest(".product-card");

    if(!card) return;

    modalImage.src = card.querySelector("img").src;

    modalTitle.innerText = card.querySelector("h3").innerText;

    modalPrice.innerText = card.querySelector(".price").innerText;

    modalDescription.innerText =
    "Premium handcrafted product made with high quality materials. Designed for comfort, durability and timeless fashion.";

    productModal.classList.add("active");

});

/* ==========================================
        CLOSE MODAL
========================================== */

closeModal.addEventListener("click",()=>{

    productModal.classList.remove("active");

});

productModal.addEventListener("click",(e)=>{

    if(e.target === productModal){

        productModal.classList.remove("active");

    }

});

/* ==========================================
        ESC KEY
========================================== */

document.addEventListener("keydown",(e)=>{

    if(e.key === "Escape"){

        productModal.classList.remove("active");

        cartSidebar.classList.remove("active");

        wishlistSidebar.classList.remove("active");

        searchOverlay.classList.remove("active");

    }

});

/* ==========================================
            TOAST NOTIFICATION
========================================== */

function showToast(message){

    const container = document.querySelector(".toast-container");

    if(!container) return;

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerText = message;

    container.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.classList.remove("show");

    },3000);

    setTimeout(()=>{

        toast.remove();

    },3500);

}


/* ==========================================
            CHECKOUT
========================================== */

const checkoutBtn = document.querySelector(".checkout-btn");

if(checkoutBtn){

checkoutBtn.addEventListener("click",()=>{

    if(cart.length===0){

        showToast("Your cart is empty.");

        return;

    }

    showToast("Order placed successfully!");

    cart=[];

    renderCart();

});

}


/* ==========================================
            SEARCH PRODUCTS
========================================== */

const largeSearch=document.querySelector(".search-box-large input");

if(largeSearch){

largeSearch.addEventListener("input",()=>{

const value=largeSearch.value.toLowerCase();

document.querySelectorAll(".product-card").forEach(card=>{

const title=card.querySelector("h3").innerText.toLowerCase();

if(title.includes(value)){

card.style.display="block";

}
else{

card.style.display="none";

}

});

});

}


/* ==========================================
            LOADER
========================================== */

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

if(loader){

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},800);

}

});


/* ==========================================
            SCROLL BUTTON
========================================== */

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

scrollTopBtn.classList.add("active");

}
else{

scrollTopBtn.classList.remove("active");

}

});


/* ==========================================
            SCROLL TO TOP
========================================== */

scrollTopBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/* ==========================================
            NAVBAR EFFECT
========================================== */

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

navbar.style.background="#050505";

}
else{

navbar.style.background="rgba(10,10,10,.45)";

}

});


/* ==========================================
            SIMPLE PAGE ANIMATION
========================================== */

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade-up");

}

});

},{
threshold:.2
});

document.querySelectorAll("section").forEach(section=>{

observer.observe(section);

});


/* ==========================================
            OPEN SEARCH
========================================== */

const searchIcons=document.querySelectorAll(".fa-magnifying-glass");

searchIcons.forEach(icon=>{

icon.addEventListener("click",()=>{

searchOverlay.classList.add("active");

});

});


/* ==========================================
            CLOSE SEARCH
========================================== */

searchOverlay.addEventListener("click",(e)=>{

if(e.target===searchOverlay){

searchOverlay.classList.remove("active");

}

});


/* ==========================================
            ESCAPE KEY
========================================== */

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

productModal.classList.remove("active");

cartSidebar.classList.remove("active");

wishlistSidebar.classList.remove("active");

searchOverlay.classList.remove("active");

}

});


/* ==========================================
            WISHLIST TOAST
========================================== */

document.addEventListener("click",(e)=>{

const btn=e.target.closest(".wishlist-btn");

if(btn){

showToast("Added to Wishlist");

}

});


/* ==========================================
            CART TOAST
========================================== */

document.addEventListener("click",(e)=>{

const btn=e.target.closest(".cart-btn");

if(btn){

showToast("Added to Cart");

}

});


/* ==========================================
            INITIALIZE
========================================== */

renderCart();

renderWishlist();

console.log("LUXE Premium Store Ready");