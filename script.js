// 🔧 Firebase config (your project)
const firebaseConfig = {
  apiKey: "AIzaSyCLrr7BnaObYcAMe4uf6HSCFHY_WSapB4M",
  authDomain: "easymart-website.firebaseapp.com",
  projectId: "easymart-website",
  storageBucket: "easymart-website.firebasestorage.app",
  messagingSenderId: "297999927700",
  appId: "1:297999927700:web:da8524c1e0983a64ede781",
  measurementId: "G-M59HM9XQ9V",
  databaseURL: "https://easymart-website-default-rtdb.firebaseio.com"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// --------- PAGE NAVIGATION ----------
const pages = document.querySelectorAll('.page');
const navButtons = document.querySelectorAll('.nav-btn[data-page]');

function goToPage(id) {
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');

    navButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-page') === id);
    });
}
window.goToPage = goToPage;

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const page = btn.getAttribute('data-page');
        if (page) goToPage(page);
    });
});

// --------- LOGIN (CUSTOMER NAME) ----------
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const loginError = document.getElementById('loginError');
const userNameInput = document.getElementById('userNameInput');
const welcomeName = document.getElementById('welcomeName');
const cartCustomer = document.getElementById('cartCustomer');

function openLogin() {
    loginError.textContent = '';
    userNameInput.value = '';
    loginModal.style.display = 'flex';
    userNameInput.focus();
}
function closeLogin() {
    loginModal.style.display = 'none';
}
function doLogin() {
    const name = userNameInput.value.trim();
    if (!name) {
        loginError.textContent = 'Please type your name.';
        return;
    }
    loginError.textContent = '';
    welcomeName.textContent = name;
    cartCustomer.textContent = name;
    localStorage.setItem('easymart_name', name);
    loginModal.style.display = 'none';
    // when user logs in, their orders will be filtered by this name automatically
}

window.openLogin = openLogin;
window.closeLogin = closeLogin;
window.doLogin = doLogin;

loginBtn.addEventListener('click', openLogin);

const storedName = localStorage.getItem('easymart_name');
if (storedName) {
    welcomeName.textContent = storedName;
    cartCustomer.textContent = storedName;
}

