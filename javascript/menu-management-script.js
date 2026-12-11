let menuData = {};

async function loadMenu() {
    const respose = await fetch("data.json");
    menuData = await respose.json();

    const savedMenu = JSON.parse(localStorage.getItem("menuData")) || {};

    for (let category in savedMenu) {
        const key = category.toLowerCase();

        if (!menuData[key]) menuData[key] = [];

        savedMenu[category].forEach(item => {
            if (!menuData[key].some(existing => existing.id === item.id)) {
                menuData[key].push(item);
            }
        });
    }
    localStorage.setItem("menuData", JSON.stringify(menuData));
    displayMenu();
}

function displayMenu() {
    const container = document.getElementById("menu-container");
    container.innerHTML = "";

    for (let category in menuData) {
        container.innerHTML += `<h3>${category}</h3>`;

        menuData[category].forEach(item => {
            container.innerHTML += `
            <div>
                <img src="${item.image}" width="100">
                <strong>${item.name}</strong>
                - ₱${Number(item.price).toFixed(2)}
                <button onclick="deleteItem(${item.id})">Delete</button>
            </div>`;
        });
    }
}

function deleteItem(itemId) {
    for (let category in menuData) {
        menuData[category] = menuData[category].filter(
            item => String(item.id) !== String(itemId)
        );
    }
    localStorage.setItem("menuData", JSON.stringify(menuData));
    displayMenu();
}

document.getElementById("menuForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const category = document.getElementById("category").value;
    const imageFile = document.getElementById("image").files[0];

    if (!imageFile) {
        alert("Please select an image.")
        return;
    }
    const reader = new FileReader();
    reader.onload = function() {
        if (!menuData[category]) menuData[category] = [];

        menuData[category].push({
            id: Date.now(),
            name: document.getElementById("name").value,
            details: document.getElementById("details").value,
            price: Number(document.getElementById("price").value),
            image: reader.result
        });
        localStorage.setItem("menuData", JSON.stringify(menuData));
        document.getElementById("menuForm").reset();
        displayMenu();
        alert("Item added!")
    };
    reader.readAsDataURL(imageFile);
});

loadMenu();