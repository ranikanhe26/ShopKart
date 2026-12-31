/* =========================================================
   SHOPKART BEAUTY PAGE
   Uses the shared product data and localStorage cart/wishlist.
========================================================= */

(() => {
    "use strict";

    const CART_KEY = "shopkartCart";
    const WISHLIST_KEY = "shopkartWishlist";
    let cart = readStorage(CART_KEY);
    let wishlist = readStorage(WISHLIST_KEY);
    let toastTimer;

    function readStorage(key) {
        try {
            const value = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(value) ? value : [];
        } catch (error) {
            console.warn(`Could not read ${key} from localStorage.`, error);
            return [];
        }
    }

    function saveCart() {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartCount();
    }

    function saveWishlist() {
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
        updateWishlistCount();
    }

    function money(value) {
        return Number(value || 0).toLocaleString("en-IN");
    }

    function getDiscount(product) {
        if (!product.oldPrice || product.oldPrice <= product.price) return 0;
        return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    }

    function getStars(rating) {
        const rounded = Math.round(Number(rating) || 0);
        return Array.from({ length: 5 }, (_, index) =>
            `<i class="fa-${index < rounded ? "solid" : "regular"} fa-star"></i>`
        ).join("");
    }

    function showToast(message) {
        const toast = document.getElementById("beautyToast");
        if (!toast) return;
        toast.textContent = message;
        toast.style.display = "block";
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.style.display = "none"; }, 2600);
    }

    function renderProducts(list = beautyProducts) {
        const grid = document.getElementById("beautyProductGrid");
        if (!grid) return;
        grid.innerHTML = "";

        if (!list.length) {
            grid.innerHTML = `<div class="beauty-empty-state"><i class="fa-solid fa-magnifying-glass"></i><h3>No beauty products found</h3><p>Try another product name or category.</p><button class="btn btn-warning" onclick="clearBeautySearch()">Show all products</button></div>`;
            return;
        }

        list.forEach(product => {
            const card = document.createElement("article");
            card.className = "product-card";
            const liked = wishlist.some(item => Number(item.id) === Number(product.id));
            const discount = getDiscount(product);
            card.innerHTML = `
                <button class="like-btn ${liked ? "liked" : ""}" type="button"
                    aria-label="${liked ? "Remove from" : "Add to"} wishlist"
                    aria-pressed="${liked}" onclick="toggleBeautyWishlist(${product.id})">
                    <i class="fa-${liked ? "solid" : "regular"} fa-heart"></i>
                </button>
                <img class="product-image" src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x600/f4f4f4/777?text=Image+Unavailable'">
                <div class="product-category">${escapeHTML(product.category)}</div>
                <div class="product-name">${escapeHTML(product.name)}</div>
                <div class="rating">${getStars(product.rating)} <span>${product.rating} (${money(product.reviews)} reviews)</span></div>
                <div class="price">₹${money(product.price)} <span class="old-price">₹${money(product.oldPrice)}</span></div>
                ${discount ? `<span class="discount">${discount}% OFF</span>` : ""}
                <div class="product-buttons">
                    <button class="cart-btn" type="button" onclick="addBeautyToCart(${product.id})"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
                    <button class="details-btn" type="button" onclick="showBeautyProductDetails(${product.id})">Details</button>
                </div>`;
            grid.appendChild(card);
        });
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[character]);
    }

    function updateCartCount() {
        const count = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
        const element = document.getElementById("cartCount");
        if (element) element.textContent = count;
    }

    function updateWishlistCount() {
        const element = document.getElementById("wishlistCount");
        if (element) element.textContent = wishlist.length;
    }

    function addBeautyToCart(id) {
        const product = beautyProducts.find(item => Number(item.id) === Number(id));
        if (!product) return;
        const existing = cart.find(item => Number(item.id) === Number(id));
        if (existing) existing.quantity = Number(existing.quantity || 0) + 1;
        else cart.push({ ...product, quantity: 1 });
        saveCart();
        showToast(`${product.name} added to cart`);
    }

    function renderBeautyCart() {
        const body = document.getElementById("beautyCartBody");
        if (!body) return;
        if (!cart.length) {
            body.innerHTML = `<div class="text-center py-5"><i class="fa-solid fa-cart-shopping fa-3x text-secondary"></i><h5 class="mt-3">Your cart is empty</h5><p class="text-muted">Add some beauty products to get started.</p></div>`;
            return;
        }
        const total = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
        body.innerHTML = cart.map(item => `
            <div class="d-flex align-items-center gap-3 border-bottom py-3">
                <img src="${item.image}" alt="${escapeHTML(item.name)}" style="width:76px;height:76px;object-fit:contain" onerror="this.src='https://placehold.co/100?text=No+Image'">
                <div class="flex-grow-1"><strong>${escapeHTML(item.name)}</strong><div>₹${money(item.price)}</div>
                    <div class="d-flex align-items-center gap-2 mt-2">
                        <button class="btn btn-sm btn-outline-secondary" onclick="changeBeautyQuantity(${item.id},-1)" aria-label="Decrease quantity">−</button>
                        <span>${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary" onclick="changeBeautyQuantity(${item.id},1)" aria-label="Increase quantity">+</button>
                        <button class="btn btn-sm btn-link text-danger" onclick="removeBeautyFromCart(${item.id})">Remove</button>
                    </div>
                </div>
                <strong>₹${money(Number(item.price) * Number(item.quantity))}</strong>
            </div>`).join("") + `<div class="text-end fs-5 fw-bold mt-3">Total: ₹${money(total)}</div>`;
    }

    function changeBeautyQuantity(id, delta) {
        const item = cart.find(product => Number(product.id) === Number(id));
        if (!item) return;
        item.quantity = Number(item.quantity || 0) + delta;
        if (item.quantity <= 0) cart = cart.filter(product => Number(product.id) !== Number(id));
        saveCart();
        renderBeautyCart();
    }

    function removeBeautyFromCart(id) {
        cart = cart.filter(item => Number(item.id) !== Number(id));
        saveCart();
        renderBeautyCart();
        showToast("Product removed from cart");
    }

    function openBeautyCart() {
        renderBeautyCart();
        bootstrap.Modal.getOrCreateInstance(document.getElementById("beautyCartModal")).show();
    }

    function toggleBeautyWishlist(id) {
        const product = beautyProducts.find(item => Number(item.id) === Number(id));
        if (!product) return;
        const exists = wishlist.some(item => Number(item.id) === Number(id));
        wishlist = exists
            ? wishlist.filter(item => Number(item.id) !== Number(id))
            : [...wishlist, { ...product }];
        saveWishlist();
        renderProducts(getFilteredProducts());
        showToast(exists ? "Removed from wishlist" : "Added to wishlist");
    }

    function showBeautyWishlist() {
        const body = document.getElementById("wishlistBody");
        if (!body) return;
        body.innerHTML = wishlist.length ? wishlist.map(item => `
            <div class="d-flex align-items-center gap-3 border-bottom py-3">
                <img src="${item.image}" alt="${escapeHTML(item.name)}" style="width:70px;height:70px;object-fit:contain">
                <div class="flex-grow-1"><strong>${escapeHTML(item.name)}</strong><div>₹${money(item.price)}</div></div>
                <button class="btn btn-sm btn-warning" onclick="addBeautyToCart(${item.id})">Add to Cart</button>
                <button class="btn btn-sm btn-outline-danger" onclick="removeBeautyWishlist(${item.id})" aria-label="Remove wishlist item"><i class="fa-solid fa-trash"></i></button>
            </div>`).join("") : `<div class="text-center py-5"><i class="fa-regular fa-heart fa-3x text-secondary"></i><h5 class="mt-3">Your wishlist is empty</h5><p class="text-muted">Tap the heart on a product to save it here.</p></div>`;
        bootstrap.Modal.getOrCreateInstance(document.getElementById("wishlistModal")).show();
    }

    function showBeautyProductDetails(id) {
        const product = beautyProducts.find(item => Number(item.id) === Number(id));
        if (!product) return;
        const title = document.getElementById("detailsTitle");
        const body = document.getElementById("detailsBody");
        title.textContent = product.name;
        body.innerHTML = `<div class="row g-4 align-items-center">
            <div class="col-md-6"><img class="modal-product-image" src="${product.image}" alt="${escapeHTML(product.name)}" onerror="this.src='https://placehold.co/600x600/f4f4f4/777?text=Image+Unavailable'"></div>
            <div class="col-md-6"><div class="text-muted mb-2">${escapeHTML(product.category)}</div><div class="rating mb-2">${getStars(product.rating)} <span>${product.rating} (${money(product.reviews)} reviews)</span></div>
            <div class="modal-price">₹${money(product.price)}</div><div class="text-muted">M.R.P. <del>₹${money(product.oldPrice)}</del></div>
            <p class="mt-3">${escapeHTML(product.description || "A quality beauty essential selected for your everyday care routine.")}</p>
            <button class="btn btn-warning w-100 mt-3" onclick="addBeautyToCart(${product.id})"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button></div></div>`;
        bootstrap.Modal.getOrCreateInstance(document.getElementById("beautyDetailsModal")).show();
    }

    function getFilteredProducts() {
        const input = document.getElementById("beautySearch");
        const query = (input?.value || "").trim().toLowerCase();
        return beautyProducts.filter(product =>
            `${product.name} ${product.category} ${product.description || ""}`.toLowerCase().includes(query)
        );
    }

    function searchBeauty() {
        renderProducts(getFilteredProducts());
    }

    function clearBeautySearch() {
        const input = document.getElementById("beautySearch");
        if (input) input.value = "";
        renderProducts(beautyProducts);
    }


    function removeBeautyWishlist(id) {
        wishlist = wishlist.filter(item => Number(item.id) !== Number(id));
        saveWishlist();
        showBeautyWishlist();
        renderProducts(getFilteredProducts());
        showToast("Removed from wishlist");
    }

    function showContact() {
        const modal = document.getElementById("contactModal");
        if (modal) bootstrap.Modal.getOrCreateInstance(modal).show();
    }

    function sendContact() {
        const name = document.getElementById("contactName")?.value.trim() || "";
        const email = document.getElementById("contactEmail")?.value.trim() || "";
        const message = document.getElementById("contactMessage")?.value.trim() || "";
        if (!name || !email || !message) {
            showToast("Please fill in all contact fields");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast("Please enter a valid email address");
            return;
        }
        const messages = readStorage("shopkartContactMessages");
        messages.push({ name, email, message, createdAt: new Date().toISOString() });
        localStorage.setItem("shopkartContactMessages", JSON.stringify(messages));
        document.getElementById("contactName").value = "";
        document.getElementById("contactEmail").value = "";
        document.getElementById("contactMessage").value = "";
        bootstrap.Modal.getOrCreateInstance(document.getElementById("contactModal")).hide();
        showToast("Message saved successfully");
    }

    function checkoutBeautyCart() {
        if (!cart.length) {
            showToast("Your cart is empty");
            return;
        }
        const total = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
        const confirmed = window.confirm(`Place a demo order for ₹${money(total)}? This project does not process real payments.`);
        if (!confirmed) return;
        const orders = readStorage("shopkartOrders");
        orders.push({ id: `SK${Date.now()}`, items: cart, total, createdAt: new Date().toISOString(), status: "Demo order placed" });
        localStorage.setItem("shopkartOrders", JSON.stringify(orders));
        cart = [];
        saveCart();
        renderBeautyCart();
        bootstrap.Modal.getOrCreateInstance(document.getElementById("beautyCartModal")).hide();
        showToast("Demo order placed successfully");
    }

    // Keep the shared cart and wishlist counts in sync if another ShopKart tab changes them.
    window.addEventListener("storage", event => {
        if (event.key === CART_KEY) { cart = readStorage(CART_KEY); updateCartCount(); }
        if (event.key === WISHLIST_KEY) { wishlist = readStorage(WISHLIST_KEY); updateWishlistCount(); renderProducts(getFilteredProducts()); }
    });

    // Public functions used by the existing inline HTML handlers.
    Object.assign(window, {
        searchBeauty,
        clearBeautySearch,
        addBeautyToCart,
        openBeautyCart,
        changeBeautyQuantity,
        removeBeautyFromCart,
        toggleBeautyWishlist,
        showBeautyWishlist,
        removeBeautyWishlist,
        showBeautyProductDetails,
        showContact,
        sendContact,
        checkoutBeautyCart
    });

    document.addEventListener("DOMContentLoaded", () => {
        renderProducts(beautyProducts);
        updateCartCount();
        updateWishlistCount();
    });
})();
