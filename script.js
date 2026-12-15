//  TIME-BASED GREETING

const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning! Welcome to Velvet Prints!";
} else if (hour < 17) {
    greeting.textContent = "Good Afternoon! Welcome to Velvet Prints!";
} else {
    greeting.textContent = "Good Evening! Welcome to Velvet Prints!";
}


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 3. PRODUCT ARRAY

const products = [
    {
        name: "Custom Mugs",
        description: "Personalized mugs with your favourite photos and names.",
        price: 199,
        image: "family-mug.jpeg.jpeg"
    },
    {
        name: "Custom T-Shirts",
        description: "Creative designs and customized T-shirts.",
        price: 399,
        image: "t-shirts.jpeg.jpeg"
    },
    {
        name: "Photo Gifts",
        description: "Special photo frames and personalized gifts.",
        price: 299,
        image: "gifts.jpeg.jpeg"
    },
    {
        name: "Printed T-Shirts",
        description: "Stylish printed T-shirts for everyone.",
        price: 499,
        image: "print-t-shirt (1).jpeg"
    },
    {
        name: "Photo Cushions",
        description: "Beautiful customized photo cushions.",
        price: 399,
        image: "pillow.jpeg.jpeg"
    },
    {
        name: "Invitation Cards",
        description: "Customized invitation cards for special events.",
        price: 149,
        image: "cards.jpeg.jpeg"
    },
    {
        name: "Customized Books",
        description: "Personalized books for your memories.",
        price: 199,
        image: "books.jpeg.jpeg"
    },
    {
        name: "Printed Bags",
        description: "Creative designs on stylish bags.",
        price: 299,
        image: "bags.jpeg.jpeg"
    }
];


//  GENERATE PRODUCT CARDS USING LOOP

const productContainer =
    document.getElementById("product-container");

products.forEach(function(product, index) {

    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
        <div class="product-icon">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <h2>${product.name}</h2>

        <p>${product.description}</p>

        <h3>Starting at ₹${product.price}</h3>

        <button class="add-cart" data-index="${index}">
            Add to Cart
        </button>
    `;

    productContainer.appendChild(card);

});


// ADD TO CART FUNCTIONALITY

let cartCount = 0;

const cartCounter =
    document.getElementById("cart-count");

const cartMessage =
    document.getElementById("cart-message");

productContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-cart")) {

        const index = event.target.dataset.index;

        const selectedProduct = products[index];

        cartCount++;

        cartCounter.textContent = cartCount;

        cartMessage.textContent =
            selectedProduct.name + " added to your cart!";

    }

});


//  DARK AND LIGHT THEME

const themeButton =
    document.getElementById("theme-toggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeButton.textContent = "Dark Mode";
    } else {
        themeButton.textContent = "Light Mode";
    }

});


// 7. CONTACT FORM VALIDATION

const contactForm =
    document.getElementById("contact-form");

const formMessage =
    document.getElementById("form-message");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {

        formMessage.textContent =
            "Name must contain at least 3 characters.";

    } else if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

    } else if (message.length < 10) {

        formMessage.textContent =
            "Message must contain at least 10 characters.";

    } else {

        formMessage.textContent =
            "Thank you! Your enquiry is valid.";

        contactForm.reset();

    }

});


//  BACK TO TOP BUTTON

const backToTop =
    document.getElementById("back-to-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


//  EXTERNAL LINK CONFIRMATION

const externalLinks =
    document.querySelectorAll(".external-link");

externalLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const confirmOpen =
            confirm("Do you want to open this external website?");

        if (!confirmOpen) {
            event.preventDefault();
        }

    });

});


// 10. WELCOME ALERT

alert("Welcome to Velvet Prints! Make It Personal.");

// music 

const music=document.getElementById("brandMusic");
const musicbtn=document.getElementById("musicbtn");
musicbtn.addEventListener("click",function(){
    if(music.paused){
        music.play();
        musicbtn.textContent="Music Off";
    }
    else{
        music.pause();
        musicbtn.textContent="Music on"

    }
});

const giftAnimation = document.getElementById("gift-animation");

if (giftAnimation && window.lottie) {
    lottie.loadAnimation({
        container: giftAnimation,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: "./Videos/gift_box_animation.json"
    });
}

document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("quoteBtn");
    const message = document.getElementById("quoteMessage");

    if (button && message) {

        button.addEventListener("click", function () {

            let answer = confirm(
                "Do you want to proceed with your quote request?"
            );

            if (answer === true) {
                message.innerHTML =
                    "Thank you! Your quote request is confirmed.";
            } else {
                message.innerHTML =
                    "Your quote request was cancelled.";
            }

        });

    }

});