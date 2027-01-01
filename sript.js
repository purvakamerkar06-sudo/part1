// LUXELOOP - Website Interactions
console.log("LuxeLoop JavaScript is working!");
// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}


// LUXELOOP SEARCH PRODUCTS

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");

    function searchProducts() {

        if (!searchInput) return;

        const searchTerm = searchInput.value.toLowerCase().trim();

        const products = document.querySelectorAll(".product-card");

        products.forEach((product) => {

            const productText = product.textContent.toLowerCase();

            const productImage =
                product.querySelector("img")?.alt.toLowerCase() || "";

            const searchableText = productText + " " + productImage;

            product.style.display =
                searchableText.includes(searchTerm) ? "" : "none";

        });

    }

    if (searchBtn && searchInput) {

        searchBtn.addEventListener("click", searchProducts);

        searchInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                searchProducts();
            }
        });

        // Show all products when search is cleared
        searchInput.addEventListener("input", () => {
            if (searchInput.value.trim() === "") {
                document.querySelectorAll(".product-card").forEach((product) => {
                    product.style.display = "";
                });
            }
        });

    }

});

// Wishlist buttons
document.querySelectorAll(".wishlist-btn").forEach((button) => {
    button.addEventListener("click", () => {
        button.classList.toggle("selected");

        const icon = button.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-regular");
            icon.classList.toggle("fa-solid");
        }
    });
});



// Newsletter form
const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        alert("Thank you for subscribing to LuxeLoop!");

        newsletterForm.reset();
    });
}

// CLOSE IT HERE


// HERO IMAGE SLIDER

document.addEventListener("DOMContentLoaded", function () {

    const heroSlides = document.querySelectorAll(".hero-slide");
    const heroDots = document.querySelectorAll(".dot");

    let heroSlideIndex = 0;
    let heroSlideTimer;

    if (heroSlides.length === 0) return;

    function showHeroSlide(index) {

        heroSlides[heroSlideIndex].classList.remove("active");

        if (heroDots.length > 0) {
            heroDots[heroSlideIndex].classList.remove("active");
        }

        heroSlideIndex = (index + heroSlides.length) % heroSlides.length;

        heroSlides[heroSlideIndex].classList.add("active");

        if (heroDots.length > 0) {
            heroDots[heroSlideIndex].classList.add("active");
        }
    }

    function changeSlide(direction) {
        showHeroSlide(heroSlideIndex + direction);
        resetHeroTimer();
    }

    function currentSlide(index) {
        showHeroSlide(index);
        resetHeroTimer();
    }

    function startHeroTimer() {
        heroSlideTimer = setInterval(function () {
            showHeroSlide(heroSlideIndex + 1);
        }, 4000);
    }

    function resetHeroTimer() {
        clearInterval(heroSlideTimer);
        startHeroTimer();
    }

    window.changeSlide = changeSlide;
    window.currentSlide = currentSlide;

    startHeroTimer();

});