// --------- PRODUCTS ----------
let products = [
    {id:1, name:"Fresh Apples", price:120, category:"Groceries", desc:"Red apples 1kg.", img:"https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:2, name:"Bananas", price:80, category:"Groceries", desc:"Sweet bananas 1kg.", img:"https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:3, name:"Milk 1L", price:180, category:"Groceries", desc:"Fresh milk 1 liter.", img:"https://images.pexels.com/photos/3738092/pexels-photo-3738092.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:4, name:"Bread Loaf", price:100, category:"Groceries", desc:"Soft and fresh bread.", img:"https://images.pexels.com/photos/2434/bread-food-healthy-breakfast.jpg?auto=compress&cs=tinysrgb&w=800"},
    {id:15, name:"Eggs (12 pcs)", price:190, category:"Groceries", desc:"Farm fresh eggs.", img:"https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:16, name:"Rice 5kg", price:750, category:"Groceries", desc:"Premium basmati rice.", img:"https://images.pexels.com/photos/4109951/pexels-photo-4109951.jpeg?auto=compress&cs=tinysrgb&w=800"},

    {id:5, name:"Almonds 250g", price:450, category:"Dry Fruits", desc:"Premium almonds.", img:"https://images.pexels.com/photos/4113601/pexels-photo-4113601.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:6, name:"Cashews 250g", price:520, category:"Dry Fruits", desc:"Crunchy cashews.", img:"https://images.pexels.com/photos/5946085/pexels-photo-5946085.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:17, name:"Raisins 250g", price:280, category:"Dry Fruits", desc:"Sweet golden raisins.", img:"https://images.pexels.com/photos/5946089/pexels-photo-5946089.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:18, name:"Pistachios 250g", price:620, category:"Dry Fruits", desc:"Salted pistachios.", img:"https://images.pexels.com/photos/5946070/pexels-photo-5946070.jpeg?auto=compress&cs=tinysrgb&w=800"},

    {id:7, name:"Potato Chips", price:90, category:"Snacks", desc:"Crispy chips.", img:"https://images.pexels.com/photos/4109233/pexels-photo-4109233.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:8, name:"Chocolate Cookies", price:150, category:"Snacks", desc:"Fresh cookies.", img:"https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:19, name:"Salted Peanuts", price:130, category:"Snacks", desc:"Roasted peanuts.", img:"https://images.pexels.com/photos/5946261/pexels-photo-5946261.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:20, name:"Mixed Nimco", price:160, category:"Snacks", desc:"Spicy mix snack.", img:"https://images.pexels.com/photos/4057736/pexels-photo-4057736.jpeg?auto=compress&cs=tinysrgb&w=800"},

    {id:9, name:"Orange Juice", price:250, category:"Beverages", desc:"1L orange juice.", img:"https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:10, name:"Cold Drink 1.5L", price:190, category:"Beverages", desc:"Soft drink bottle.", img:"https://images.pexels.com/photos/1028637/pexels-photo-1028637.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:21, name:"Mango Juice", price:260, category:"Beverages", desc:"Refreshing mango drink.", img:"https://images.pexels.com/photos/1556679/pexels-photo-1556679.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:22, name:"Mineral Water 1.5L", price:80, category:"Beverages", desc:"Clean drinking water.", img:"https://images.pexels.com/photos/327090/pexels-photo-327090.jpeg?auto=compress&cs=tinysrgb&w=800"},

    {id:11, name:"Black T-Shirt", price:650, category:"Clothes", desc:"Men cotton t-shirt.", img:"https://images.pexels.com/photos/1002638/pexels-photo-1002638.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:12, name:"Women Casual Dress", price:1450, category:"Clothes", desc:"Soft summer dress.", img:"https://images.pexels.com/photos/769108/pexels-photo-769108.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:23, name:"Men Jeans", price:1200, category:"Clothes", desc:"Blue denim jeans.", img:"https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:24, name:"Hoodie", price:1800, category:"Clothes", desc:"Unisex hoodie.", img:"https://images.pexels.com/photos/7671166/pexels-photo-7671166.jpeg?auto=compress&cs=tinysrgb&w=800"},

    {id:13, name:"Running Shoes", price:2200, category:"Shoes", desc:"Sport running shoes.", img:"https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800"},
    {id:14, name:"Casual Sneakers", price:1800, category:"Shoes", desc:"White sneakers.", img:"https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:25, name:"Formal Shoes", price:2400, category:"Shoes", desc:"Black formal shoes.", img:"https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg?auto=compress&cs=tinysrgb&w=800"},
    {id:26, name:"Running Shoes (Women)", price:2100, category:"Shoes", desc:"Lightweight shoes.", img:"https://images.pexels.com/photos/945688/pexels-photo-945688.jpeg?auto=compress&cs=tinysrgb&w=800"}
];

let nextProductId = products.length + 1;

const productGrid = document.getElementById('productGrid');
const searchBox = document.getElementById('searchBox');
const filterPills = document.querySelectorAll('.filter-pill');
const adminProductList = document.getElementById('adminProductList');
const adminOrdersList = document.getElementById('adminOrdersList');
const adminOrdersWrapper = document.getElementById('adminOrdersWrapper');
const customerOrdersList = document.getElementById('customerOrdersList');

let activeCategory = 'all';
let cart = [];

function renderProducts() {
    const text = (searchBox.value || '').toLowerCase();
    productGrid.innerHTML = '';
    const filtered = products.filter(p => {
        const matchesText =
            p.name.toLowerCase().includes(text) ||
            p.category.toLowerCase().includes(text);
        const matchesCat = activeCategory === 'all' || p.category === activeCategory;
        return matchesText && matchesCat;
    });

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card-product';
        card.innerHTML = `
            <div class="card-img" style="background-image:url('${p.img}')"></div>
            <div class="card-body">
                <div class="card-name">${p.name}</div>
                <div class="card-price">Rs ${p.price}</div>
                <div class="card-cat">${p.category}</div>
                <div class="card-desc">${p.desc}</div>
                <div class="card-footer">
                    <input type="number" min="1" value="1" class="qty" id="qty-${p.id}">
                    <button class="btn btn-primary" style="font-size:0.8rem;padding:6px 10px;" onclick="addToCart(${p.id})">Add</button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });

    if (filtered.length === 0) {
        productGrid.innerHTML = "<p>No items found.</p>";
    }

    renderAdminProducts();
}

function renderAdminProducts() {
    adminProductList.innerHTML = '';
    if (products.length === 0) {
        adminProductList.innerHTML = '<p style="color:var(--muted); font-size:0.85rem;">No products available.</p>';
        return;
    }

    products.forEach(p => {
        const row = document.createElement('div');
        row.className = 'admin-product-row';
        row.innerHTML = `
            <div>
                <div class="admin-product-name">${p.name}</div>
                <div class="admin-product-cat">${p.category} · Rs ${p.price}</div>
            </div>
            <div style="font-size:0.7rem; color:var(--muted);">
                ID: ${p.id}
            </div>
        `;
        adminProductList.appendChild(row);
    });
}

renderProducts();

searchBox.addEventListener('input', renderProducts);

filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeCategory = pill.getAttribute('data-cat');
        renderProducts();
    });
});

// --------- CART ----------
const cartItemsDiv = document.getElementById('cartItems');
const cartTotalItems = document.getElementById('cartTotalItems');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const cartSummaryBox = document.getElementById('cartSummaryBox');

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const qtyInput = document.getElementById('qty-' + id);
    let qty = parseInt(qtyInput.value);
    if (isNaN(qty) || qty <= 0) qty = 1;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({...product, qty});
    }
    renderCart();

    cartSummaryBox.style.animation = 'shakeCart 0.4s';
    setTimeout(() => cartSummaryBox.style.animation = '', 450);

    goToPage('cart');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

function renderCart() {
    cartItemsDiv.innerHTML = '';
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<div class="cart-empty">Cart is empty. Go to Shop and add some items.</div>';
        cartTotalItems.textContent = '0';
        cartTotalPrice.textContent = 'Rs 0';
        return;
    }

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalItems += item.qty;
        totalPrice += item.qty * item.price;

        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div class="cart-item-left">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-qty">Qty: ${item.qty}</div>
            </div>
            <div>
                <div class="cart-item-price">Rs ${item.qty * item.price}</div>
                <button class="btn-remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItemsDiv.appendChild(row);
    });

    cartTotalItems.textContent = totalItems;
    cartTotalPrice.textContent = 'Rs ' + totalPrice;
}

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;

// --------- ORDER CONFIRM MODAL ----------
const confirmOrderBtn = document.getElementById('confirmOrderBtn');
const orderModal = document.getElementById('orderModal');
const orderList = document.getElementById('orderList');
const orderTotal = document.getElementById('orderTotal');

confirmOrderBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Cart is empty. Please add some items first.');
        return;
    }
    orderList.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        total += item.qty * item.price;
        const row = document.createElement('div');
        row.className = 'order-row';
        row.innerHTML = `
            <span>${item.name} x ${item.qty}</span>
            <span>Rs ${item.qty * item.price}</span>
        `;
        orderList.appendChild(row);
    });
    orderTotal.textContent = 'Total: Rs ' + total;
    orderModal.style.display = 'flex';
});

function closeOrderModal() {
    orderModal.style.display = 'none';
}
window.closeOrderModal = closeOrderModal;

function placeOrder() {
    if (cart.length === 0) {
        alert("Cart is empty.");
        return;
    }

    const customer = cartCustomer.textContent || "Guest";
    const timestamp = new Date().toISOString();

    const order = {
        customer: customer,
        time: timestamp,
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            qty: item.qty,
            price: item.price,
            total: item.qty * item.price
        }))
    };

    order.totalPrice = order.items.reduce((sum, it) => sum + it.total, 0);
    order.status = "Pending";

    db.ref("orders").push(order)
        .then(() => {
            alert("✅ Order placed & saved to Firebase!");
            cart = [];
            renderCart();
            closeOrderModal();
        })
        .catch(err => {
            console.error(err);
            alert("❌ Failed to save order: " + err.message);
        });
}
window.placeOrder = placeOrder;

// --------- ADMIN ADD PRODUCT ----------
const adminName = document.getElementById('adminName');
const adminPrice = document.getElementById('adminPrice');
const adminCategory = document.getElementById('adminCategory');
const adminImage = document.getElementById('adminImage');
const adminDesc = document.getElementById('adminDesc');
const adminError = document.getElementById('adminError');

function clearAdminForm() {
    adminName.value = '';
    adminPrice.value = '';
    adminCategory.value = '';
    adminImage.value = '';
    adminDesc.value = '';
    adminError.textContent = '';
}
window.clearAdminForm = clearAdminForm;

function addAdminProduct() {
    const name = adminName.value.trim();
    const price = parseInt(adminPrice.value);
    const cat = adminCategory.value;
    const img = adminImage.value.trim();
    const desc = adminDesc.value.trim() || 'No description.';

    if (!name || !price || !cat) {
        adminError.textContent = 'Please fill name, price and category.';
        return;
    }

    const product = {
        id: nextProductId++,
        name,
        price,
        category: cat,
        desc,
        img: img || "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800"
    };

    products.push(product);
    adminError.textContent = '';
    clearAdminForm();
    renderProducts();
    alert('Product added to shop (demo).');
}
window.addAdminProduct = addAdminProduct;

// --------- ADMIN LOGIN (ID & PASSWORD) ----------
const adminLoginError = document.getElementById('adminLoginError');
const adminIdInput = document.getElementById('adminIdInput');
const adminPasswordInput = document.getElementById('adminPasswordInput');
const adminLoginBtn = document.getElementById('adminLoginBtn');
const adminLogoutBtn = document.getElementById('adminLogoutBtn');

let adminLoggedIn = false;
const ADMIN_ID = "admin";
const ADMIN_PASSWORD = "12345";

function updateAdminUI() {
    if (adminLoggedIn) {
        adminOrdersWrapper.style.display = "block";
        adminLogoutBtn.style.display = "inline-block";
        adminLoginBtn.textContent = "Logged In";
        adminLoginBtn.disabled = true;
        adminIdInput.disabled = true;
        adminPasswordInput.disabled = true;
    } else {
        adminOrdersWrapper.style.display = "none";
        adminLogoutBtn.style.display = "none";
        adminLoginBtn.textContent = "Login";
        adminLoginBtn.disabled = false;
        adminIdInput.disabled = false;
        adminPasswordInput.disabled = false;
    }
}

function loginAdmin() {
    const id = adminIdInput.value.trim();
    const pass = adminPasswordInput.value;

    if (id === ADMIN_ID && pass === ADMIN_PASSWORD) {
        adminLoggedIn = true;
        adminLoginError.textContent = "";
        updateAdminUI();
    } else {
        adminLoginError.textContent = "Invalid admin ID or password.";
    }
}
function logoutAdmin() {
    adminLoggedIn = false;
    adminLoginError.textContent = "";
    adminPasswordInput.value = "";
    updateAdminUI();
}

window.loginAdmin = loginAdmin;
window.logoutAdmin = logoutAdmin;
updateAdminUI();

// --------- REALTIME ORDERS LISTENER (ADMIN + CUSTOMER) ----------
db.ref("orders").on("value", snapshot => {
    adminOrdersList.innerHTML = "";
    customerOrdersList.innerHTML = "";

    // get current logged-in customer name
    const currentCustomerName = (cartCustomer.textContent || "Guest").trim();
    const currentCustomerNameLower = currentCustomerName.toLowerCase();

    // If user is still "Guest", DO NOT show other customers' orders
    if (!currentCustomerName || currentCustomerNameLower === "guest") {
        customerOrdersList.innerHTML =
            '<p style="font-size:0.85rem; color:var(--muted);">Please login with your name to view your orders.</p>';
    }

    if (!snapshot.exists()) {
        adminOrdersList.innerHTML = '<p style="font-size:0.85rem; color:var(--muted);">No orders yet.</p>';
        if (currentCustomerNameLower !== "guest") {
            customerOrdersList.innerHTML =
                '<p style="font-size:0.85rem; color:var(--muted);">No orders found for you yet.</p>';
        }
        return;
    }

    const orders = snapshot.val();
    let keys = Object.keys(orders).reverse(); // latest first
    const customerLimit = 5;

    let customerCount = 0;

    keys.forEach((key, index) => {
        const o = orders[key];
        const items = o.items || [];
        const status = o.status || "Pending";

        const statusClass = status === "Confirmed" ? "status-confirmed" : "status-pending";
        const statusText = status === "Confirmed" ? "Confirmed" : "Pending";

        // ---------- ADMIN ROW (all orders) ----------
        const adminDiv = document.createElement("div");
        adminDiv.className = "admin-product-row";

        const itemsHtml = items.map(it => {
            return `<li>${it.name} x ${it.qty} = Rs ${it.total}</li>`;
        }).join("");

        adminDiv.innerHTML = `
            <div>
                <div class="admin-product-name">
                    ${o.customer}
                    <span class="status-tag ${statusClass}">${statusText}</span>
                </div>
                <div class="admin-product-cat">Total: Rs ${o.totalPrice}</div>
                <div style="font-size:0.75rem; color:var(--muted);">
                    Items: ${items.length} • ${o.time}
                </div>
                <ul class="admin-order-items">
                    ${itemsHtml}
                </ul>
            </div>
            <div style="font-size:0.7rem; color:var(--muted); text-align:right;">
                <div>ID: ${key}</div>
                ${status !== "Confirmed"
                    ? `<button class="btn btn-primary" style="margin-top:4px; padding:4px 10px; font-size:0.75rem;" onclick="confirmOrderByAdmin('${key}')">Confirm</button>`
                    : ""}
            </div>
        `;
        adminOrdersList.appendChild(adminDiv);

        // ---------- CUSTOMER ROW (ONLY this customer's orders) ----------
        if (currentCustomerNameLower !== "guest" &&
            o.customer &&
            o.customer.toLowerCase() === currentCustomerNameLower &&
            customerCount < customerLimit) {

            customerCount++;
            const custDiv = document.createElement("div");
            custDiv.className = "recent-orders-item";
            const itemNames = items.map(it => it.name + " x" + it.qty).join(", ");

            custDiv.innerHTML = `
                <div class="recent-orders-title">
                    Rs ${o.totalPrice}
                    <span class="status-tag ${statusClass}">${statusText}</span>
                </div>
                <div class="recent-orders-meta">
                    ${o.time} • Items: ${items.length}
                </div>
                <div style="font-size:0.8rem; margin-top:3px;">
                    ${itemNames}
                </div>
            `;
            customerOrdersList.appendChild(custDiv);
        }
    });

    // if logged in with name but no matching orders
    if (currentCustomerNameLower !== "guest" && customerCount === 0) {
        customerOrdersList.innerHTML =
            '<p style="font-size:0.85rem; color:var(--muted);">No orders found for your name yet.</p>';
    }
});

// --------- ADMIN CONFIRM ORDER FUNCTION ----------
function confirmOrderByAdmin(orderKey) {
    if (!adminLoggedIn) {
        alert("Please login as admin first.");
        return;
    }
    const ref = db.ref("orders/" + orderKey);
    ref.update({ status: "Confirmed" })
       .then(() => {
           alert("Order confirmed successfully.");
       })
       .catch(err => {
           console.error(err);
           alert("Failed to confirm order: " + err.message);
       });
}
window.confirmOrderByAdmin = confirmOrderByAdmin;
