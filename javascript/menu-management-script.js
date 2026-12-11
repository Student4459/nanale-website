let menuData = {};

async function loadMenu() {
    menuData = JSON.parse(localStorage.getItem(menuData));

    if (!menuData) {
        const respose = await fetch("data.json");
        menuData = await respose.json();
    }
    
}

function displayMenu() {
    const container = document.getElementById("menu-container");
    container.innerHTML = "";

    for (let category in menuData) {
        container.innerHTML += `<h3>${category}</h3>`;

        menuData[category].array.forEach(item => {
            container.innerHTML += `
            <div>
                <img src="${item.image}" width="100"
                <strong>${item.name}</strong>
                - ₱${Number(item.price).toFixed(2)}
                <button onclick="deleteItem(${item.id})">Delete</button>
            </div>`;
        });
    }
}

document.getElementById("menuForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const category = document.getElementById("category").value;
    const image = document.getElementById("image").file[0];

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
            details: Number(document.getElementById("details").value),
            image: reader.result
        });
        localStorage.setItem("menuData", JSON.stringify(menuData));
        document.getElementById("menuForm").reset();
        displayMenu();
    };
    reader.readAsDataURL(imageFile);
});