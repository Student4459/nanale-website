let currentOrder = [];
let menuData = {};

const menu_container = document.getElementById("menu-container")

async function loadMenu() {
    try {
        const savedMenu = localStorage.getItem("menuData");
        
        if (savedMenu) {
            menuData = JSON.parse(savedMenu);
        } else {
            const respose = await fetch("data.json");
            menuData = await respose.json();
        }
        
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
            if (item.available === false) return;
            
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

    let existingItem = currentOrder.find(item => item.id === itemId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            currentOrder.push({
                ...selectedItem, quantity: 1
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
        let subtotal = item.price * item.quantity;
        total += subtotal;

        orderContainer.innerHTML += `
            <div>
                <h4>${item.name}</h4>
                <p>₱${Number(item.price).toFixed(2)} x ${item.quantity}</p>
                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
                <p>Subtotal: ₱${subtotal.toFixed(2)}</p>
            </div>
        `;
    });
    
    totalAmount.textContent = total.toFixed(2);
}

loadMenu();

function changeQuantity(itemId, amount) {
    let selectedItem = currentOrder.find(item => item.id === itemId);

    if (selectedItem) {
        selectedItem.quantity += amount;

        if (selectedItem.quantity <= 0) {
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

const reviewButton = document.getElementById("review-order");
const reviewDialog = document.getElementById("review-dialog");
const reviewDetails = document.getElementById("review-details");

reviewButton.addEventListener("click", function() {
    if (currentOrder.length === 0) {
        alert("Please add items to your order first.");
        return;
    }
    const tableNumber = document.getElementById("tableNumber").value;
    const instructions = document.getElementById("instructions").value;

    if (!tableNumber || Number(tableNumber) < 1) {
        alert("Please enter a valid table number.");
        return;
    }
    reviewDetails.innerHTML = `
        <p><strong>Table:</strong> ${tableNumber}</p>
        <p><strong>Special Instructions:</strong> ${instructions || "None"}</p>
    `;
    let total = 0;

    currentOrder.forEach(item => {
        let subtotal = item.price * item.quantity;
        total += subtotal;

        reviewDetails.innerHTML += `
            <div>
                <p>${item.name} x ${item.quantity}</p>
                <p>${subtotal.toFixed(2)}</p>
            </div>
        `;
    });
    document.getElementById("review-total").textContent = total.toFixed(2);
    reviewDialog.showModal();

});

document.getElementById("cancel-review").addEventListener("click", function() {
    reviewDialog.close();
});

document.getElementById("confirm-order").addEventListener("click", function() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
        orderNumber: Date.now(),
        table: document.getElementById("tableNumber").value,
        instructions: document.getElementById("instructions").value,
        item: currentOrder,
        total: currentOrder.reduce((sum, item) => sum + item.price * item.quantity, 0),
        status: "New"
    };

    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));
    alert("Order submitted successfully!");

    currentOrder = [];
    displayOrder();

    document.getElementById("tableNumber").value = "";
    document.getElementById("instructions").value = "";
    reviewDialog.close();

});