const categories = [
    { id: "fruits", name: "Fruits", icon: "🍎", img: "Fresh Daily Apple, 2 Pc (Approx_200g).jpg", desc: "Apple, Banana, Mango, Grapes..." },
    { id: "vegetables", name: "Vegetables", icon: "🥕", img: "Download A Basket Brimming With Vegetables for free.jpg", desc: "Carrot, Tomato, Broccoli, Potato..." },
    { id: "colddrink", name: "Cold Drinks", icon: "🥤", img: "Soft drinks cans avaible in all over uae.jpg", desc: "Sprite, Maaza Mango Juice, Soda..." },
    { id: "crunchy", name: "Crunchy", icon: "🍟", img: "eat to Lay's.jpg", desc: "Salted Chips, Magic Masala, Nachos..." },
    { id: "facial", name: "Facial Kit", icon: "✨", img: "personal care products_.jpg", desc: "Himalaya Kit, Pond's Face Wash..." },
    { id: "dairy", name: "Dairy & Bakery", icon: "🥛", img: "Amul Franchise _ Amul Outlet _ Apply Amul Franchise in India.jpg", desc: "Amul Milk, Classic White Bread..." },
    { id: "masala", name: "Atta & Oil", icon: "🌾", img: "Amazon Pantry_ The Online Grocery Shopping Store- Shop Daily Grocery Items and Get delivered in Next Day- Amazon_in.jpg", desc: "Basmati Rice, Daily Pantry..." },
    { id: "sweets", name: "Ice Cream & Sweets", icon: "🍨", img: "Cadbury.jpg", desc: "Cadbury Dairy Milk, Chocolate Tub..." }
];

const allItems = [
    // Fruits
    { cat: "fruits", name: "Fresh Kashmiri Apple", weight: "1 kg", price: 149, time: "10 MINS", icon: "🍎", img: "Fresh Daily Apple, 2 Pc (Approx_200g).jpg" },
    { cat: "fruits", name: "Robusta Yellow Banana", weight: "6 pcs", price: 42, time: "10 MINS", icon: "🍌", img: "download (14).jpg" },
    { cat: "fruits", name: "Sweet Alphonso Mango", weight: "1 kg", price: 199, time: "12 MINS", icon: "🥭", img: "The Fascinating Truth of the Alphonso Mango, Deemed “King of Mangoes”.jpg" },
    { cat: "fruits", name: "Green Seedless Grapes", weight: "500 g", price: 65, time: "10 MINS", icon: "🍇", img: "Un delicioso racimo de uvas _ Foto gratuita.jpg" },

    // Vegetables
    { cat: "vegetables", name: "Baby French Carrots", weight: "500 g", price: 35, time: "10 MINS", icon: "🥕", img: "Baby French Carrots.jpg" },
    { cat: "vegetables", name: "Fresh Cherry Tomatoes", weight: "1 kg", price: 30, time: "9 MINS", icon: "🍅", img: "Cherry Tomatoes.jpg" },
    { cat: "vegetables", name: "Fresh Green Broccoli", weight: "350 g", price: 55, time: "12 MINS", icon: "🥦", img: "1 vivid green broccoli in pure white background_ 1 vivid green broccoli in pure white ba.jpg" },
    { cat: "vegetables", name: "Farm Fresh Potatoes", weight: "2 kg", price: 48, time: "10 MINS", icon: "🥔", img: "Easy Crispy Mojo Potatoes.jpg" },

    // Cold Drinks
    { cat: "colddrink", name: "Sprite Mint 1 Litre", weight: "1 Litre", price: 45, time: "8 MINS", icon: "🥤", img: "SPRITE NIPIS MINT 1 LITER.jpg" },
    { cat: "colddrink", name: "Maaza Mango Juice", weight: "600 ml", price: 42, time: "9 MINS", icon: "🧃", img: "Maaza Mango Juice 600ml.jpg" },

    // Crunchy
    { cat: "crunchy", name: "Lay's Classic Salted", weight: "150 g", price: 40, time: "9 MINS", icon: "🍟", img: "eat to Lay's.jpg" },
    { cat: "crunchy", name: "Lay's Magic Masala Pack", weight: "3-Pack Combo", price: 60, time: "10 MINS", icon: "🌮", img: "Lays Magic Masala Chips, Pack of ct 3 by Weee!.jpg" },

    // Facial Kit
    { cat: "facial", name: "Himalaya Herbal Care Kit", weight: "Combo Box", price: 299, time: "15 MINS", icon: "✨", img: "13 Best Himalaya Products to Look Out for in 2026.jpg" },
    { cat: "facial", name: "Pond's Pure Face Wash", weight: "100 ml", price: 149, time: "12 MINS", icon: "🧴", img: "pond,s face wash 1 quality.jpg" },

    // Dairy & Bakery
    { cat: "dairy", name: "Amul Taaza Toned Milk", weight: "500 ml", price: 28, time: "8 MINS", icon: "🥛", img: "download (18).jpg" },
    { cat: "dairy", name: "Classic White Bread", weight: "400 g", price: 45, time: "10 MINS", icon: "🍞", img: "Classic White Bread 400g.jpg" },

    // Atta & Oil
    { cat: "masala", name: "Premium Basmati Rice", weight: "1 kg", price: 125, time: "12 MINS", icon: "🍚", img: "Rice.jpg" },

    // Sweets & Chocolates
    { cat: "sweets", name: "Cadbury Dairy Milk", weight: "Family Pack", price: 110, time: "10 MINS", icon: "🍫", img: "Cadbury.jpg" }
];

