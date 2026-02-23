// =====================
// LOGIN FUNCTION
// =====================
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username && password) {
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Please enter username and password");
    }
});

// =====================
// DASHBOARD NAVIGATION
// =====================
function openDashboard() { window.location.href = "dashboard.html"; }
function openRequests() { window.location.href = "myrequests.html"; }
function openProfile() { window.location.href = "profile.html"; }
function logout() {
    if (confirm("Are you sure you want to logout?")) {
        window.location.href = "index.html";
    }
}
function goHome() { window.location.href = "dashboard.html"; }

// =====================
// DEPARTMENT & ICONS
// =====================
const icons = {
    Electricity: "⚡",
    Water: "💧",
    Gas: "🔥",
    Road: "🛣️"
};

window.addEventListener("DOMContentLoaded", () => {
    const dept = localStorage.getItem("department");
    const title = document.getElementById("deptTitle");
    if (dept && title) {
        title.innerText = (icons[dept] || "") + " " + dept + " Complaint";
    }
});

// =====================
// GO TO COMPLAINT PAGE
// =====================
function goToComplaint(dept) {
    localStorage.setItem("department", dept);
    window.location.href = "complaint.html";
}

// =====================
// COMPLAINT SUBMISSION (LOCAL + BACKEND)
// =====================
function submitRequest() {
    const dept = localStorage.getItem("department");
    const message = document.getElementById("message").value.trim();

    if (!message) {
        alert("Please describe your issue");
        return;
    }

    const newRequest = {
        department: dept,
        message: message,
        status: "submitted",
        date: new Date().toLocaleString()
    };

    // 1️⃣ Save in localStorage
    let requests = JSON.parse(localStorage.getItem("requests")) || [];
    requests.push(newRequest);
    localStorage.setItem("requests", JSON.stringify(requests));

    // 2️⃣ Send to backend (MongoDB)
    fetch("http://localhost:5000/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRequest)
    })
    .then(res => res.json())
    .then(data => {
        console.log("Saved in MongoDB:", data);
        // Save MongoDB _id in localStorage for updates
        newRequest._id = data._id;
        requests.push(newRequest);
        localStorage.setItem("requests", JSON.stringify(requests));

        alert("Complaint submitted successfully!");
        document.getElementById("message").value = "";
        window.location.href = "myrequests.html";
    })
    .catch(err => {
        console.error("MongoDB save error:", err);
        alert("Complaint saved locally, but failed to save in MongoDB.");
        document.getElementById("message").value = "";
        window.location.href = "myrequests.html";
    });
}

// =====================
// VOICE RECOGNITION
// =====================
function startVoice() {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Voice recognition not supported in this browser");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => { alert("Listening... Speak now 🎤"); };
    recognition.onresult = (event) => {
        const speechText = event.results[0][0].transcript;
        document.getElementById("message").value = speechText;
    };
    recognition.onerror = () => { alert("Voice recognition error"); };

    recognition.start();
}

// =====================
// LOAD MY REQUESTS PAGE
// =====================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("requestsList");
    if (!container) return;

    // Fetch complaints from backend
    fetch("http://localhost:5000/api/complaints")
        .then(res => res.json())
        .then(requests => {
            if (!requests || requests.length === 0) {
                container.innerHTML = "<p>No complaints submitted yet.</p>";
                return;
            }

            container.innerHTML = "";
            requests.forEach((r) => {
                container.innerHTML += `
                    <div class="request-card">
                        <div class="request-header">
                            <h3>${r.department} Complaint</h3>
                            <span class="status ${r.status}">
                                ${r.status.toUpperCase()}
                            </span>
                        </div>

                        <p>${r.message}</p>
                        <small>📅 ${r.date}</small>

                        <div class="progress-bar">
                            <div class="progress ${r.status === 'submitted' ? 'submitted' : r.status === 'progress' ? 'progressing' : 'resolved'}"></div>
                        </div>

                        ${r.status !== 'resolved' ? `<button onclick="markResolved('${r._id}')">Mark Resolved</button>` : ''}
                    </div>
                `;
            });
        })
        .catch(err => {
            console.error("Error fetching complaints:", err);
            container.innerHTML = "<p>Error loading complaints</p>";
        });
});

// =====================
// MARK REQUEST AS RESOLVED (LOCAL + BACKEND)
// =====================
function markResolved(id) {
    // Update backend
    fetch(`http://localhost:5000/api/complaints/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "resolved" })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Status updated in MongoDB:", data);
        alert("Complaint marked as resolved!");
        window.location.reload();
    })
    .catch(err => {
        console.error("Failed to update status:", err);
        alert("Failed to update status in MongoDB");
    });

    // Update localStorage too
    let requests = JSON.parse(localStorage.getItem("requests"));
    const index = requests.findIndex(r => r._id === id);
    if (index > -1) {
        requests[index].status = "resolved";
        localStorage.setItem("requests", JSON.stringify(requests));
    }
}
// POST: Add new complaint
app.post("/api/complaints", async (req, res) => {
    const newComplaint = new Complaint(req.body);
    const saved = await newComplaint.save();
    res.json(saved); // returns _id
});

// GET: Get all complaints
app.get("/api/complaints", async (req, res) => {
    const complaints = await Complaint.find({});
    res.json(complaints);
});

// PATCH: Update complaint status
app.patch("/api/complaints/:id", async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const updated = await Complaint.findByIdAndUpdate(id, { status }, { new: true });
    res.json(updated);
});
// Update progress bar visually before reload
const progressEl = document.querySelector(`#requestsList .request-card:nth-child(${index+1}) .progress`);
if (progressEl) {
    progressEl.classList.add('animate');
    progressEl.style.width = '100%';
}
// Go to Register Page
function goToRegister() {
    window.location.href = "register.html"; 
}
// Handle Login
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const storedUser = localStorage.getItem("username");
    const storedPass = localStorage.getItem("password");

    if(username === storedUser && password === storedPass){
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Username or Password");
    }
});