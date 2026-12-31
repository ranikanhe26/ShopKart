
/* =====================================================
                         CART
===================================================== */

let cart = JSON.parse(
    localStorage.getItem("shopkartCart")
) || [];


/* =====================================================
                       DISPLAY PRODUCTS
===================================================== */

function displayProducts(list = products) {

    const grid =
        document.getElementById("productGrid");

    const noResults =
        document.getElementById("noResults");

    grid.innerHTML = "";


    if (list.length === 0) {

        noResults.style.display = "block";

        return;

    }


    noResults.style.display = "none";


    list.forEach(product => {

        const discount =
            Math.round(
                ((product.oldPrice - product.price)
                    / product.oldPrice) * 100
            );


        const card =
            document.createElement("div");

        card.className = "product-card";


        card.innerHTML = `

            <img
                class="product-image"
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="product-category">
                ${product.category}
            </div>

            <div class="product-name">
                ${product.name}
            </div>

            <div class="rating">

                ${getStars(product.rating)}

                <span class="rating-number">
                    ${product.rating}
                    (${product.reviews})
                </span>

            </div>

            <div class="price">

                ₹${product.price.toLocaleString("en-IN")}

                <span class="old-price">
                    ₹${product.oldPrice.toLocaleString("en-IN")}
                </span>

            </div>

            <div class="discount discount-badge">
    ${discount}% OFF
</div>
            <div class="product-buttons">

                <button
                    class="add-btn"
                    onclick="addToCart(${product.id})"
                >

                    <i class="fa-solid fa-cart-plus"></i>
                    Add to Cart

                </button>


                <button
                    class="details-btn"
                    onclick="showProductDetails(${product.id})"
                >

                    Details

                </button>

            </div>

        `;


        grid.appendChild(card);

    });

}


function showAllProducts() {

    displayProducts(products);

    document.getElementById("productTitle").textContent = "All Products";

    document.getElementById("viewAllBtn").style.display = "none";

    document.getElementById("closeProductsBtn").style.display = "inline-block";
}


function closeProducts() {

    document.getElementById("productGrid").innerHTML = "";

    document.getElementById("productTitle").textContent = "Popular Products";

    document.getElementById("viewAllBtn").style.display = "inline-block";

    document.getElementById("closeProductsBtn").style.display = "none";
}


/* =====================================================
                         STARS
===================================================== */

function getStars(rating) {

    let html = "";

    const rounded =
        Math.round(rating);

    for (let i = 1; i <= 5; i++) {

        if (i <= rounded) {

            html +=
                '<i class="fa-solid fa-star"></i>';

        } else {

            html +=
                '<i class="fa-regular fa-star"></i>';

        }

    }

    return html;

}



function searchProducts() {

    const search =
        document.getElementById("searchInput")
            .value
            .toLowerCase()
            .trim();

    const category =
        document.getElementById("categorySelect")
            .value;

    let result =
        products.filter(product => {

            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(search)
                ||
                product.category
                    .toLowerCase()
                    .includes(search)
                ||
                product.description
                    .toLowerCase()
                    .includes(search);

            const matchesCategory =
                category === "All"
                ||
                product.category === category;

            return matchesSearch && matchesCategory;

        });


    const searchSection =
        document.getElementById("searchResultsSection");

    const searchGrid =
        document.getElementById("searchResultsGrid");

    const searchTitle =
        document.getElementById("searchResultsTitle");


    /* SEARCH RESULTS CLEAR */

    searchGrid.innerHTML = "";


    /* NOTHING SEARCHED */

    if (!search && category === "All") {

        searchSection.style.display = "none";

        return;
    }


    /* NO RESULTS */

    if (result.length === 0) {

        searchSection.style.display = "block";

        searchTitle.textContent = "No Products Found";

        searchGrid.innerHTML = `
        <div class="no-search-results">
            <div class="no-search-icon">
                <i class="fa-solid fa-magnifying-glass"></i>
            </div>

            <h3>No products found</h3>

            <p>
                We couldn't find any products matching
                "<strong>${search || category}</strong>"
            </p>

            <button class="clear-search-btn" onclick="clearSearch()">
                <i class="fa-solid fa-xmark"></i>
                Clear Search
            </button>
        </div>
    `;

        searchSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        return;
    }


    /* SHOW SEARCH RESULTS */

    searchSection.style.display = "block";

    searchTitle.textContent =
        search
            ? `Search Results for "${search}"`
            : `${category} Products`;


    result.forEach(product => {

        const discount =
            Math.round(
                ((product.oldPrice - product.price)
                    / product.oldPrice) * 100
            );


        const card =
            document.createElement("div");

        card.className = "product-card";


        card.innerHTML = `

            <img
                class="product-image"
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="product-category">
                ${product.category}
            </div>

            <div class="product-name">
                ${product.name}
            </div>

            <div class="rating">

                ${getStars(product.rating)}

                <span class="rating-number">
                    ${product.rating}
                    (${product.reviews})
                </span>

            </div>

            <div class="price">

                ₹${product.price.toLocaleString("en-IN")}

                <span class="old-price">
                    ₹${product.oldPrice.toLocaleString("en-IN")}
                </span>

            </div>

            <div class="discount">
                ${discount}% off
            </div>

            <div class="product-buttons">

                <button
                    class="add-btn"
                    onclick="addToCart(${product.id})"
                >
                    <i class="fa-solid fa-cart-plus"></i>
                    Add to Cart
                </button>

                <button
                    class="details-btn"
                    onclick="showProductDetails(${product.id})"
                >
                    Details
                </button>

            </div>

        `;


        searchGrid.appendChild(card);

    });


    /* SCROLL TO SEARCH RESULTS */

    searchSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}





/* SEARCH BUTTON */


document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("searchBtn").addEventListener("click", searchProducts);

    document.getElementById("searchInput").addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            searchProducts();
        }

    });

});

   