function showCategories() {
    const grid = document.getElementById('productsGrid');
    const heading = document.getElementById('sectionHeading');
    const backBtn = document.getElementById('backCatBtn');
    if (backBtn) backBtn.style.display = "none";
    if (heading) heading.innerHTML = '🏠 <span class="gradient-text">Groceries home</span>';
    if (!grid) return;
    grid.innerHTML = "";
    categories.forEach(c => {
        const count = allItems.filter(item => item.cat === c.id).length;
        grid.innerHTML += `
            <div class="category-card" onclick="openCategory('${c.id}', '${c.name}')">
                <div style="height:120px; display:flex; justify-content:center; align-items:center; margin-bottom:10px;">
                    <img src="${c.img}" alt="${c.name}" style="max-height:115px; max-width:100%; object-fit:contain; border-radius:12px;" 
                         onerror="this.outerHTML='<div style=font-size:75px>${c.icon}</div>'">
                </div>
                <h3 style="margin:5px 0;font-size:20px;color:#1f2937;">${c.name}</h3>
                <p style="font-size:13px;color:#666;margin:5px 0;">${c.desc}</p>
                <span class="cat-count">${count} Items Available ➔</span>
            </div>`;
    });
}

function openCategory(catId, catName) {
    const grid = document.getElementById('productsGrid');
    document.getElementById('backCatBtn').style.display = "inline-block";
    document.getElementById('sectionHeading').innerHTML = `✨ <span class="gradient-text">${catName}</span>`;
    grid.innerHTML = "";
    allItems.forEach((p, idx) => {
        if (p.cat === catId) {
            grid.innerHTML += `
            
                <div class="item-card" onclick="openCenterCard(${idx})">
                    <span class="delivery-badge">⚡ ${p.time}</span>
                    <div class="img-box">
                        <img src="${p.img}" alt="${p.name}" style="width:100%; height:100%; object-fit:contain; padding:6px;" 
                             onerror="this.outerHTML='<div style=font-size:75px>${p.icon}</div>'">
                    </div>
                    <div class="item-details">
                        <h3>${p.name}</h3>
                        <span class="weight">${p.weight}</span>
                        <div class="price-row">
                            <span class="price">₹${p.price}</span>
                            <button class="add-btn" onclick="event.stopPropagation();addToCart(${idx},this)">ADD</button>
                        </div>
                    </div>
                </div>`;
        }
    });
}
const banners = [
    {
        tag: "⚡ 10 MINS DELIVERY",
        title: "Fresh Fruits & Vegetables",
        desc: "Farm fresh fruits & veggies delivered to your doorstep!",
        img: "Download A Basket Brimming With Vegetables for free.jpg"
    },
    {
        tag: "❄️ ICE COLD",
        title: "Chilled Cold Drinks & Juices",
        desc: "Beat the heat with ice-cold drinks & up to 20% off!",
        img: "Soft drinks cans avaible in all over uae.jpg"
    },
    {
        tag: "🥭 SUMMER SPECIAL",
        title: "Fresh Mango Juice & Snacks",
        desc: "Chilled mango juices & crunchy snacks in 10 minutes!",
        img: "Subway Catering in Seminole, FL - 13699 Park Blvd N.jpg"
    }
];

// फोटो के सफेद बैकग्राउंड को अपने आप पारदर्शी (Transparent) बनाने का फंक्शन
function removeWhiteBg(imgEl) {
    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = imgEl.naturalWidth;
        canvas.height = imgEl.naturalHeight;
        ctx.drawImage(imgEl, 0, 0);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
            if (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235) {
                d[i + 3] = 0; // सफेद रंग को पारदर्शी कर दें
            }
        }
        ctx.putImageData(imgData, 0, 0);
        imgEl.src = canvas.toDataURL();
    } catch (e) { }
}

const bannerBox = document.getElementById('bannerSlider');
if (bannerBox) {
    bannerBox.innerHTML = "";
    banners.forEach((b, i) => {
        bannerBox.innerHTML += `
            <div class="banner-slide slide-${i} ${i === 0 ? 'active' : ''}">
                <div class="banner-text">
                    <span class="banner-tag">${b.tag}</span>
                    <h1>${b.title}</h1>
                    <p>${b.desc}</p>
                </div>
                <div class="banner-visual">
                    <img src="${b.img}" alt="${b.title}" onload="removeWhiteBg(this)" style="height: 215px; width: 280px; object-fit: contain; filter: drop-shadow(0 15px 25px rgba(0,0,0,0.3));">
                </div>
            </div>`;
    });
}


window.bannerSlideIdx = 0;
setInterval(function () {
    const slides = document.querySelectorAll('.banner-slide');
    if (slides.length > 1) {
        slides[window.bannerSlideIdx].classList.remove('active');
        window.bannerSlideIdx = (window.bannerSlideIdx + 1) % slides.length;
        slides[window.bannerSlideIdx].classList.add('active');
    }
}, 3000);
function openCenterCard(idx) {
    const p = allItems[idx];
    const centerCard = document.getElementById('centerHoverCard');
    centerCard.innerHTML = `
        <button class="close-modal" onclick="closeAllPopups()">✕</button>
        <span class="delivery-badge">⚡ ${p.time}</span>
        <div style="margin:15px 0; height:160px; display:flex; justify-content:center; align-items:center;">
            <img src="${p.img}" alt="${p.name}" style="max-height:155px; max-width:100%; object-fit:contain;" 
                 onerror="this.outerHTML='<div style=font-size:80px>${p.icon}</div>'">
        </div>
        <h2>${p.name}</h2>
        <p style="color:#666">${p.weight}</p>
        <div class="modal-footer">
            <span class="modal-price">₹${p.price}</span>
            <button class="add-btn" onclick="addToCart(${idx},this)">ADD TO CART</button>
        </div>`;
    centerCard.classList.add('open');
    document.getElementById('backdrop').classList.add('show');
}

