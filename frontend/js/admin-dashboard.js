// ==========================================
// 1. GET ADMIN SESSION
// ==========================================

const token = sessionStorage.getItem("adminToken");

let adminUser = null;

try {
    adminUser = JSON.parse(
        sessionStorage.getItem("adminUser") || "null"
    );
} catch (error) {
    adminUser = null;
}


// ==========================================
// 2. GET HTML ELEMENTS
// ==========================================

const messagesContainer = document.getElementById("messagesContainer");
const totalMessages = document.getElementById("totalMessages");
const unreadMessages = document.getElementById("unreadMessages");
const adminName = document.getElementById("adminName");
const logoutButton = document.getElementById("logoutButton");


// ==========================================
// 3. HANDLE UNAUTHORIZED ACCESS
// ==========================================

function handleUnauthorized(response) {

    if (response.status === 401) {

        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminUser");

        window.location.replace("admin-login.html");

        return true;
    }

    return false;
}


// ==========================================
// 4. LOAD CONTACT MESSAGES
// ==========================================

async function loadMessages() {

    try {

        const response = await fetch(
            "http://https://sahil-portfolio-backend-0eu5.onrender.com/api/admin/dashboard/messages",
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (handleUnauthorized(response)) return;

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to load messages."
            );
        }

        totalMessages.textContent = data.total;

        const unread = data.messages.filter(
            message => !message.is_read
        ).length;

        unreadMessages.textContent = unread;

        messagesContainer.innerHTML = "";

        if (data.messages.length === 0) {

            messagesContainer.textContent = "No messages found.";

            return;
        }

        data.messages.forEach(message => {

            const card = document.createElement("div");

            card.className = "message-card";


            // Message Subject
            const title = document.createElement("h3");

            title.textContent = message.subject || "No Subject";


            // Sender Name
            const name = document.createElement("p");

            name.textContent = `Name: ${message.name}`;


            // Sender Email
            const email = document.createElement("p");

            email.textContent = `Email: ${message.email}`;


            // Message Content
            const content = document.createElement("p");

            content.textContent = `Message: ${message.message}`;


            // Message Status
            const status = document.createElement("p");

            status.textContent = message.is_read
                ? "Status: Read"
                : "Status: Unread";


            card.append(
                title,
                name,
                email,
                content,
                status
            );


            // Delete Message Button
            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-button";

            deleteButton.textContent = "Delete Message";

            deleteButton.addEventListener("click", () => {

                deleteMessage(message.id);

            });

            card.appendChild(deleteButton);


            // Mark As Read Button
            if (!message.is_read) {

                const readButton = document.createElement("button");

                readButton.className = "read-button";

                readButton.textContent = "Mark as Read";

                readButton.addEventListener("click", () => {

                    markAsRead(message.id);

                });

                card.appendChild(readButton);
            }


            messagesContainer.appendChild(card);

        });

    } catch (error) {

        messagesContainer.textContent = error.message;

        console.error("Load Messages Error:", error);

    }
}


// ==========================================
// 5. MARK MESSAGE AS READ
// ==========================================

async function markAsRead(id) {

    try {

        const response = await fetch(
            `http://https://sahil-portfolio-backend-0eu5.onrender.com/api/admin/dashboard/messages/${id}/read`,
            {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (handleUnauthorized(response)) return;

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.message || "Update failed."
            );

        }

        await loadMessages();

    } catch (error) {

        alert(error.message);

        console.error("Mark As Read Error:", error);

    }
}


// ==========================================
// 6. DELETE CONTACT MESSAGE
// ==========================================

async function deleteMessage(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {

        const response = await fetch(
            `http://https://sahil-portfolio-backend-0eu5.onrender.com/api/admin/dashboard/messages/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (handleUnauthorized(response)) return;

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.message || "Delete failed."
            );

        }

        await loadMessages();

    } catch (error) {

        alert(error.message);

        console.error("Delete Message Error:", error);

    }
}


// ==========================================
// 7. ADMIN LOGOUT
// ==========================================

if (logoutButton) {

    logoutButton.addEventListener("click", () => {

        sessionStorage.removeItem("adminToken");

        sessionStorage.removeItem("adminUser");

        window.location.replace("admin-login.html");

    });

}


// ==========================================
// 8. INITIALIZE ADMIN DASHBOARD
// ==========================================

async function initializeDashboard() {

    // Check Admin Login
    if (!token) {

        window.location.replace("admin-login.html");

        return;
    }


    // Display Admin Name
    if (adminName && adminUser) {

        adminName.textContent = adminUser.username;

    }


    // Load Messages
    await loadMessages();

}


// ==========================================
// 9. START DASHBOARD
// ==========================================

initializeDashboard();