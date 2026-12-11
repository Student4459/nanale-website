let menuData = {};
let editingCategory = null;
let editingIndex = null;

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

        menuData[category].forEach((item, index) => {
            container.innerHTML += `
            <div>
                <img src="${item.image}" width="100">
                <strong>${item.name}</strong>
                - ₱${Number(item.price).toFixed(2)}
                <button onclick="deleteItem(${item.id})">Delete</button>
                <button onclick="editItem('${category}', ${index})">Edit</button>
            </div>`;
        });
    }
}

function editItem(category, index) {
    const item = menuData[category][index];

    document.getElementById("name").value = item.name;
    document.getElementById("category").value = category;
    document.getElementById("details").value = item.details;
    document.getElementById("price").value = item.price;

    editingCategory = category;
    editingIndex = index;

    document.getElementById("submit-button").textContent = "Save Changes";
    document.getElementById("cancel-edit").hidden = false;

    window.scrollTo(0, 0);
}

function resetForm() {
    document.getElementById("menuForm").reset();
    editingCategory = null;
    editingIndex = null;

    document.getElementById("submit-button").textContent = "Add Item";
    document.getElementById("cancel-edit").hidden = true;
}

document.getElementById("cancel-edit").addEventListener("click", resetForm);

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

    if (editingCategory === null && !imageFile) {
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