function closeAllPopups() {
    document.getElementById('centerHoverCard').classList.remove('open');
    document.getElementById('searchModal').classList.remove('open');
    document.getElementById('backdrop').classList.remove('show');
}

let cart = new Array();

// 1. सामान जोड़ने पर अगर पहले से है तो मात्रा (qty) बढ़ाएगा
function addToCart(idx, btn) {
    const product = allItems[idx];
    const existingIndex = cart.findIndex(item => item.name === product.name);

    if (existingIndex !== -1) {
        cart[existingIndex].qty += 1;
    } else {
        cart.push({ name: product.name, price: product.price, qty: 1 });
    }

    if (btn) {
        btn.innerText = "ADDED ✓";
        btn.classList.add("added");
        setTimeout(() => { btn.innerText = "ADD"; btn.classList.remove("added"); }, 800);
    }
    const bag = document.getElementById('floatingBag');
    bag.classList.add('bump');
    setTimeout(() => bag.classList.remove('bump'), 300);
    updateCartUI();
}

// 2. कार्ट के अंदर से - या + दबाकर मात्रा कम या ज़्यादा करने के लिए
function changeQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1); // 0 होने पर आइटम हटा दें
    }
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// 3. बैग की गिनती, - 1 + बटन और कुल बिल अपडेट करें
function updateCartUI() {
    const badge = document.getElementById('bagCount');
    const listDiv = document.getElementById('cartItemsList');
    const totalSpan = document.getElementById('cartTotal');

    let totalItems = 0;
    let totalBill = 0;

    for (let i = 0; i < cart.length; i++) {
        totalItems += cart[i].qty;
        totalBill += cart[i].price * cart[i].qty;
    }

    badge.style.display = totalItems > 0 ? "flex" : "none";
    badge.innerText = totalItems;

    if (cart.length === 0) {
        listDiv.innerHTML = '<p class="empty-msg">Your Zentro bag is currently empty!</p>';
        totalSpan.innerText = "₹0";
        return;
    }

    let html = "";
    for (let i = 0; i < cart.length; i++) {
        const itemTotal = cart[i].price * cart[i].qty;
        html += `
            <div class="cart-item-row">
                <div style="flex:1;">
                    <strong>${cart[i].name}</strong>
                    <div style="font-size:13px; color:#666;">₹${cart[i].price} × ${cart[i].qty} = <b>₹${itemTotal}</b></div>
                </div>
                <div style="display:flex; align-items:center; gap:6px; background:#f3e8ff; padding:4px 8px; border-radius:8px;">
                    <button onclick="changeQty(${i}, -1)" style="border:none; background:#713B4B; color:#fff; width:22px; height:22px; border-radius:5px; font-weight:bold; cursor:pointer;">-</button>
                    <span style="font-weight:bold; min-width:16px; text-align:center;">${cart[i].qty}</span>
                    <button onclick="changeQty(${i}, 1)" style="border:none; background:#713B4B; color:#fff; width:22px; height:22px; border-radius:5px; font-weight:bold; cursor:pointer;">+</button>
                </div>
            </div>`;
    }
    listDiv.innerHTML = html;
    totalSpan.innerText = "₹" + totalBill;
}


function toggleCartDrawer() {
    document.getElementById('cartDrawer').classList.toggle('open');
}

function searchItem() {
    const q = document.getElementById('searchInput').value.toLowerCase().trim();
    const modal = document.getElementById('searchModal');
    if (q.length < 2) { closeAllPopups(); return; }
    const idx = allItems.findIndex(p => p.name.toLowerCase().includes(q) || p.cat.includes(q));
    if (idx !== -1) {
        const p = allItems[idx];
        document.getElementById('modalTime').innerText = "⚡ " + p.time;
        document.getElementById('modalTitle').innerText = p.name;
        document.getElementById('modalVisual').innerHTML = `<img src="${p.img}" alt="${p.name}" style="height:155px; width:155px; object-fit:contain;" onerror="this.outerHTML='<div style=font-size:80px>${p.icon}</div>'">`;
        document.getElementById('modalWeight').innerText = p.weight;
        document.getElementById('modalPrice').innerText = "₹" + p.price;
        document.getElementById('modalAddBtn').onclick = function () { addToCart(idx, this); };
        modal.classList.add('open');
        document.getElementById('backdrop').classList.add('show');
    }
}

function closeSearchModal() {
    closeAllPopups();
    document.getElementById('searchInput').value = "";
}

