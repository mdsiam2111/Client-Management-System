
// Get HTML Elements
const clientForm = document.getElementById("clientForm");
const clientList = document.getElementById("clientList");
const clientSearch = document.getElementById("clientSearch");

// Load Clients from Local Storage
let clients = JSON.parse(localStorage.getItem("clients")) || [];

// Save Clients
function saveClients() {
    localStorage.setItem("clients", JSON.stringify(clients));
}

// Update Dashboard
function updateDashboard() {
    document.getElementById("totalClients").innerText = clients.length;

    const active = clients.filter(
        client => client.status === "Active"
    ).length;

    const inactive = clients.filter(
        client => client.status === "Inactive"
    ).length;

    document.getElementById("activeClients").innerText = active;
    document.getElementById("inactiveClients").innerText = inactive;
}

// Display Clients
function displayClients(data = clients) {
    clientList.innerHTML = "";

    data.forEach(client => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${client.name}</td>
            <td>${client.email}</td>
            <td>${client.phone}</td>
            <td>${client.company}</td>
            <td>${client.status}</td>
            <td>
                <button class="edit-btn" onclick="editClient(${client.id})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteClient(${client.id})">
                    Delete
                </button>
            </td>
        `;

        clientList.appendChild(row);
    });

    updateDashboard();
}

// Add New Client
clientForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const company = document.getElementById("clientCompany").value.trim();
    const status = document.getElementById("clientStatus").value;

    const newClient = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        company: company,
        status: status
    };

    clients.push(newClient);

    saveClients();
    displayClients();

    clientForm.reset();

    alert("Client Added Successfully!");
});

// Delete Client
function deleteClient(id) {
    if (confirm("Are you sure you want to delete this client?")) {
        clients = clients.filter(client => client.id !== id);

        saveClients();
        displayClients();

        alert("Client Deleted Successfully!");
    }
}

// Edit Client
function editClient(id) {
    const client = clients.find(client => client.id === id);

    if (!client) return;

    const name = prompt("Enter Client Name:", client.name);
    if (name === null) return;

    const email = prompt("Enter Email:", client.email);
    if (email === null) return;

    const phone = prompt("Enter Phone:", client.phone);
    if (phone === null) return;

    const company = prompt("Enter Company:", client.company);
    if (company === null) return;

    const status = prompt("Enter Status (Active or Inactive):", client.status);
    if (status === null) return;

    if (
        !name.trim() ||
        !email.trim() ||
        !phone.trim() ||
        !company.trim() ||
        !["Active", "Inactive"].includes(status.trim())
    ) {
        alert("Please enter valid information.");
        return;
    }

    client.name = name.trim();
    client.email = email.trim();
    client.phone = phone.trim();
    client.company = company.trim();
    client.status = status.trim();

    saveClients();
    displayClients();

    alert("Client Updated Successfully!");
}

// Search Client
clientSearch.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchText) ||
        client.email.toLowerCase().includes(searchText) ||
        client.company.toLowerCase().includes(searchText)
    );

    displayClients(filteredClients);
});

// Show Saved Clients When Page Opens
displayClients();
