function showRecommendations() {
    const recommendations = document.getElementById("recommendations");

    recommendations.innerHTML = `
        <h3>🤖 AI Recommendations</h3>
        <p>⚠️ Facility A: Medicine X has low stock.</p>
        <p>✅ Facility B: Medicine X has surplus stock.</p>
        <p>💡 Recommendation: Consider transferring Medicine X from Facility B to Facility A after authorised checks.</p>
        <p>📦 Check expiry dates before redistribution.</p>
    `;
}
function addMedicine() {
    const name = document.getElementById("medicineName").value.trim();
    const facility = document.getElementById("facilityName").value.trim();
    const stock = Number(document.getElementById("stockQuantity").value);
    const expiryDate = document.getElementById("expiryDate").value;

    if (!name || !facility || !expiryDate ||
        document.getElementById("stockQuantity").value === "" ||
        stock < 0) {
        alert("Please enter valid details!");
        return;
    }

    const table = document.getElementById("medicineTable");
    const row = table.insertRow();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiry = new Date(expiryDate + "T00:00:00");
    const daysLeft = Math.ceil(
        (expiry - today) / (1000 * 60 * 60 * 24)
    );

    const stockStatus = stock <= 10 ? "Low Stock" : "Available";

    let expiryStatus;

    if (daysLeft < 0) {
        expiryStatus = "Expired";
    } else if (daysLeft <= 30) {
        expiryStatus = "Expiring Soon";
    } else {
        expiryStatus = "Safe";
    }

    row.insertCell(0).innerText = name;
    row.insertCell(1).innerText = facility;
    row.insertCell(2).innerText = stock;
    row.insertCell(3).innerText = stockStatus;
    row.insertCell(4).innerText = expiryDate;
    const alertCell = row.insertCell(5);
alertCell.innerText = expiryStatus;
if (daysLeft < 0) {
    alertCell.className = "expired";
} else if (daysLeft <= 30) {
    alertCell.className = "expiring-soon";
} else {
    alertCell.className = "safe";
};
  
    document.getElementById("medicineName").value = "";
    document.getElementById("facilityName").value = "";
    document.getElementById("stockQuantity").value = "";
    document.getElementById("expiryDate").value = "";

    alert("Medicine added successfully!");
}
function sendChatMessage() {
    const input = document.getElementById("chatInput");
    const chatBox = document.getElementById("chatBox");

    const message = input.value.trim().toLowerCase();

    if (message === "") {
        alert("Please enter a message!");
        return;
    }

    // Display user message
    const userMessage = document.createElement("p");
    userMessage.innerText = "👤 You: " + input.value;
    chatBox.appendChild(userMessage);

    let reply = "";

    if (message.includes("low stock")) {
        reply = "⚠️ Please check medicines with low stock.";
    }
    else if (message.includes("expiry")) {
        reply = "💊 Please check the expiry dates of medicines.";
    }
    else if (message.includes("hello") || message.includes("hi")) {
        reply = "Hello! Welcome to RxRadar. How can I help you?";
    }
    else if (message.includes("stock")) {
        reply = "You can check medicine availability in the Medicine Inventory Records.";
    }
    else if (message.includes("help")) {
        reply = "I can help you with medicine stock, availability and expiry alerts.";
    }
    else {
        reply = "Sorry! I couldn't understand. Ask me about medicine stock or expiry.";
    }

    // Display chatbot reply
    const botMessage = document.createElement("p");
    botMessage.innerText = "🤖 RxRadar: " + reply;
    chatBox.appendChild(botMessage);

    input.value = "";
}