// --- पिनकोड डालते ही अपने आप शहर और एरिया चुनने वाला स्मार्ट फंक्शन ---
async function autoDetectCity() {
    const pin = document.getElementById('custPin').value.trim();
    const cityInput = document.getElementById('custCity');

    if (pin.length === 6 && /^[0-9]{6}$/.test(pin)) {
        cityInput.value = "Detecting city...";

        // 1. पहले लोकल पिनकोड चेक करें (तुरंत बिना रुके)
        const localPins = {
            "824111": "Amba, Aurangabad (Bihar)",
            "824101": "Aurangabad, Bihar",
            "822101": "Daltonganj, Palamu",
            "800001": "Patna, Bihar",
            "823001": "Gaya, Bihar"
        };

        if (localPins[pin]) {
            cityInput.value = localPins[pin];
            return;
        }

        // 2. भारत के किसी भी अन्य पिनकोड के लिए लाइव India Post API से शहर निकालें
        try {
            const res = await fetch("https://" + "api.postalpincode.in/pincode/" + pin);

            const data = await res.json();
            if (data[0].Status === "Success") {
                const postOffice = data[0].PostOffice[0];
                cityInput.value = `${postOffice.Block || postOffice.Name}, ${postOffice.District}`;
            } else {
                cityInput.value = "";
                cityInput.placeholder = "Enter City Manually";
            }
        } catch (err) {
            cityInput.value = "";
            cityInput.placeholder = "Enter City Manually";
        }
    }
}
// === Zentro डिलीवरी नियम (भविष्य में यहीं से बदलें) ===
const MIN_ORDER_AMOUNT = 50; // ₹50 से कम ऑर्डर नहीं होगा (बराबर या ज़्यादा पर होगा)
const ONLY_ALLOWED_STATES = true; // पूरे भारत में डिलीवरी खोलने के लिए इसे false कर दें
// बिहार के सभी पिनकोड 80 से 85 के बीच शुरू होते हैं (800001 - 855117)
// बाद में दूसरे राज्य जोड़ने के लिए इसी लिस्ट में कॉमा लगाकर उनके शुरुआती 2 अंक जोड़ें
const ALLOWED_PIN_PREFIXES = ["80", "81", "82", "83", "84", "85"];

function isDeliverablePin(pin) {
    const cleanPin = String(pin || "").trim();
    if (!/^[0-9]{6}$/.test(cleanPin)) return false;
    if (!ONLY_ALLOWED_STATES) return true;
    return ALLOWED_PIN_PREFIXES.some(function (prefix) {
        return cleanPin.startsWith(prefix);
    });
}

function openAddressForm() {
    if (cart.length === 0) {
        alert("Please add some items to your bag first! 🛒");
        return;
    }
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].qty;
    }
        let checkTotal = 0;
    for (let i = 0; i < cart.length; i++) {
        checkTotal += cart[i].price * cart[i].qty;
    }
    if (checkTotal < MIN_ORDER_AMOUNT) {
        alert("Minimum order ₹" + MIN_ORDER_AMOUNT + " ka hona chahiye! Abhi aapka bill ₹" + checkTotal + " hai.");
        return;
    }

    document.getElementById('checkoutPayAmount').innerText = "₹" + total;
    document.getElementById('cartDrawer').classList.remove('open');
    const addrModal = document.getElementById('addressModal');
    addrModal.classList.add('open');
    addrModal.style.display = 'flex';
}

function closeAddressModal() {
    const addrModal = document.getElementById('addressModal');
    addrModal.classList.remove('open');
    addrModal.style.display = 'none';
}

function confirmOrder(event) {
    event.preventDefault();
    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const house = document.getElementById('custHouse').value;
    const city = document.getElementById('custCity').value;
    const pin = document.getElementById('custPin').value;
    const payMode = document.getElementById('payMode').value;

        if (!isDeliverablePin(pin)) {
        alert("Sorry! Abhi delivery sirf Bihar ke areas me available hai. Is pincode (" + pin + ") par deliver nahi ho payega.");
        return;
    }

    let orderCheckTotal = 0;
    for (let i = 0; i < cart.length; i++) {
        orderCheckTotal += cart[i].price * cart[i].qty;
    }
    if (orderCheckTotal < MIN_ORDER_AMOUNT) {
        alert("Minimum order ₹" + MIN_ORDER_AMOUNT + " ka hona chahiye! Abhi aapka bill ₹" + orderCheckTotal + " hai.");
        return;
    }
    
    let total = 0, itemCount = 0, itemsText = "";
    for (let i = 0; i < cart.length; i++) {
        const sub = cart[i].price * cart[i].qty;
        total += sub;
        itemCount += cart[i].qty;
        itemsText += (i + 1) + ". " + cart[i].name + " x " + cart[i].qty + " (Rs. " + sub + "), ";
    }

    const apiUrl = "https://" + "api." + "web3forms.com" + "/submit";
    fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
            access_key: "d40c26d3-aa73-4c8c-896e-0f92bd1a7c6f",
            subject: "New Zentro Order - Rs. " + total,
            Customer_Name: name,
            Mobile_Number: phone,
            Delivery_Address: house + ", " + city + " - " + pin,
            Payment_Mode: payMode,
            Ordered_Items: itemsText,
            Total_Bill: "Rs. " + total
        })
    });

    document.getElementById('addressModal').classList.remove('open');
    document.getElementById('addressModal').style.display = 'none';
    document.getElementById('cartDrawer').classList.remove('open');

    const receiptModal = document.getElementById('receiptModal');
    const receiptBox = document.getElementById('receiptContent');
    receiptBox.innerHTML = `
        <div style="font-size:60px; margin-bottom:6px;">🎉</div>
        <h2 style="color:#16a34a; margin:0 0 6px; font-size:24px;">Congratulations!</h2>
        <div style="background:#dcfce7; color:#15803d; font-weight:bold; padding:8px 14px; border-radius:20px; display:inline-block; font-size:13px; margin-bottom:12px;">
            ⚡ Order Confirmed! Arriving in 10 Minutes
        </div>
        <div class="receipt-details" style="text-align:left; background:#f9fafb; padding:12px; border-radius:12px; font-size:13px; line-height:1.6; border:1px solid #e5e7eb; margin-bottom:14px;">
            <div><strong>👤 Name:</strong> ${name} (${phone})</div>
            <div><strong>📍 Address:</strong> ${house}, ${city} - ${pin}</div>
            <div><strong>🛍️ Total Items:</strong> ${itemCount} Items</div>
            <div><strong>💳 Payment:</strong> ${payMode}</div>
            <div style="font-size:16px; margin-top:6px; color:#111;"><strong>💰 Total Bill: ₹${total}</strong></div>
        </div>
        <button class="confirm-order-btn" style="width:100%; padding:14px; background:#16a34a; color:#fff; border:none; border-radius:12px; font-size:16px; font-weight:bold; cursor:pointer;" onclick="closeReceipt()">Done ✓</button>
    `;
    receiptModal.classList.add('open');
    receiptModal.style.display = 'flex';

    cart = [];
    updateCartUI();
    document.getElementById('bagCount').innerText = "0";
    document.getElementById('bagCount').style.display = "none";
    document.getElementById('orderForm').reset();
}