const products = {

    // DRESSES
    dress1: {
        name: "Elegant Yellow Polka Dot Dress",
        category: "Dresses",
        price: 1499,
        image: "../images/luxeloop-dress-w700.webp",
        description: "Elegant and timeless outfit for special occasions.",
        material: "Polyester",
        fit: "Regular Fit",
        sleeve: "Short Sleeve",
        colors: ["Yellow", "White", "Black"]
    },

    dress2: {
        name: "Lace-Trimmed Bodycon Dress",
        category: "Dresses",
        price: 1690,
        image: "../images/luxury party outfits.webp",
        description: "Glamorous outfit perfect for party occasions.",
        material: "Polyester",
        fit: "Slim Fit",
        sleeve: "Sleeveless",
        colors: ["Black", "Red", "White"]
    },

    dress3: {
        name: "Asymmetric Flat Jersey One Shoulder Floor-Length A-Line Dress",
        category: "Dresses",
        price: 1590,
        image: "../images/asymmetric blue dress.webp",
        description: "Stylish one-shoulder dress with an elegant silhouette.",
        material: "Jersey",
        fit: "Regular Fit",
        sleeve: "One Shoulder",
        colors: ["Blue", "Black"]
    },

    dress4: {
        name: "Lace Mock Neck Maxi Bodycon Dress",
        category: "Dresses",
        price: 1521,
        image: "../images/bodycon dress.webp",
        description: "Elegant maxi silhouette with a sophisticated finish.",
        material: "Lace",
        fit: "Slim Fit",
        sleeve: "Long Sleeve",
        colors: ["Black", "White"]
    },

    // TOPS
    top1: {
        name: "Classic Casual Top",
        category: "Tops",
        price: 399,
        image: "../images/black-top.webp",
        description: "Simple and versatile style for everyday fashion.",
        material: "Polyester",
        fit: "Regular Fit",
        sleeve: "Short Sleeve",
        colors: ["Black", "White"]
    },

    top2: {
        name: "Slit Mesh Tube Top",
        category: "Tops",
        price: 671,
        image: "../images/tube top.webp",
        description: "Trendy statement top with a stylish mesh design.",
        material: "Mesh",
        fit: "Slim Fit",
        sleeve: "Sleeveless",
        colors: ["Black", "White"]
    },

    top3: {
        name: "Backless Flat Jersey Halter Top",
        category: "Tops",
        price: 1192,
        image: "../images/black halter neck top.webp",
        description: "Contemporary halter-neck design for a stylish look.",
        material: "Jersey",
        fit: "Slim Fit",
        sleeve: "Sleeveless",
        colors: ["Black", "Brown"]
    },

    top4: {
        name: "Button Mandarin Collar Fitted Sleeve Top",
        category: "Tops",
        price: 790,
        image: "../images/mandarin collar top.webp",
        description: "Elegant fitted top with a classic collar design.",
        material: "Cotton Blend",
        fit: "Slim Fit",
        sleeve: "Long Sleeve",
        colors: ["White", "Black"]
    },

    // ETHNIC WEAR
    ethnic1: {
        name: "Blue Lehenga",
        category: "Ethnic Wear",
        price: 2999,
        image: "../images/blue lehenga.jpg",
        description: "Beautiful traditional outfit for festive occasions.",
        material: "Silk Blend",
        fit: "Regular Fit",
        sleeve: "Sleeveless",
        colors: ["Blue", "Pink"]
    },

    ethnic2: {
        name: "Pastel Green Y2K Suit Set",
        category: "Ethnic Wear",
        price: 899,
        image: "../images/green kurta.png",
        description: "Elegant pastel ethnic wear with a modern touch.",
        material: "Cotton Blend",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Green", "White"]
    },

    ethnic3: {
        name: "Blush Pink Sequin Saree",
        category: "Ethnic Wear",
        price: 1099,
        image: "../images/blush pink sequin saree.png",
        description: "Graceful sequin saree for special celebrations.",
        material: "Georgette",
        fit: "Traditional Drape",
        sleeve: "Not Applicable",
        colors: ["Pink", "Gold"]
    },

    ethnic4: {
        name: "Heer Farshi Salwar",
        category: "Ethnic Wear",
        price: 799,
        image: "../images/kurta set1.jpg",
        description: "Traditional ethnic outfit with an elegant silhouette.",
        material: "Cotton Blend",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Pink", "Green"]
    },

    // CO-ORD SETS
    coord1: {
        name: "Elegant Grey Satin Co-ord Set",
        category: "Co-ord Sets",
        price: 1499,
        image: "../images/co ord sets.webp",
        description: "Premium satin co-ord set with an elegant finish.",
        material: "Satin",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Grey", "Black"]
    },

    coord2: {
        name: "White Bow Co-ord Set",
        category: "Co-ord Sets",
        price: 1299,
        image: "../images/bow co-ord set.webp",
        description: "Charming matching outfit with delicate bow detailing.",
        material: "Polyester",
        fit: "Regular Fit",
        sleeve: "Short Sleeve",
        colors: ["White", "Pink"]
    },

    coord3: {
        name: "Brown Satin Halter Co-ord Set",
        category: "Co-ord Sets",
        price: 1799,
        image: "../images/brown satin halter co-ord set.webp",
        description: "Stylish halter-neck design with a luxurious satin appearance.",
        material: "Satin",
        fit: "Slim Fit",
        sleeve: "Sleeveless",
        colors: ["Brown", "Black"]
    },

    coord4: {
        name: "Checked V-Neck Co-ord Set",
        category: "Co-ord Sets",
        price: 1899,
        image: "../images/v-neck co-ord set.webp",
        description: "Trendy checked matching outfit with a V-neck design.",
        material: "Polyester",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Brown", "Black"]
    },

    // BOTTOM WEAR
    bottom1: {
        name: "Raw Hem Flare Leg Jeans",
        category: "Bottom Wear",
        price: 899,
        image: "../images/botto.jpg",
        description: "Trendy flare-leg jeans with a stylish raw hem finish.",
        material: "Denim",
        fit: "Flared Fit",
        sleeve: "Not Applicable",
        colors: ["Blue", "Black"]
    },

    bottom2: {
        name: "Checked Draped Maxi Asymmetric Skirt",
        category: "Bottom Wear",
        price: 799,
        image: "../images/checked skirt.webp",
        description: "Elegant checked skirt with a flattering draped design.",
        material: "Polyester",
        fit: "Regular Fit",
        sleeve: "Not Applicable",
        colors: ["Brown", "Black"]
    },

    bottom3: {
        name: "Patchwork Straight Leg Pants",
        category: "Bottom Wear",
        price: 899,
        image: "../images/patchwork pants.webp",
        description: "Unique patchwork detailing with a relaxed straight-leg fit.",
        material: "Cotton Blend",
        fit: "Straight Fit",
        sleeve: "Not Applicable",
        colors: ["Blue", "Brown"]
    },

    bottom4: {
        name: "Slit Faux Leather Midi Pencil Skirt",
        category: "Bottom Wear",
        price: 999,
        image: "../images/leather skirt.webp",
        description: "Modern midi pencil skirt with a sleek finish and side slit.",
        material: "Faux Leather",
        fit: "Slim Fit",
        sleeve: "Not Applicable",
        colors: ["Black", "Brown"]
    },

    // JACKETS
    jacket1: {
        name: "V-Neck Straight Sleeve Faux Leather Jacket",
        category: "Jackets",
        price: 2796,
        image: "../images/v-neck jacket.webp",
        description: "Stylish faux leather jacket with a sleek V-neck design.",
        material: "Faux Leather",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Black", "Brown"]
    },

    jacket2: {
        name: "Button Mandarin Collar Straight Sleeve Faux Leather Jacket",
        category: "Jackets",
        price: 2548,
        image: "../images/black jacket.webp",
        description: "Classic black faux leather jacket with refined collar detailing.",
        material: "Faux Leather",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Black", "Brown"]
    },

    jacket3: {
        name: "Notch Collar Biker Faux Jacket",
        category: "Jackets",
        price: 2349,
        image: "../images/burgundy leather jacket.webp",
        description: "Bold biker jacket with a fashionable statement design.",
        material: "Faux Leather",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Burgundy", "Black"]
    },

    jacket4: {
        name: "Asymmetric Notch Collar Biker Pea Coat",
        category: "Jackets",
        price: 1699,
        image: "../images/brown short jacket.webp",
        description: "Elegant brown short jacket with an asymmetric biker-inspired design.",
        material: "Faux Leather",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Brown", "Black"]
    },

    // SHIRTS
    shirt1: {
        name: "Formal Lining Printed Plain Shirt",
        category: "Shirts",
        price: 599,
        image: "../images/formal shirt.jpg",
        description: "Versatile formal shirt with subtle detailing.",
        material: "Cotton Blend",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["White", "Black"]
    },

    shirt2: {
        name: "Checked Mandarin Collar Placket Shirt",
        category: "Shirts",
        price: 899,
        image: "../images/mandarin collar shirt.webp",
        description: "Contemporary checked shirt with a stylish mandarin collar.",
        material: "Cotton Blend",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Brown", "Blue"]
    },

    shirt3: {
        name: "Textured Tapered Collar Fitted Sleeve Shirt",
        category: "Shirts",
        price: 699,
        image: "../images/textured shirt.webp",
        description: "Smart textured shirt with a tailored fit.",
        material: "Polyester",
        fit: "Slim Fit",
        sleeve: "Long Sleeve",
        colors: ["White", "Black"]
    },

    shirt4: {
        name: "Flat Woven Tapered Collar Shirt",
        category: "Shirts",
        price: 599,
        image: "../images/yellow full sleeve shirt.webp",
        description: "Fresh and stylish full-sleeve shirt with a clean finish.",
        material: "Woven Fabric",
        fit: "Regular Fit",
        sleeve: "Long Sleeve",
        colors: ["Yellow", "White"]
    },

    // PARTY WEAR
    party1: {
        name: "Backless Halter Babydoll Mini Cocktail Dress",
        category: "Party Wear",
        price: 2590,
        image: "../images/party wear.webp",
        description: "Elegant statement outfit for evening occasions.",
        material: "Polyester",
        fit: "Regular Fit",
        sleeve: "Sleeveless",
        colors: ["Black", "Red"]
    },

    party2: {
        name: "Tube Dress",
        category: "Party Wear",
        price: 1181,
        image: "../images/tube dress.webp",
        description: "Glamorous outfit for your special celebrations.",
        material: "Polyester",
        fit: "Slim Fit",
        sleeve: "Sleeveless",
        colors: ["Black", "White"]
    },

    party3: {
        name: "Lace-Trimmed Bodycon Dress",
        category: "Party Wear",
        price: 1690,
        image: "../images/sequnce dress.webp",
        description: "Bold and elegant outfit for special events.",
        material: "Polyester",
        fit: "Slim Fit",
        sleeve: "Sleeveless",
        colors: ["Black", "Silver"]
    },

    party4: {
        name: "Sequinned Halter Bodycon Maxi Cocktail Dress",
        category: "Party Wear",
        price: 1436,
        image: "../images/cocktail dress.webp",
        description: "Beautiful sequinned halter dress for a sophisticated look.",
        material: "Sequin Fabric",
        fit: "Slim Fit",
        sleeve: "Sleeveless",
        colors: ["Black", "Silver"]
    }

};



