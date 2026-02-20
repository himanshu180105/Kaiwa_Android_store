// ===== PHONE DATA (NO IMAGES) =====
const phones = [
    {
        name: "Samsung Galaxy S24",
        brand: "Samsung",
        price: 79999,
        desc: "Flagship phone with powerful processor and AMOLED display."
    },
    {
        name: "OnePlus 12",
        brand: "OnePlus",
        price: 64999,
        desc: "Smooth performance with fast charging support."
    },
    {
        name: "Xiaomi 14",
        brand: "Xiaomi",
        price: 69999,
        desc: "Premium camera and high performance device."
    },
    {
        name: "Realme GT 6",
        brand: "Realme",
        price: 40999,
        desc: "Gaming phone with fast processor and battery."
    },
    {
        name: "Vivo V30",
        brand: "Vivo",
        price: 33999,
        desc: "Stylish design with excellent camera quality."
    },
    {
        name: "Oppo Reno 11",
        brand: "Oppo",
        price: 29999,
        desc: "Slim design with smooth performance."
    },
    {
        name: "Moto Edge 50",
        brand: "Motorola",
        price: 29999,
        desc: "Clean Android experience with strong build."
    },
    {
        name: "Google Pixel 8",
        brand: "Google",
        price: 75999,
        desc: "Best Android camera with pure Android OS."
    }
];

// ===== LOAD PRODUCTS =====
function loadProducts() {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    phones.forEach(phone => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${phone.name}</h3>
            <p><strong>Brand:</strong> ${phone.brand}</p>
            <p><strong>Price:</strong> ₹${phone.price.toLocaleString()}</p>
            <p class="desc">${phone.desc}</p>
            <button onclick="buyNow('${phone.name}')">Buy Now</button>
        `;

        container.appendChild(card);
    });
}

// ===== BUY FUNCTION =====
function buyNow(phone) {
    alert("Thank you for purchasing " + phone);
}

// ===== THEME TOGGLE =====
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

// ===== SECTION SWITCH =====
function showSection(sectionId) {
    let sections = document.querySelectorAll(".section");
    sections.forEach(section => {
        section.classList.remove("active");
    });
    document.getElementById(sectionId).classList.add("active");
}

// Auto load
loadProducts();