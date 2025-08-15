const products = [
    { 
        name: "Laptop", 
        price: 60000, 
        category: "electronics", 
        img: "images/laptop.jpg" 
    },
    { 
        name: "Dress", 
        price: 2500, 
        category: "clothing", 
        img: "images/shirt.jpg" 
    },
    { 
        name: "Smartphone", 
        price: 30000, 
        category: "electronics", 
        img: "images/smart.jpg" 
    },
    { 
        name: "Girls' Jeans", 
        price: 2000, 
        category: "clothing", 
        img: "images/jeans.jpg" 
    }
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");

function displayProducts(items) {
    productList.innerHTML = "";
    items.forEach(p => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");
        productDiv.innerHTML = `
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
        `;
        productList.appendChild(productDiv);
    });
}

function filterAndSort() {
    let filtered = products;

    // Filter by category
    if (categoryFilter.value !== "all") {
        filtered = filtered.filter(p => p.category === categoryFilter.value);
    }

    // Sort by price
    if (sortPrice.value === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortPrice.value === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
}

categoryFilter.addEventListener("change", filterAndSort);
sortPrice.addEventListener("change", filterAndSort);

// Initial display
displayProducts(products);