// ========================================
// LUXELOOP - ADD TO BAG FUNCTIONALITY
// ========================================

document.querySelectorAll(
    "button.product-btn[data-product]"
).forEach(button => {

    button.addEventListener("click", function(event) {

        event.preventDefault();
        event.stopPropagation();

        const productName = this.dataset.product;

        // Find matching product in product database
        const productEntry = Object.entries(products).find(
            ([id, product]) => product.name === productName
        );

        if (!productEntry) {
            alert("Product details not found!");
            return;
        }

        const [productId, product] = productEntry;

        // Get existing cart
        let cart = [];

        try {
            cart = JSON.parse(
                localStorage.getItem("luxeloopCart")
            ) || [];
        } catch (error) {
            cart = [];
        }

        // Check whether product is already in cart
        const existingProduct = cart.find(
            item => item.id === productId
        );

        if (existingProduct) {

            existingProduct.quantity =
                (existingProduct.quantity || 1) + 1;

        } else {

            cart.push({
                id: productId,
                name: product.name,
                category: product.category,
                price: product.price,
                image: product.image,
                quantity: 1
            });

        }

        // Save cart
        localStorage.setItem(
            "luxeloopCart",
            JSON.stringify(cart)
        );

        // Show confirmation on button
        const originalText = this.textContent;

        this.textContent = "ADDED TO BAG ✓";
        this.style.background = "#56734d";
        this.style.color = "#ffffff";

        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = "";
            this.style.color = "";
        }, 1800);

    });

});