/* =====================================================
                    CATEGORY FILTER
===================================================== */
function showCategory(category) {

    let result = [];

    if (category === "All") {
        result = products;
    }

    else if (category === "Fashion") {
        result = products.filter(product =>
            ["Clothes", "Sarees", "Western Dresses", "Jeans", "Watches", "Sandals"]
                .includes(product.category)
        );
    }

    else {
        result = products.filter(product =>
            product.category === category
        );
    }

    // Product title change
    document.getElementById("productTitle").textContent =
        category === "All" ? "All Products" : category;

    // Products display
    displayProducts(result);

    // Buttons
    document.getElementById("viewAllBtn").style.display = "none";
    document.getElementById("closeProductsBtn").style.display = "inline-block";

    // Scroll to products
    document.getElementById("products").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}




/* =====================================================
                        ADD CART
===================================================== */

function addToCart(id) {

    const product =
        products.find(
            item => item.id === id
        );


    const existing =
        cart.find(
            item => item.id === id
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveCart();

    updateCart();

    showToast(
        `${product.name} added to cart`
    );

}


/* =====================================================
                       SAVE CART
===================================================== */

function saveCart() {

    localStorage.setItem(
        "shopkartCart",
        JSON.stringify(cart)
    );

}


/* =====================================================
                      UPDATE CART
===================================================== */




function updateCart() {

    const cartCount =
        document.getElementById("cartCount");

    const cartItems =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");


    let totalItems = 0;
    let totalPrice = 0;


    cart.forEach(item => {

        totalItems += item.quantity;

        totalPrice +=
            item.price * item.quantity;

    });


    /* CART COUNT */

    cartCount.textContent = totalItems;


    /* EMPTY CART */

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="text-center py-5">

                <i
                    class="fa-solid fa-cart-shopping"
                    style="font-size:55px;color:#777;"
                ></i>

                <h5 class="mt-4">
                    Your cart is empty
                </h5>

                <p class="text-muted">
                    Add some products to your cart.
                </p>

            </div>

        `;

        cartTotal.textContent = "0";

        return;
    }


    /* CART ITEMS */

    cartItems.innerHTML = "";


    cart.forEach(item => {

        const div =
            document.createElement("div");

        div.className = "cart-item";


        div.innerHTML = `

            <div class="d-flex gap-3">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="flex-grow-1">

                    <div class="cart-item-name">
                        ${item.name}
                    </div>

                    <div class="cart-item-price">
                        ₹${item.price.toLocaleString("en-IN")}
                    </div>


                    <div class="quantity-control">

                        <button
                            onclick="changeQuantity(${item.id}, -1)"
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button
                            onclick="changeQuantity(${item.id}, 1)"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>

                    </div>


                    <button
                        class="remove-cart-btn"
                        onclick="removeFromCart(${item.id})"
                    >
                        Remove
                    </button>

                </div>

            </div>

        `;


        cartItems.appendChild(div);

    });


    /* CART SUMMARY */

    const delivery =
        totalPrice >= 499 ? 0 : 40;

    const grandTotal =
        totalPrice + delivery;


    const summary =
        document.createElement("div");

    summary.className = "cart-summary";


    summary.innerHTML = `

        <div class="cart-summary-row">

            <span>
                Subtotal
            </span>

            <strong>
                ₹${totalPrice.toLocaleString("en-IN")}
            </strong>

        </div>


        <div class="cart-summary-row">

            <span>
                Delivery
            </span>

            <strong>

                ${delivery === 0
            ? `<span class="free-delivery">FREE</span>`
            : `₹${delivery}`
        }

            </strong>

        </div>


        ${delivery === 0
            ? `
                <div class="free-delivery">
                    🎉 You got FREE delivery!
                </div>
              `
            : `
                <div class="text-muted" style="font-size:13px;">
                    Add ₹${(499 - totalPrice).toLocaleString("en-IN")}
                    more for FREE delivery.
                </div>
              `
        }


        <div class="cart-summary-total">

            <span>
                Total
            </span>

            <span>
                ₹${grandTotal.toLocaleString("en-IN")}
            </span>

        </div>

    `;

    // cartItems.appendChild(summary);

    // /* OLD CART TOTAL */

    // cartTotal.textContent =
    //     grandTotal.toLocaleString("en-IN");


    cartItems.appendChild(summary);


    /* OLD CART TOTAL */

    cartTotal.textContent =
        grandTotal.toLocaleString("en-IN");

}






/* =====================================================
                    CHANGE QUANTITY
===================================================== */

function changeQuantity(id, amount) {

    const item =
        cart.find(
            product => product.id === id
        );


    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                product => product.id !== id
            );

    }


    saveCart();

    updateCart();

}


/* =====================================================
                     REMOVE CART
===================================================== */

function removeFromCart(id) {

    const item =
        cart.find(
            product => product.id === id
        );


    cart =
        cart.filter(
            product => product.id !== id
        );


    saveCart();

    updateCart();


    if (item) {

        showToast(
            `${item.name} removed from cart`
        );

    }

}


/* =====================================================
                     PRODUCT DETAILS
===================================================== */

function showProductDetails(id) {

    const product =
        products.find(
            item => item.id === id
        );


    if (!product) return;


    const related =
        products.filter(
            item =>
                item.category === product.category
                &&
                item.id !== product.id
        ).slice(0, 3);


    const details =
        document.getElementById(
            "productDetails"
        );


    details.innerHTML = `

        <div class="row g-4">

            <div class="col-md-6">

                <img
                    src="${product.image}"
                    class="img-fluid rounded"
                    style="
                        width:100%;
                        height:350px;
                        object-fit:contain;
                    "
                >

            </div>


            <div class="col-md-6">

                <div class="text-primary mb-2">
                    ${product.category}
                </div>

                <h2>
                    ${product.name}
                </h2>

                <div class="rating mb-3">

                    ${getStars(product.rating)}

                    <span class="rating-number">
                        ${product.rating}
                        (${product.reviews} reviews)
                    </span>

                </div>

                <hr>

                <div class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </div>

                <div class="text-muted">
                    M.R.P.
                    <del>
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </del>
                </div>

                <div class="discount mt-2">
                    Limited time deal
                </div>

                <p class="mt-3">
                    ${product.description}
                </p>


                <div class="d-flex gap-2 mt-4">

                    <button
                        class="btn btn-warning flex-fill"
                        onclick="addToCart(${product.id})"
                    >

                        <i class="fa-solid fa-cart-plus"></i>
                        Add to Cart

                    </button>


                    <button
                        class="btn btn-dark flex-fill"
                        onclick="buyNow(${product.id})"
                    >

                        Buy Now

                    </button>

                </div>

            </div>

        </div>


        <hr class="my-4">


        <h4>
            You May Also Like
        </h4>


        <div class="row g-3 mt-2">

            ${related.map(item => `

                    <div class="col-12 col-md-4">

                        <div class="border rounded p-2">

                            <img
                                src="${item.image}"
                                style="
                                    width:100%;
                                    height:140px;
                                    object-fit:contain;
                                "
                            >

                            <h6 class="mt-2">
                                ${item.name}
                            </h6>

                            <strong>
                                ₹${item.price.toLocaleString("en-IN")}
                            </strong>

                            <button
                                class="btn btn-sm btn-warning w-100 mt-2"
                                onclick="addToCart(${item.id})"
                            >
                                Add to Cart
                            </button>

                        </div>

                    </div>

                `).join("")
        }

        </div>

    `;


    const modal =
        new bootstrap.Modal(
            document.getElementById(
                "productModal"
            )
        );


    modal.show();

}


/* =====================================================
                           BUY NOW
===================================================== */

function buyNow(id) {

    addToCart(id);

    showToast(
        "Product added. Proceeding to checkout..."
    );

}


/* =====================================================
                         CHECKOUT
===================================================== */



// function checkout() {

//     createShopKartOrder();

// }


function checkout() {
    const paymentModal = new bootstrap.Modal(
        document.getElementById("paymentModal")
    );

    paymentModal.show();
}


/* =====================================================
                         LOGIN
===================================================== */

function loginUser() {

    const email =
        document.getElementById(
            "loginEmail"
        ).value.trim();


    const password =
        document.getElementById(
            "loginPassword"
        ).value.trim();


    const message =
        document.getElementById(
            "loginMessage"
        );


    if (!email || !password) {

        message.className =
            "mt-3 text-center text-danger";

        message.textContent =
            "Please enter email/mobile and password.";

        return;

    }


    const user =
        JSON.parse(
            localStorage.getItem(
                "shopkartUser"
            )
        );


    if (
        user &&
        user.email === email &&
        user.password === password
    ) {

        message.className =
            "mt-3 text-center text-success";

        message.textContent =
            `Welcome back, ${user.name}!`;

        showToast(
            `Welcome back, ${user.name}!`
        );

    } else {

        message.className =
            "mt-3 text-center text-danger";

        message.textContent =
            "Invalid login details.";

    }

}


/* =====================================================
                         SIGNUP
===================================================== */

function signupUser() {

    const name =
        document.getElementById(
            "signupName"
        ).value.trim();


    const email =
        document.getElementById(
            "signupEmail"
        ).value.trim();


    const password =
        document.getElementById(
            "signupPassword"
        ).value.trim();


    const message =
        document.getElementById(
            "signupMessage"
        );


    if (!name || !email || !password) {

        message.className =
            "mt-3 text-center text-danger";

        message.textContent =
            "Please fill all details.";

        return;

    }


    if (password.length < 6) {

        message.className =
            "mt-3 text-center text-danger";

        message.textContent =
            "Password must contain at least 6 characters.";

        return;

    }


    localStorage.setItem(
        "shopkartUser",
        JSON.stringify({

            name,
            email,
            password

        })
    );


    message.className =
        "mt-3 text-center text-success";

    message.textContent =
        "Account created successfully!";


    showToast(
        "Account created successfully!"
    );

}


/* =====================================================
                        CONTACT
===================================================== */

function sendContact() {

    const name =
        document.getElementById(
            "contactName"
        ).value.trim();


    const email =
        document.getElementById(
            "contactEmail"
        ).value.trim();


    const subject =
        document.getElementById(
            "contactSubject"
        ).value.trim();


    const messageText =
        document.getElementById(
            "contactMessage"
        ).value.trim();


    const result =
        document.getElementById(
            "contactResult"
        );


    if (
        !name ||
        !email ||
        !subject ||
        !messageText
    ) {

        result.className =
            "text-danger text-center mt-3";

        result.textContent =
            "Please fill all fields.";

        return;

    }


    result.className =
        "text-success text-center mt-3";

    result.textContent =
        "Thank you! Your message has been submitted.";


    showToast(
        "Message sent successfully!"
    );

}


/* =====================================================
                       LANGUAGE
===================================================== */

document
    .querySelectorAll(".language-option")
    .forEach(option => {

        option.addEventListener(
            "click",
            function () {

                const lang =
                    this.dataset.lang;


                document.getElementById(
                    "languageText"
                ).textContent = lang;


                showToast(
                    `Language changed to ${lang}`
                );

            }
        );

    });


/* =====================================================
                         TOAST
===================================================== */

function showToast(message) {

    const toast =
        document.getElementById(
            "shopToast"
        );


    toast.textContent =
        message;


    toast.style.display =
        "block";


    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(
            () => {

                toast.style.display =
                    "none";

            },
            2500
        );

}


/* =====================================================
                      SCROLL PRODUCTS
===================================================== */

function scrollToProducts() {

    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}








/* =====================================================
                    SPECIAL DEALS
===================================================== */

const dealProducts = [

    {
        id: 101,
        name: "Women's Stylish Party Dress",
        category: "Western Dresses",
        price: 699,
        oldPrice: 1799,
        rating: 4.3,
        reviews: 850,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80",
        description: "Stylish party dress designed for parties and special occasions."
    },

    {
        id: 102,
        name: "Designer Silk Saree",
        category: "Sarees",
        price: 899,
        oldPrice: 2299,
        rating: 4.7,
        reviews: 1240,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80",
        description: "Beautiful designer silk saree perfect for festivals and celebrations."
    },

    {
        id: 103,
        name: "Men's Premium Black Jeans",
        category: "Jeans",
        price: 799,
        oldPrice: 1999,
        rating: 4.4,
        reviews: 920,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
        description: "Premium black jeans with comfortable modern styling."
    },

    {
        id: 104,
        name: "Premium Classic Wrist Watch",
        category: "Watches",
        price: 999,
        oldPrice: 2499,
        rating: 4.4,
        reviews: 670,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=80",
        description: "Premium classic wrist watch with elegant design."
    },

    {
        id: 105,
        name: "Women's Stylish Flat Sandals",
        category: "Sandals",
        price: 599,
        oldPrice: 1499,
        rating: 4.2,
        reviews: 540,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80",
        description: "Stylish and comfortable flat sandals for everyday use."
    }

];


/* =====================================================
                  SHOW / CLOSE DEALS
===================================================== */

function toggleDeals() {

    const dealsSection =
        document.getElementById("specialDeals");

    if (
        dealsSection.style.display === "none" ||
        dealsSection.style.display === ""
    ) {

        dealsSection.style.display = "block";

        dealsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } else {

        dealsSection.style.display = "none";

        document.getElementById("products")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    }

}


/* =====================================================
                    DEAL ADD TO CART
===================================================== */

function addDealToCart(id) {

    const product =
        dealProducts.find(
            item => item.id === id
        );

    if (!product) return;


    const existing =
        cart.find(
            item => item.id === id
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }


    saveCart();

    updateCart();

    showToast(
        `${product.name} added to cart`
    );

}


// /* =====================================================
//                     DEAL DETAILS
// ===================================================== */

function showDealDetails(id) {

    const product =
        dealProducts.find(
            item => item.id === id
        );

    if (!product) return;


    const details =
        document.getElementById(
            "productDetails"
        );


    details.innerHTML = `

        <div class="row g-4">

            <div class="col-md-6">

                <img
                    src="${product.image}"
                    class="img-fluid rounded"
                    style="
                        width:100%;
                        height:350px;
                        object-fit:contain;
                    "
                >

            </div>


            <div class="col-md-6">

                <div class="text-primary mb-2">
                    ${product.category}
                </div>

                <h2>
                    ${product.name}
                </h2>


                <div class="rating mb-3">

                    ${getStars(product.rating)}

                    <span class="rating-number">
                        ${product.rating}
                        (${product.reviews} reviews)
                    </span>

                </div>


                <hr>


                <div class="price">

                    ₹${product.price.toLocaleString("en-IN")}

                </div>


                <div class="text-muted">

                    M.R.P.

                    <del>
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </del>

                </div>


                <div class="discount mt-2">

                    ${Math.round(
        ((product.oldPrice - product.price)
            / product.oldPrice) * 100
    )}% off

                </div>


                <p class="mt-3">

                    ${product.description}

                </p>


                <div class="d-flex gap-2 mt-4">

                    <button
                        class="btn btn-warning flex-fill"
                        onclick="addDealToCart(${product.id})">

                        <i class="fa-solid fa-cart-plus"></i>

                        Add to Cart

                    </button>


                    <button
                        class="btn btn-dark flex-fill"
                        onclick="buyDealNow(${product.id})">

                        Buy Now

                    </button>

                </div>

            </div>

        </div>

    `;


    const modal =
        new bootstrap.Modal(
            document.getElementById(
                "productModal"
            )
        );


    modal.show();

}


/* =====================================================
                      DEAL BUY NOW
===================================================== */

function buyDealNow(id) {

    addDealToCart(id);

    showToast(
        "Product added. Proceeding to checkout..."
    );

}



// document.addEventListener("DOMContentLoaded", () => {

//     // displayProducts();

//     updateCart();

//     updateSharedWishlist();

// });


document.addEventListener("DOMContentLoaded", () => {

    displayProducts();

    updateCart();

    updateSharedWishlist();

});








function clearSearch() {

    document.getElementById("searchInput").value = "";

    document.getElementById("categorySelect").value = "All";

    document.getElementById("searchResultsGrid").innerHTML = "";

    document.getElementById("searchResultsSection").style.display = "none";

    document.getElementById("searchResultsTitle").textContent =
        "Search Results";
}



/* =====================================================
                  SHARED WISHLIST
===================================================== */

let shopkartWishlist =
    JSON.parse(
        localStorage.getItem("shopkartWishlist")
    ) || [];


/* =====================================================
                UPDATE WISHLIST COUNT
===================================================== */

function updateHomeWishlistCount() {

    const count =
        document.getElementById("homeWishlistCount");

    const modalCount =
        document.getElementById("homeWishlistModalCount");


    if (count) {

        count.textContent =
            shopkartWishlist.length;

    }


    if (modalCount) {

        modalCount.textContent =
            shopkartWishlist.length;

    }

}


/* =====================================================
                  SHOW HOME WISHLIST
===================================================== */

function showHomeWishlist() {

    const body =
        document.getElementById("homeWishlistBody");


    if (!body) return;


    updateHomeWishlistCount();


    /* EMPTY WISHLIST */

    if (shopkartWishlist.length === 0) {

        body.innerHTML = `

            <div class="text-center py-5">

                <i
                    class="fa-regular fa-heart"
                    style="
                        font-size:60px;
                        color:#bbb;
                    "
                ></i>

                <h4 class="mt-4">
                    Your Wishlist is Empty
                </h4>

                <p class="text-muted">
                    Save products you love by clicking the ❤️ button.
                </p>

            </div>

        `;

    }

    else {

        body.innerHTML = "";


        shopkartWishlist.forEach(product => {

            const item =
                document.createElement("div");


            item.className =
                "wishlist-home-item";


            item.innerHTML = `

                <div class="d-flex align-items-center gap-3">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="wishlist-home-image"
                    >


                    <div class="flex-grow-1">

                        <h6 class="mb-1">
                            ${product.name}
                        </h6>

                        <small class="text-muted">
                            ${product.category}
                        </small>

                        <div class="mt-1">

                            <strong>
                                ₹${product.price.toLocaleString("en-IN")}
                            </strong>

                            ${product.oldPrice
                    ?
                    `
                                <del
                                    class="text-muted ms-2"
                                >
                                    ₹${product.oldPrice.toLocaleString("en-IN")}
                                </del>
                                `
                    :
                    ""
                }

                        </div>

                    </div>


                    <div class="d-flex flex-column gap-2">

                        <button
                            class="btn btn-warning btn-sm"
                            onclick="addWishlistProductToCart(${product.id})"
                        >

                            <i class="fa-solid fa-cart-plus"></i>

                            Add to Cart

                        </button>


                        <button
                            class="btn btn-outline-danger btn-sm"
                            onclick="removeFromHomeWishlist(${product.id})"
                        >

                            <i class="fa-solid fa-trash"></i>

                            Remove

                        </button>

                    </div>

                </div>

            `;


            body.appendChild(item);

        });

    }


    const modal =
        new bootstrap.Modal(
            document.getElementById(
                "homeWishlistModal"
            )
        );


    modal.show();

}


/* =====================================================
              ADD WISHLIST PRODUCT TO CART
===================================================== */

function addWishlistProductToCart(id) {

    const product =
        shopkartWishlist.find(
            item => item.id === id
        );


    if (!product) return;


    const existing =
        cart.find(
            item => item.id === id
        );


    if (existing) {

        existing.quantity++;

    }

    else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveCart();

    updateCart();


    showToast(
        `${product.name} added to cart`
    );

}


/* =====================================================
                REMOVE FROM WISHLIST
===================================================== */

function removeFromHomeWishlist(id) {

    const product =
        shopkartWishlist.find(
            item => item.id === id
        );


    shopkartWishlist =
        shopkartWishlist.filter(
            item => item.id !== id
        );


    localStorage.setItem(
        "shopkartWishlist",
        JSON.stringify(shopkartWishlist)
    );


    updateHomeWishlistCount();

    showHomeWishlist();


    if (product) {

        showToast(
            `${product.name} removed from wishlist`
        );

    }

}


/* =====================================================
              UPDATE WISHLIST ON PAGE LOAD
===================================================== */

function updateSharedWishlist() {

    shopkartWishlist =
        JSON.parse(
            localStorage.getItem(
                "shopkartWishlist"
            )
        ) || [];


    updateHomeWishlistCount();

}

/* =====================================================
              SYNC WISHLIST ACROSS PAGES
===================================================== */

window.addEventListener("storage", function (event) {

    if (event.key === "shopkartWishlist") {

        updateSharedWishlist();

    }

});


/* =====================================================
                    YOUR ACCOUNT
===================================================== */

function showYourAccount() {

    const user =
        JSON.parse(
            localStorage.getItem("shopkartUser")
        );

    if (!user) {

        const loginModal =
            new bootstrap.Modal(
                document.getElementById("loginModal")
            );

        loginModal.show();

        showToast(
            "Please sign in to view your account."
        );

        return;
    }


    const details = `

        <div class="text-center mb-4">

            <i
                class="fa-solid fa-circle-user"
                style="font-size:70px;color:#f0ad00;"
            ></i>

            <h4 class="mt-3">
                Hello, ${user.name}
            </h4>

            <p class="text-muted mb-0">
                ${user.email}
            </p>

        </div>


        <div class="list-group">

            <button
                type="button"
                class="list-group-item list-group-item-action"
                onclick="showHomeWishlist()"
            >
                <i class="fa-regular fa-heart me-2 text-danger"></i>
                Your Wishlist
            </button>


            <button
                type="button"
                class="list-group-item list-group-item-action"
                onclick="openCartFromAccount()"
            >
                <i class="fa-solid fa-cart-shopping me-2"></i>
                Your Cart
            </button>


            <button
                type="button"
                class="list-group-item list-group-item-action"
                onclick="showToast('Your Orders section coming soon')"
            >
                <i class="fa-solid fa-box me-2"></i>
                Your Orders
            </button>


            <button
                type="button"
                class="list-group-item list-group-item-action"
                onclick="showToast('Account Settings coming soon')"
            >
                <i class="fa-solid fa-gear me-2"></i>
                Account Settings
            </button>


            <button
                type="button"
                class="list-group-item list-group-item-action text-danger"
                onclick="logoutUser()"
            >
                <i class="fa-solid fa-right-from-bracket me-2"></i>
                Sign Out
            </button>

        </div>

    `;


    document.getElementById("productDetails").innerHTML =
        details;


    const modal =
        new bootstrap.Modal(
            document.getElementById("productModal")
        );


    modal.show();

}


/* =====================================================
                    OPEN CART
===================================================== */

function openCartFromAccount() {

    const productModal =
        bootstrap.Modal.getInstance(
            document.getElementById("productModal")
        );

    if (productModal) {
        productModal.hide();
    }


    const cartCanvas =
        new bootstrap.Offcanvas(
            document.getElementById("cartCanvas")
        );

    cartCanvas.show();

}


/* =====================================================
                       LOGOUT
===================================================== */

function logoutUser() {

    localStorage.removeItem("shopkartUser");

    showToast(
        "You have been signed out."
    );

}










/* =====================================================
                    SHOPKART LOCATION  returns your order
===================================================== */

function openLocationModal() {

    const savedLocation =
        JSON.parse(localStorage.getItem("shopkartLocation"));

    if (savedLocation && savedLocation.pincode) {

        document.getElementById("locationPincode").value =
            savedLocation.pincode;

    }

    const modal =
        new bootstrap.Modal(
            document.getElementById("locationModal")
        );

    modal.show();
}


/* =====================================================
                    SAVE LOCATION
===================================================== */

function saveLocation() {

    const pincode =
        document.getElementById("locationPincode")
            .value
            .trim();

    const message =
        document.getElementById("locationMessage");


    if (!/^[0-9]{6}$/.test(pincode)) {

        message.innerHTML = `
            <div class="alert alert-danger">
                Please enter a valid 6 digit pincode.
            </div>
        `;

        return;
    }


    const locationData = {

        pincode: pincode,

        country: "India",

        savedAt: new Date().toISOString()

    };


    localStorage.setItem(
        "shopkartLocation",
        JSON.stringify(locationData)
    );


    // document.getElementById("currentLocation").textContent =
    //     pincode;


    message.innerHTML = `
        <div class="alert alert-success">
            <i class="fa-solid fa-circle-check"></i>
            Delivery location saved successfully.
        </div>
    `;


    showToast("Delivery location saved successfully!");

}


/* =====================================================
                    OPEN GOOGLE MAP
===================================================== */

function openShopKartMap() {

    const pincode =
        document.getElementById("locationPincode")
            .value
            .trim();

    let query = "India";


    if (/^[0-9]{6}$/.test(pincode)) {

        query = pincode + ", India";

    }


    window.open(
        "https://www.google.com/maps/search/?api=1&query="
        + encodeURIComponent(query),
        "_blank"
    );

}


function loadShopKartLocation() {

    // Pincode localStorage मध्ये save राहील,
    // पण navbar मध्ये नेहमी "India" दिसेल.

    const locationElement =
        document.getElementById("currentLocation");

    if (locationElement) {
        locationElement.textContent = "India";
    }
}


/* =====================================================
                    ORDERS
===================================================== */

function getShopKartOrders() {

    return JSON.parse(
        localStorage.getItem("shopkartOrders")
    ) || [];

}


/* =====================================================
                    SHOW ORDERS
===================================================== */

function showOrders() {

    renderOrders();


    const modal =
        new bootstrap.Modal(
            document.getElementById("ordersModal")
        );

    modal.show();

}


/* =====================================================
                    RENDER ORDERS
===================================================== */




function renderOrders() {

    const ordersBody =
        document.getElementById("ordersBody");

    if (!ordersBody) return;


    const orders =
        getShopKartOrders();


    if (orders.length === 0) {

        ordersBody.innerHTML = `

            <div class="text-center py-5">

                <i class="fa-solid fa-box-open orders-empty-icon"></i>

                <h5 class="mt-3">
                    No orders yet
                </h5>

                <p class="text-muted">
                    Your orders will appear here after you place an order.
                </p>

                <button class="btn btn-warning"
                        data-bs-dismiss="modal">

                    Continue Shopping

                </button>

            </div>

        `;

        return;

    }


    let html = "";


    orders.forEach((order, index) => {

        // const itemsText =
        //     order.items
        //         .map(item =>
        //             `${item.name} × ${item.quantity}`
        //         )
        //         .join(", ");


        const paymentText =
            order.paymentMethod === "COD"
                ? "Cash on Delivery"
                : order.paymentMethod === "UPI"
                    ? "UPI"
                    : "Credit / Debit Card";


        html += `

            <div class="shopkart-order-card">

                <div class="shopkart-order-top">

                    <div>

                        <strong>
                            Order #${order.id}
                        </strong>

                        <div class="small text-muted">
                            ${order.date}
                        </div>

                    </div>

                    <span class="badge bg-success">
                        ${order.status}
                    </span>

                </div>


                


                <div class="small mt-2">

                    <strong>
                        Payment:
                    </strong>

                    ${paymentText}

                </div>


                <div class="shopkart-order-bottom">

                    <strong>
                        Total: ₹${order.total.toFixed(2)}
                    </strong>


                    <div class="d-flex gap-2 flex-wrap">

                        <button class="btn btn-sm btn-outline-primary"
                                onclick="trackOrder('${order.id}')">

                            <i class="fa-solid fa-truck"></i>
                            Track Order

                        </button>


                        <button class="btn btn-sm btn-outline-danger"
                                onclick="returnOrder('${order.id}')">

                            <i class="fa-solid fa-rotate-left"></i>
                            Return Order

                        </button>

                    </div>

                </div>

            </div>

        `;

    });


    ordersBody.innerHTML = html;

}



function trackOrder(orderId) {

    const orders =
        getShopKartOrders();

    const order =
        orders.find(o => o.id === orderId);

    if (!order) return;

    const ordersBody =
        document.getElementById("ordersBody");

    const trackingSteps = [
        {
            status: "Order Placed",
            icon: "fa-check",
            text: "Your order has been placed successfully."
        },
        {
            status: "Packed",
            icon: "fa-box",
            text: "Your order has been packed."
        },
        {
            status: "Shipped",
            icon: "fa-truck",
            text: "Your order has been shipped."
        },
        {
            status: "Out for Delivery",
            icon: "fa-location-dot",
            text: "Your order is out for delivery."
        },
        {
            status: "Delivered",
            icon: "fa-house",
            text: "Your order has been delivered."
        }
    ];

    const currentStatusIndex =
        trackingSteps.findIndex(
            step => step.status === order.status
        );

    ordersBody.innerHTML = `

        <div class="mb-3">

            <button class="btn btn-sm btn-outline-secondary"
                    onclick="renderOrders()">

                <i class="fa-solid fa-arrow-left"></i>
                Back to Orders

            </button>

        </div>

        <div class="shopkart-tracking">

            <h5>
                Track Order #${order.id}
            </h5>

            <p class="text-muted">
                ${order.date}
            </p>

            <div class="alert alert-light border">

                <strong>
                    Current Status:
                </strong>

                <span class="text-success fw-bold">
                    ${order.status}
                </span>

            </div>

            ${trackingSteps.map((step, index) => {

        const isCompleted =
            currentStatusIndex >= index;

        return `

                    <div class="tracking-step ${isCompleted ? "active" : ""}">

                        <div class="tracking-icon">

                            <i class="fa-solid ${step.icon}"></i>

                        </div>

                        <div>

                            <strong>
                                ${step.status}
                            </strong>

                            <p>
                                ${step.text}
                            </p>

                        </div>

                    </div>

                `;

    }).join("")}

        </div>

    `;

}



/* =====================================================
                    RETURN ORDER
===================================================== */

function returnOrder(orderId) {

    const orders =
        getShopKartOrders();


    const order =
        orders.find(o => o.id === orderId);


    if (!order) return;


    const confirmReturn =
        confirm(
            "Do you want to request a return for this order?"
        );


    if (!confirmReturn) return;


    order.status = "Return Requested";


    localStorage.setItem(
        "shopkartOrders",
        JSON.stringify(orders)
    );


    showToast(
        "Return request submitted successfully!"
    );


    renderOrders();

}


/* =====================================================
                    RETURN TO ORDERS
===================================================== */

function returnToOrders() {

    renderOrders();

}



function createShopKartOrder(paymentMethod = "COD") {

    if (!cart || cart.length === 0) {

        showToast("Your cart is empty");

        return;

    }

    const orders =
        getShopKartOrders();

    const total =
        cart.reduce(
            (sum, item) =>
                sum + (item.price * item.quantity),
            0
        );

    const newOrder = {

        id: "SK" + Date.now(),

        date: new Date().toLocaleString("en-IN"),

        items: cart.map(item => ({
            ...item
        })),

        total: total,

        paymentMethod: paymentMethod,

        status: "Order Placed"

    };

    orders.unshift(newOrder);

    localStorage.setItem(
        "shopkartOrders",
        JSON.stringify(orders)
    );

    cart = [];

    localStorage.setItem(
        "shopkartCart",
        JSON.stringify(cart)
    );

    updateCart();

    // Order confirmation details
    document.getElementById("confirmationOrderId").textContent =
        newOrder.id;

    document.getElementById("confirmationOrderTotal").textContent =
        newOrder.total;

    document.getElementById("confirmationPaymentMethod").textContent =
        paymentMethod === "COD"
            ? "Cash on Delivery"
            : paymentMethod === "UPI"
                ? "UPI"
                : "Credit / Debit Card";

    // Confirmation modal show करा
    const confirmationModal =
        new bootstrap.Modal(
            document.getElementById("orderConfirmationModal")
        );

    confirmationModal.show();

}

/* =====================================================
                    LOAD HOME DATA
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadShopKartLocation();

    }
);





function placePaymentOrder() {

    const selectedPayment = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selectedPayment) {
        showToast("Please select a payment method");
        return;
    }

    const paymentMethod = selectedPayment.value;

    // Payment modal close करा
    const paymentModalElement =
        document.getElementById("paymentModal");

    const paymentModal =
        bootstrap.Modal.getInstance(paymentModalElement);

    if (paymentModal) {
        paymentModal.hide();
    }

    // Existing order system वापरा
    createShopKartOrder(paymentMethod);
}


function viewMyProducts() {

    const orders = getShopKartOrders();

    if (!orders || orders.length === 0) {
        showToast("No products found");
        return;
    }

    const latestOrder = orders[0];

    // Confirmation modal close करा
    const confirmationElement =
        document.getElementById("orderConfirmationModal");

    const confirmationModal =
        bootstrap.Modal.getInstance(confirmationElement);

    if (confirmationModal) {
        confirmationModal.hide();
    }

    // Latest order मधील products दाखवा
    const productList = latestOrder.items
        .map(item => `
            <div class="d-flex align-items-center gap-3 border-bottom py-3">

                <img
                    src="${item.image}"
                    style="width:80px;height:80px;object-fit:contain;"
                >

                <div>
                    <h6 class="mb-1">${item.name}</h6>

                    <p class="mb-1">
                        ₹${item.price}
                    </p>

                    <small class="text-muted">
                        Quantity: ${item.quantity}
                    </small>
                </div>

            </div>
        `)
        .join("");

    showToast("Your ordered products are shown below.");

    // Orders modal open करा
    setTimeout(() => {
        showOrders();
    }, 300);
}




function showAboutUs() {

    const modal = new bootstrap.Modal(
        document.getElementById("aboutUsModal")
    );

    modal.show();
}









/* =====================================================
             FASHION VIDEO CAROUSEL
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const videoTrack = document.getElementById("videoTrack");
    const videoPrev = document.getElementById("videoPrev");
    const videoNext = document.getElementById("videoNext");

    if (!videoTrack || !videoPrev || !videoNext) {
        return;
    }


    const videoCards =
        videoTrack.querySelectorAll(".fashion-video-card");

    const allVideos =
        videoTrack.querySelectorAll("video");

    const allPlayButtons =
        videoTrack.querySelectorAll(".video-play-btn");


    let currentVideoIndex = 0;

    const videosPerView = 3;

    // let autoSlide;


    /* =================================================
              GET CARD WIDTH
    ================================================= */

    function getCardWidth() {

        if (!videoCards.length) {
            return 0;
        }

        const cardWidth =
            videoCards[0].offsetWidth;

        const gap = 25;

        return cardWidth + gap;
    }


    /* =================================================
              MOVE SLIDER
    ================================================= */

    function moveVideoSlider(direction) {

        const maxIndex =
            videoCards.length - videosPerView;


        currentVideoIndex +=
            direction * videosPerView;


        /* पुढे गेल्यावर पुन्हा सुरुवातीला */

        if (currentVideoIndex > maxIndex) {

            currentVideoIndex = 0;

        }


        /* मागे गेल्यावर शेवटाकडे */

        if (currentVideoIndex < 0) {

            currentVideoIndex = maxIndex;

        }


        const moveAmount =
            currentVideoIndex * getCardWidth();


        videoTrack.scrollTo({

            left: moveAmount,

            behavior: "smooth"

        });

    }


    /* =================================================
                 NEXT BUTTON
    ================================================= */

    videoNext.addEventListener("click", function () {

        moveVideoSlider(1);

        // restartAutoSlide();

    });


    /* =================================================
                 PREVIOUS BUTTON
    ================================================= */

    videoPrev.addEventListener("click", function () {

        moveVideoSlider(-1);

        // restartAutoSlide();

    });


    /* =================================================
                 AUTO SLIDE
                 EVERY 4 SECONDS
    ================================================= */

    // function startAutoSlide() {

    //     autoSlide = setInterval(function () {

    //         moveVideoSlider(1);

    //     }, 4000);

    // }


    // function restartAutoSlide() {

    //     clearInterval(autoSlide);

    //     startAutoSlide();

    // }


    // startAutoSlide();


    /* =================================================
                VIDEO PLAY + SOUND
    ================================================= */

    allPlayButtons.forEach(function (button, index) {

        button.addEventListener("click", function (event) {

            event.stopPropagation();

            const clickedVideo =
                allVideos[index];


            /* बाकी videos बंद + mute */

            allVideos.forEach(function (video, i) {

                if (video !== clickedVideo) {

                    video.pause();

                    video.muted = true;

                    allPlayButtons[i].innerHTML = "▶";

                }

            });


            /* जर video चालू असेल */

            if (!clickedVideo.paused) {

                clickedVideo.pause();

                clickedVideo.muted = true;

                button.innerHTML = "▶";

                return;

            }


            /* Click केलेला video */

            clickedVideo.muted = false;

            clickedVideo.volume = 1;

            clickedVideo.play()
                .then(function () {

                    button.innerHTML = "❚❚";

                })
                .catch(function (error) {

                    console.log(
                        "Video sound/play error:",
                        error
                    );

                });

        });

    });


    /* =================================================
            VIDEO DIRECT CLICK
    ================================================= */

    allVideos.forEach(function (video, index) {

        video.addEventListener("click", function () {

            allVideos.forEach(function (otherVideo, i) {

                if (otherVideo !== video) {

                    otherVideo.pause();

                    otherVideo.muted = true;

                    allPlayButtons[i].innerHTML = "▶";

                }

            });


            if (video.paused) {

                video.muted = false;

                video.volume = 1;

                video.play();

                allPlayButtons[index].innerHTML = "❚❚";

            }

            else {

                video.pause();

                video.muted = true;

                allPlayButtons[index].innerHTML = "▶";

            }

        });

    });


    /* =================================================
               RESIZE
    ================================================= */

    window.addEventListener("resize", function () {

        currentVideoIndex = 0;

        videoTrack.scrollTo({

            left: 0,

            behavior: "smooth"

        });

    });

});




/* =====================================================
        FASHION VIDEO PRODUCTS
===================================================== */

const videoProducts = [
    {
        id: 15001,
        name: "Elegant Fashion Look 1",
        price: 999,
        oldPrice: 1499,
        image: "images/video1.jpg"
    },
    {
        id: 15002,
        name: "Trendy Fashion Look 2",
        price: 1199,
        oldPrice: 1799,
        image: "images/video2.jpg"
    },
    {
        id: 15003,
        name: "Premium Fashion Look 3",
        price: 899,
        oldPrice: 1399,
        image: "images/video3.jpg"
    },
    {
        id: 15004,
        name: "Beautiful Fashion Look 4",
        price: 1299,
        oldPrice: 1899,
        image: "images/video4.jpg"
    },
    {
        id: 15005,
        name: "Latest Fashion Look 5",
        price: 1099,
        oldPrice: 1599,
        image: "images/video5.jpg"
    },
    {
        id: 15006,
        name: "Stylish Fashion Look 6",
        price: 999,
        oldPrice: 1499,
        image: "images/video6.jpg"
    },
    {
        id: 15007,
        name: "Party Fashion Look 7",
        price: 1399,
        oldPrice: 1999,
        image: "images/video7.jpg"
    },
    {
        id: 15008,
        name: "Modern Fashion Look 8",
        price: 1199,
        oldPrice: 1699,
        image: "images/video8.jpg"
    },
    {
        id: 15009,
        name: "Designer Fashion Look 9",
        price: 1499,
        oldPrice: 2199,
        image: "images/video9.jpg"
    },
    {
        id: 15010,
        name: "Classic Fashion Look 10",
        price: 899,
        oldPrice: 1299,
        image: "images/video10.jpg"
    },
    {
        id: 15011,
        name: "Premium Fashion Look 11",
        price: 1299,
        oldPrice: 1899,
        image: "images/video11.jpg"
    },
    {
        id: 15012,
        name: "New Fashion Look 12",
        price: 999,
        oldPrice: 1499,
        image: "images/video12.jpg"
    }
];


/* =====================================================
              ADD VIDEO PRODUCT TO CART
===================================================== */

function addVideoToCart(id) {

    const product = videoProducts.find(
        item => item.id === id
    );

    if (!product) return;

    const existing = cart.find(
        item => item.id === id
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();
    updateCart();

    showToast(
        `${product.name} added to cart 🛒`
    );
}


/* =====================================================
                  VIDEO BUY NOW
===================================================== */

function buyVideoNow(id) {

    const product = videoProducts.find(
        item => item.id === id
    );

    if (!product) return;

    const existing = cart.find(
        item => item.id === id
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();
    updateCart();

    showToast(
        `${product.name} added. Proceeding to checkout...`
    );

    // Existing ShopKart checkout
    setTimeout(() => {
        checkout();
    }, 500);
}










