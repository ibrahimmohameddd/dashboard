// -RAW DATA (Simulate API Response) 
const rawOrders = [ 
{ 
id: 1, 
customer: { name: "Alice", address: { city: "New York" } }, 
items: [{ price: 200 }, { price: 350 }], 
status: "delivered", 
timestamp: 1672531200000, 
}, 
{ 
id: 2, 
customer: { name: "Bob" }, // Missing address 
items: [{ price: 50 }, { price: 10 }], 
status: "cancelled", 
timestamp: 1672617600000, 
}, 
{ 
id: 3, 
// Missing customer entirely 
items: [{ price: 600 }, { price: 200 }], 
status: "shipped", 
timestamp: 1672704000000, 
}, 
{ 
id: 4, 
customer: { name: "David", address: { city: "Los Angeles" } }, 
items: [{ price: 1000 }], 
status: "delivered", 
timestamp: 1672444800000, 
}, 
]; 


//1. DATA FETCHING
async function fetchOrders() { 
return new Promise((resolve) => {
    setTimeout(() => {
        resolve(rawOrders);
    }, 1000)
});
}

async function init() {
    const orders = await fetchOrders();

    //2. DATA TRANSFORMATION
    const cleanedOrders = orders.map(order => {
            const {id, customer, items, status, timestamp} = order;
            const name = customer?.name ?? "Guest";
            const city = customer?.address?.city ?? "Unknown";
            const total = items.reduce((total, item) => total +item.price, 0);
            const active = status === "delivered" || status === "shipped" ? true : false;
            const date = new Date(timestamp).toLocaleDateString("en-US", {year: "numeric",month: "short",day: "numeric"});
        return {id, name, city, total, active, timestamp, status, date};
    });


    renderData(cleanedOrders);

    // console.log("Cleaned Orders:", cleanedOrders);
    // console.log("High Value Orders:", highValueOrders);
    // console.log("Total Revenue:", totalRevenue);
    // console.log("Sorted Orders:", sortedOrders);
}

function renderData(cleanedOrders) {

    const total = document.getElementById("total");
    const highOrdersNum = document.getElementById("high-orders");
    const tableBody = document.querySelector("#orders-table tbody");
    const highOrders = document.getElementById("high-orders-section");
    
    const highValueOrders = cleanedOrders.filter(order => order.total > 500 && order.active);
    const totalRevenue = cleanedOrders.filter(order => order.status === "delivered").reduce((acc, order) => acc + order.total, 0);
    const sortedOrders = [...cleanedOrders].sort((a, b) => b.timestamp - a.timestamp);



    total.innerHTML = totalRevenue;
    highOrdersNum.innerHTML = `${highValueOrders.length} Orders`;
    
    sortedOrders.forEach(order => {
        let status = "";
        if(order.status === "delivered") {status = "status-delivered"}
        else if(order.status === "shipped") {status = "status-shipped"}
        else {status = "status-cancelled"};
        
        const row = document.createElement("tr");
        row.innerHTML = `
                <td>${order.id}</td>
                <td>${order.name}</td>
                <td>${order.city}</td>
                <td><span class="badge ${status}">${order.status}</span></td>
                <td>${order.total}</td>
                <td><span class="badge ${order.active ? "active-true" : "active-false"}">${order.active ? "Active" : "Inactive"}</span></td>
                <td>${order.date}</td>`
        tableBody.appendChild(row);
    })

    highValueOrders.forEach(order => {
        const card = document.createElement("div");
        card.classList.add("high-value-card");
        card.innerHTML = `
            <div class="card-header">
                    <span class="card-id">Order #${order.id}</span>
                    <span class="card-amount">$${order.total}</span>
                </div>
                <div class="card-details">
                    <div class="card-detail">
                        <span class="detail-label">Customer:</span>
                        <span class="detail-value">${order.name}</span>
                    </div>
                    <div class="card-detail">
                        <span class="detail-label">City:</span>
                        <span class="detail-value">${order.city}</span>
                    </div>
                    <div class="card-detail">
                        <span class="detail-label">Status:</span>
                        <span class="detail-value">${order.status}</span>
                    </div>
                    <div class="card-detail">
                        <span class="detail-label">Date:</span>
                        <span class="detail-value">${order.date}</span>
                </div>
            </div>
        `
        highOrders.appendChild(card);
    })
}

init();