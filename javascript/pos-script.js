let currentOrder = [];
let menuData = {};

const menu_container = document.getElementById("menu-container")

async function loadMenu() {
    try {
        const response = await fetch("data.json");
        menuData = await response.json();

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
        categoryTitle.textContent = category;

        menu_container.appendChild(categoryTitle);
        menuData[category].forEach(item => {
            const menuItem = document.createElement("div");
            menuItem.classList.add("pos-menu-item");

            menuItem.innerHTML = `
                <h4>${item.name}</h4>
                <p>${item.details}</p>
                <p>₱${Number(item.price).toFixed(2)}</p>
                <button onclick="add_to_order(${item.id})">Add</button>
            `;
            menu_container.appendChild(menuItem);
        });
    }
}

function add_to_order(itemId) {
    let selectedItem = null;

    for (let category in menuData) {
        selectedItem = menuData[category].find(item => item.id === itemId);
        
        if (selectedItem) {
            break;
        }
    }

    let exixtingItem = currentOrder.find(item => item.id === itemId);

        if (exixtingItem) {
            exixtingItem.quantiy++;
        } else {
            currentOrder.push({
                ...selectedItem, quantiy: 1
            });
        }

    displayOrder();

}

function displayOrder () {
    const orderContainer = document.getElementById("order-container");
    const totalAmount = document.getElementById("total-amount");

    orderContainer.innerHTML = "";
    let total = 0;

    currentOrder.forEach(item => {
        let subtotal = item.price * item.quantiy;
        total += subtotal;

        orderContainer.innerHTML += `
            <div>
                <h4>${item.name}</h4>
                <p>₱${Number(item.price).toFixed(2)} x ${item.quantiy}</p>
                <div class="quanlity-controls">
                    <button onclick="changeQuantiy(${item.id}, -1)">-</button>
                    <span>${item.quantiy}</span>
                    <button onclick="changeQuantiy(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
                <p>Subtotal: ₱${subtotal.toFixed(2)}</p>
            </div>
        `;
    });
    
    totalAmount.textContent = total.toFixed(2);
}

function changeQuantiy(itemId, amount) {
    let selectedItem = currentOrder.find(item => item.id === itemId);

    if (selectedItem) {
        selectedItem.quantiy += amount;

        if (selectedItem.quantiy <= 0) {
            removeItem(itemId);
            return;
        }
    }
    displayOrder();
}

function removeItem(itemId) {
    currentOrder = currentOrder.filter(item => item.id !== itemId);
    displayOrder();
}



loadMenu();