function closeReceipt() {
    const recModal = document.getElementById('receiptModal');
    recModal.classList.remove('open');
    recModal.style.display = 'none';
}
window.addEventListener('DOMContentLoaded', showCategories);
showCategories();
function saveZentroUser(userObj) {
    try {
        localStorage.setItem("zentroUser", JSON.stringify(userObj));
    } catch (e) {}
    const gate = document.getElementById("authGate");
    if (gate) gate.style.display = "none";
    prefillOrderCustomer(userObj);
}

function getZentroUser() {
    try {
        const raw = localStorage.getItem("zentroUser");
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function prefillOrderCustomer(user) {
    if (!user) return;
    const nameInput = document.getElementById("custName");
    const phoneInput = document.getElementById("custPhone");
    if (nameInput && !nameInput.value && user.name) nameInput.value = user.name;
    if (phoneInput && !phoneInput.value && user.phone) phoneInput.value = user.phone;
}

function handleManualSignup(event) {
    event.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const phone = document.getElementById("signupPhone").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    saveZentroUser({ method: "signup", name: name, phone: phone, email: email });
}

function decodeJwtPayload(token) {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonText = decodeURIComponent(
        atob(base64)
            .split("")
            .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
            .join("")
    );
    return JSON.parse(jsonText);
}

function handleGoogleLogin(response) {
    if (!response || !response.credential) return;
    const profile = decodeJwtPayload(response.credential);
    saveZentroUser({
        method: "google",
        name: profile.name || "",
        email: profile.email || "",
        phone: ""
    });
}

window.addEventListener("DOMContentLoaded", function () {
    const existingUser = getZentroUser();
    const gate = document.getElementById("authGate");
    if (existingUser) {
        if (gate) gate.style.display = "none";
        prefillOrderCustomer(existingUser);
    } else if (gate) {
        gate.style.display = "flex";
    }
});
let deferredInstallPrompt = null;

function isZentroStandalone() {
    return (
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true
    );
}

window.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("installZentroBtn");
    if (btn && isZentroStandalone()) {
        btn.style.display = "none";
    }
});

window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("installZentroBtn");
    if (btn && !isZentroStandalone()) {
        btn.style.display = "inline-block";
    }
});

async function installZentroApp() {
    const btn = document.getElementById("installZentroBtn");
    if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        if (choice && choice.outcome === "accepted" && btn) {
            btn.style.display = "none";
        }
        return;
    }
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (isIOS) {
        alert("Safari me neeche Share button dabayein, phir 'Add to Home Screen' chunein.");
    } else {
        alert("Chrome ke upar 3 dot (⋮) menu dabayein, phir 'Install app' ya 'Add to Home screen' chunein.");
    }
}

