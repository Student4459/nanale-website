function toggleMenu(menuId) {
    const menus = document.querySelectorAll(".submenu");
    const selectedMenus = document.getElementById(menuId);

    const isOpen = selectedMenus.classList.contains("active");

    menus.forEach(menu => {
        menu.classList.remove("active");
    });

    if (!isOpen) {
        selectedMenus.classList.add("active");
    }
}

async function loadMenu() {
    const savedMenu = localStorage.getItem("menuData");

    if (savedMenu) {
        displayMenu(JSON.parse(savedMenu));
    } else {
        const response = await fetch("data.json");
        const originalMenu = await response.json();

       displayMenu(originalMenu);
    }
}

function displayMenu(menuItems) {
    for (let category in menuItems) {
        const container = document.getElementById(category.toLowerCase());

        container.innerHTML = "";

        menuItems[category].forEach(item => {
            if (item.available === false) return;
            
            const itemDiv = document.createElement("div");
            itemDiv.classList.add("menu-item")

            itemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}">

                <div class="item-content">
                    <h3 class="item-name">${item.name}</h3>
                    <p class="item-details">${item.details}</p>
                    <p class="item-price">₱${item.price.toFixed(2)}</p>
                </div>
            `;

            container.appendChild(itemDiv);
        });
    }
}
loadMenu();