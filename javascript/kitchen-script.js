const container = document.getElementById("order-container");

function displayOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    container.innerHTML = "";

    if (orders.innerHTML === 0) {
        container.textContent = "No orders yet.";
        return;
    }
    orders.forEach(order => {
        container.innerHTML += `
            <div class="order-card">
                <h3>Order #${order.orderNumber}</h3>
                <h4>Table ${order.table}</h4>

                ${order.item.map(item => `
                    <p>${item.name} x ${item.quantity}</p>
                `).join("")}

                <p><strong>Instructions:</strong> ${order.instructions || "None"}</p>
                <p><strong>Total:</strong> ${Number(order.total).toFixed(2)}</p>
                <p><strong>Status:</strong> ${order.status}</p>

                <button onclick="updateStatus(${order.orderNumber})">Update Status</button>
            </div>
        `;
    });
}

function updateStatus(orderNumber) {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const order = orders.find(item => item.orderNumber === orderNumber);

    if (!order) return;

    const statuses = ["New", "Preparing", "Ready", "Completed"];
    const currentIndex = statuses.indexOf(order.status);

    if (currentIndex < statuses.length - 1) {
        order.status = statuses[currentIndex + 1];
    }

    localStorage.setItem("orders", JSON.stringify(orders));
    displayOrders();
}

window.addEventListener("storage", displayOrders);

displayOrders();