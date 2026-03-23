let requestData = "";

function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "student" && pass === "123") {
        showSection("studentPanel");
    } else {
        alert("Invalid Login");
    }
}

function sendRequest() {
    let reason = document.getElementById("reason").value;
    requestData = reason;
    alert("Request Sent to Admin");
}

function forwardToParent() {
    if(requestData === "") {
        alert("No request");
        return;
    }
    document.getElementById("parentView").innerText = "Request: " + requestData;
    alert("Sent to Parent");
}

function approve() {
    alert("Parent Approved Request");
}

function reject() {
    alert("Parent Rejected Request");
}