window.addEventListener("appinstalled", function () {
    const btn = document.getElementById("installZentroBtn");
    if (btn) btn.style.display = "none";
});

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
        regs.forEach(function (reg) {
            reg.unregister();
        });
    }).catch(function () {});
}
function setupZentroHeaderAndProfile() {
    if (document.getElementById("zentroSettingsBtn")) return;

    const searchInput = document.querySelector(
        'input[placeholder*="Search" i], input[type="search"], header input, nav input'
    );
    let headerRow = document.querySelector("header ul, nav ul, header, nav");

    if (searchInput) {
        let p = searchInput.parentElement;
        while (p && p !== document.body) {
            const txt = (p.innerText || "").toLowerCase();
            if (txt.includes("zentro")) {
                headerRow = p;
                break;
            }
            p = p.parentElement;
        }
    }

    if (!headerRow) return;

    headerRow.classList.add("zentro-header-flex");

    if (!document.getElementById("zentroResponsiveHeaderStyle")) {
        const st = document.createElement("style");
        st.id = "zentroResponsiveHeaderStyle";
        st.textContent =
            ".zentro-header-flex {" +
            "  display: flex !important;" +
            "  align-items: center !important;" +
            "  justify-content: space-between !important;" +
            "  gap: 10px !important;" +
            "  position: relative !important;" +
            "  box-sizing: border-box !important;" +
            "  width: 100% !important;" +
            "  padding: 10px 14px !important;" +
            "  flex-wrap: nowrap !important;" +
            "}" +
            ".zentro-header-search {" +
            "  flex: 1 1 auto !important;" +
            "  max-width: 460px !important;" +
            "  margin: 0 auto !important;" +
            "}" +
            ".zentro-header-settings {" +
            "  flex: 0 0 auto !important;" +
            "  margin-left: auto !important;" +
            "  list-style: none !important;" +
            "}" +
            "@media (max-width: 640px) {" +
            "  .zentro-header-flex {" +
            "    flex-wrap: wrap !important;" +
            "    padding: 10px 12px !important;" +
            "    row-gap: 8px !important;" +
            "  }" +
            "  .zentro-header-search {" +
            "    order: 3 !important;" +
            "    flex: 1 1 100% !important;" +
            "    width: 100% !important;" +
            "    max-width: 100% !important;" +
            "    margin: 2px 0 0 0 !important;" +
            "  }" +
            "  .zentro-header-settings {" +
            "    order: 2 !important;" +
            "    margin-left: auto !important;" +
            "  }" +
            "}";
        document.head.appendChild(st);
    }

    if (searchInput) {
        let searchBox = searchInput;
        while (searchBox.parentElement && searchBox.parentElement !== headerRow) {
            searchBox = searchBox.parentElement;
        }
        searchBox.classList.add("zentro-header-search");
    }

    const tag = headerRow.tagName === "UL" ? "li" : "div";
    const settingsWrap = document.createElement(tag);
    settingsWrap.className = "zentro-header-settings";
    settingsWrap.innerHTML =
        '<button id="zentroSettingsBtn" type="button" onclick="openZentroProfile()" title="Account & Settings" ' +
        'style="width:38px; height:38px; border-radius:50%; border:1px solid rgba(255,255,255,0.45); ' +
        'background:rgba(255,255,255,0.18); color:#ffffff; font-size:18px; display:inline-flex; ' +
        'align-items:center; justify-content:center; cursor:pointer;">⚙️</button>';
    headerRow.appendChild(settingsWrap);
}

function getStoredZentroUser() {
    try {
        return JSON.parse(localStorage.getItem("zentroUser") || "{}");
    } catch (e) {
        return {};
    }
}

function openZentroProfile() {
    const user = getStoredZentroUser();
    document.getElementById("zpEmail").value = user.email || "";
    document.getElementById("zpName").value = user.name || "";
    document.getElementById("zpPhone").value = user.phone || "";
    document.getElementById("zpAddress").value = user.address || "";
    document.getElementById("zentroProfileModal").style.display = "flex";
}

function closeZentroProfile() {
    document.getElementById("zentroProfileModal").style.display = "none";
}

function saveZentroProfile() {
    const phone = document.getElementById("zpPhone").value.trim();
    if (phone && !/^[0-9]{10}$/.test(phone)) {
        alert("Kripya sahi 10-digit mobile number dalein.");
        return;
    }
    const oldUser = getStoredZentroUser();
    const updatedUser = {
        method: oldUser.method || "signup",
        email: oldUser.email || "",
        name: document.getElementById("zpName").value.trim(),
        phone: phone,
        address: document.getElementById("zpAddress").value.trim()
    };
    try {
        localStorage.setItem("zentroUser", JSON.stringify(updatedUser));
    } catch (e) {}
    if (typeof prefillOrderCustomer === "function") {
        prefillOrderCustomer(updatedUser);
    }
    alert("Aapki details save ho gayi hain!");
    closeZentroProfile();
}

