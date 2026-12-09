const menu_container = document.getElementById("menu-container")

async function loadMenu() {
    try {
        const response = await fetch("data.json");
        const menuData = await response.json();

        displayMenu(menuData);
    } catch (error) {
        console.error("Error loding menu:", error);
        menu_container.textContent = "Unable to load menu.";
    }
}

function displayMenu(menuData) {
    menu_container.innerHTML = "";

    for(let category in menuData) {
        const categoryTitle = document.createElement("h3")
        categoryTitle.textContext = category;

        menu_container.appendChild(categoryTitle);
        menuData[category].forEach(item => {
            const menuItem = document.createElement("div");
            menuItem.classList.add("pos-menu-item");

            menuItem.innerHTML = `
                <h4>${item.name}</h4>
                <p>${item.details}</p>
                <p>₱${Number(item.price).toFixed(2)}</p>
                <button>Add</button>
            `;
            menu_container.appendChild(menuItem);
        });
    }
}

loadMenu();