function logoutZentroProfile() {
    try {
        localStorage.removeItem("zentroUser");
    } catch (e) {}
    location.reload();
}
(function attachMyOrdersButton() {
    function injectBtn() {
        const modal = document.getElementById("zentroProfileModal");
        if (!modal || document.getElementById("zentroMyOrdersBtn")) return;
        const card = modal.querySelector("div");
        if (!card) return;

        const btn = document.createElement("button");
        btn.id = "zentroMyOrdersBtn";
        btn.type = "button";
        btn.onclick = openZentroOrders;
        btn.textContent = "My Orders & Delivery Status";
        btn.style.cssText =
            "width:100%; padding:10px; border:1.5px solid #713B4B; border-radius:10px; " +
            "background:#fff5f7; color:#713B4B; font-size:13px; font-weight:700; " +
            "cursor:pointer; margin-bottom:8px;";

        const buttons = card.querySelectorAll("button");
        const lastBtn = buttons[buttons.length - 1];
        if (lastBtn) {
            card.insertBefore(btn, lastBtn);
        } else {
            card.appendChild(btn);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", injectBtn);
    } else {
        injectBtn();
    }
})();

function getStoredZentroOrders() {
    try {
        return JSON.parse(localStorage.getItem("zentroOrders") || "[]");
    } catch (e) {
        return [];
    }
}
let _lastZentroCartSnapshot = [];

function snapshotZentroCart() {
    try {
        if (typeof cart !== "undefined" && Array.isArray(cart) && cart.length > 0) {
            _lastZentroCartSnapshot = cart.map(function (c) {
                return {
                    name: c.name || c.title || "Item",
                    price: Number(c.price || 0),
                    qty: Number(c.qty || c.quantity || 1)
                };
            });
        }
    } catch (e) {}
}

setInterval(snapshotZentroCart, 800);

function parseOrderPayload(body) {
    const out = {};
    if (!body) return out;
    if (typeof body === "string") {
        try {
            return JSON.parse(body);
        } catch (e) {
            const params = new URLSearchParams(body);
            params.forEach(function (v, k) {
                out[k] = v;
            });
            return out;
        }
    }
    if (typeof FormData !== "undefined" && body instanceof FormData) {
        body.forEach(function (v, k) {
            out[k] = v;
        });
    }
    return out;
}

function recordZentroOrder(payload) {
    try {
        snapshotZentroCart();
        const itemsCopy = _lastZentroCartSnapshot.slice();
        const total = itemsCopy.reduce(function (sum, item) {
            return sum + Number(item.price || 0) * Number(item.qty || 1);
        }, 0);

        const order = {
            id: "ZNT-" + String(Date.now()).slice(-6),
            createdAt: Date.now(),
            items: itemsCopy,
            total: total,
            address: payload.Address || payload.address || "",
            pin: payload.Pincode || payload.pincode || payload.pin || "",
            payMode: payload.Payment_Mode || payload.payMode || "COD"
        };

        const list = getStoredZentroOrders();
        list.unshift(order);
        localStorage.setItem("zentroOrders", JSON.stringify(list.slice(0, 15)));
    } catch (e) {}
}

(function hookOrderSubmissions() {
    if (window._zentroOrderFetchHookedV2 || typeof window.fetch !== "function") return;
    window._zentroOrderFetchHookedV2 = true;
    const origFetch = window.fetch.bind(window);

    window.fetch = function (input, init) {
        try {
            const url = typeof input === "string" ? input : (input && input.url) || "";
            if (url.indexOf("web3forms") !== -1 && init && init.body) {
                const data = parseOrderPayload(init.body);
                const subj = String(data.subject || "");
                if (subj.indexOf("New Zentro Login") === -1) {
                    recordZentroOrder(data);
                }
            }
        } catch (e) {}
        return origFetch(input, init);
    };
})();

function getEstimatedOrderProgress(createdAt) {
    const mins = Math.max(0, Math.floor((Date.now() - createdAt) / 60000));
    const etaLeft = Math.max(5, 35 - mins);
    if (mins < 2) {
        return { step: 1, label: "Order Placed (Confirmation pending)", eta: "Lagbhag " + etaLeft + " min me delivery" };
    }
    if (mins < 12) {
        return { step: 2, label: "Order Confirmed & Packing", eta: "Lagbhag " + etaLeft + " min me delivery" };
    }
    if (mins < 35) {
        return { step: 3, label: "Out for Delivery", eta: "Lagbhag " + etaLeft + " min me pahunch jayega" };
    }
    return { step: 4, label: "Expected Delivered", eta: "Delivery samay poora ho chuka hai" };
}

function openZentroOrders() {
    if (typeof closeZentroProfile === "function") {
        closeZentroProfile();
    }
    const container = document.getElementById("zentroOrdersList");
    const orders = getStoredZentroOrders();

    if (!orders.length) {
        container.innerHTML =
            '<p style="text-align:center; color:#6b7280; font-size:14px; padding:18px 0;">Abhi tak koi order nahi mila. Order confirm karte hi yahan saari detail aur delivery status dikhega.</p>';
    } else {
        container.innerHTML = orders
            .map(function (order) {
                const prog = getEstimatedOrderProgress(order.createdAt);
                const itemsHtml = order.items.length
                    ? order.items
                          .map(function (it) {
                              return (
                                  '<div style="display:flex; justify-content:space-between; font-size:13px; margin:3px 0;">' +
                                  "<span>" + it.name + " × " + it.qty + "</span>" +
                                  "<strong>₹" + it.price * it.qty + "</strong>" +
                                  "</div>"
                              );
                          })
                          .join("")
                    : '<div style="font-size:13px; color:#6b7280;">Order details saved</div>';

                const steps = ["Placed", "Confirmed", "On the way", "Delivered"]
                    .map(function (name, i) {
                        const active = i + 1 <= prog.step;
                        return (
                            '<span style="flex:1; text-align:center; font-size:10px; font-weight:700; padding:5px 2px; border-radius:6px; ' +
                            "background:" + (active ? "#713B4B" : "#f3f4f6") + "; " +
                            "color:" + (active ? "#ffffff" : "#9ca3af") + ';">' +
                            name +
                            "</span>"
                        );
                    })
                    .join("");

                const areaQuery = encodeURIComponent(
                    ((order.address || "") + " " + (order.pin || "Bihar") + " India").trim()
                );
                const mapSrc = "https://" + "maps." + "google" + ".com/maps?q=" + areaQuery + "&z=14&output=embed";

                return (
                    '<div style="border:1px solid #e5e7eb; border-radius:14px; padding:12px; margin-bottom:12px; background:#fafafa;">' +
                    '<div style="display:flex; justify-content:space-between; font-size:12px; color:#6b7280; margin-bottom:6px;">' +
                    '<strong style="color:#111827;">' + order.id + "</strong>" +
                    "<span>" + new Date(order.createdAt).toLocaleString("en-IN") + "</span>" +
                    "</div>" +
                    '<div style="display:flex; gap:4px; margin-bottom:8px;">' + steps + "</div>" +
                    '<div style="font-size:12px; font-weight:700; color:#713B4B;">' + prog.label + "</div>" +
                    '<div style="font-size:12px; color:#374151; margin-bottom:8px;">Estimated time: ' + prog.eta + "</div>" +
                    '<div style="border-top:1px dashed #d1d5db; border-bottom:1px dashed #d1d5db; padding:6px 0; margin-bottom:8px;">' +
                    itemsHtml +
                    '<div style="display:flex; justify-content:space-between; font-size:13px; margin-top:6px; color:#111827;">' +
                    "<strong>Total (" + order.payMode + ")</strong><strong>₹" + order.total + "</strong>" +
                    "</div></div>" +
                    '<iframe title="Delivery Area Map" src="' + mapSrc + '" style="width:100%; height:135px; border:0; border-radius:10px;" loading="lazy"></iframe>' +
                    "</div>"
                );
            })
            .join("");
    }

    document.getElementById("zentroOrdersModal").style.display = "flex";
}

function closeZentroOrders() {
    document.getElementById("zentroOrdersModal").style.display = "none";
}
(function pinZentroSettingsCorner() {
    function mountBtn() {
        var old = document.getElementById("zentroSettingsBtn");
        if (old && old.parentElement && old.parentElement.classList.contains("zentro-header-settings")) {
            old.parentElement.remove();
        }
        if (document.getElementById("zentroSettingsBtn")) return;

        var btn = document.createElement("button");
        btn.id = "zentroSettingsBtn";
        btn.type = "button";
        btn.title = "Account & Settings";
        btn.setAttribute("aria-label", "Account and Settings");
        btn.textContent = "⚙️";
        btn.onclick = function () {
            if (typeof openZentroProfile === "function") {
                openZentroProfile();
            }
        };
        btn.style.cssText =
            "position:fixed !important; top:10px !important; right:12px !important; " +
            "z-index:9995 !important; width:38px !important; height:38px !important; " +
            "border-radius:50% !important; border:1px solid rgba(255,255,255,0.55) !important; " +
            "background:#713B4B !important; color:#ffffff !important; font-size:18px !important; " +
            "display:inline-flex !important; align-items:center !important; justify-content:center !important; " +
            "box-shadow:0 4px 12px rgba(0,0,0,0.22) !important; cursor:pointer !important; margin:0 !important; padding:0 !important;";
        document.body.appendChild(btn);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountBtn);
    } else {
        mountBtn();
    }
})();
(function pinZentroSettingsCorner() {
    function mountBtn() {
        var old = document.getElementById("zentroSettingsBtn");
        if (old && old.parentElement && old.parentElement.classList.contains("zentro-header-settings")) {
            old.parentElement.remove();
        }
        if (document.getElementById("zentroSettingsBtn")) return;

        var btn = document.createElement("button");
        btn.id = "zentroSettingsBtn";
        btn.type = "button";
        btn.title = "Account & Settings";
        btn.setAttribute("aria-label", "Account and Settings");
        btn.textContent = "⚙️";
        btn.onclick = function () {
            if (typeof openZentroProfile === "function") {
                openZentroProfile();
            }
        };
        btn.style.cssText =
            "position:fixed !important; top:10px !important; right:12px !important; " +
            "z-index:9995 !important; width:38px !important; height:38px !important; " +
            "border-radius:50% !important; border:1px solid rgba(255,255,255,0.55) !important; " +
            "background:#713B4B !important; color:#ffffff !important; font-size:18px !important; " +
            "display:inline-flex !important; align-items:center !important; justify-content:center !important; " +
            "box-shadow:0 4px 12px rgba(0,0,0,0.22) !important; cursor:pointer !important; margin:0 !important; padding:0 !important;";
        document.body.appendChild(btn);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountBtn);
    } else {
        mountBtn();
    }
})();
(function centerZentroSearchBar() {
    if (document.getElementById("zentroSearchCenterFix")) return;
    var st = document.createElement("style");
    st.id = "zentroSearchCenterFix";
    st.textContent =
        "header input, nav input, input[placeholder*='Search' i] {" +
        "  width: 100% !important;" +
        "  max-width: 480px !important;" +
        "  margin-left: auto !important;" +
        "  margin-right: auto !important;" +
        "  display: block !important;" +
        "  box-sizing: border-box !important;" +
        "}" +
        "header, nav {" +
        "  padding-right: 60px !important;" +
        "  box-sizing: border-box !important;" +
        "}" +
        "@media (max-width: 640px) {" +
        "  header input, nav input, input[placeholder*='Search' i] {" +
        "    max-width: calc(100vw - 76px) !important;" +
        "    margin-left: 0 !important;" +
        "    margin-right: auto !important;" +
        "  }" +
        "}";
    document.head.appendChild(st);
})();
(function fullWidthZentroHeaderFix() {
    if (document.getElementById("zentroHeaderFullEdge")) return;
    var st = document.createElement("style");
    st.id = "zentroHeaderFullEdge";
    st.textContent =
        "html, body {" +
        "  margin: 0 !important;" +
        "  padding: 0 !important;" +
        "  overflow-x: hidden !important;" +
        "}" +
        "header, nav {" +
        "  width: 100% !important;" +
        "  max-width: 100% !important;" +
        "  margin-left: 0 !important;" +
        "  margin-right: 0 !important;" +
        "  left: 0 !important;" +
        "  right: 0 !important;" +
        "  padding-right: 64px !important;" +
        "  box-sizing: border-box !important;" +
        "}";
    document.head.appendChild(st);
})();






