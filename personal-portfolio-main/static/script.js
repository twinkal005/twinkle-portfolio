
// Function for Know More button
function showMessage() {
    alert("Hello! Welcome to Sahil's Portfolio. Thank you for visiting my website!");
}

// Display a welcome message in the console
console.log("Welcome to Sahil's Personal Portfolio!");

// Show current year in console
const currentYear = new Date().getFullYear();
console.log("Current Year: " + currentYear);
function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = "Portfolio Contact Message";

    const body = `Name: ${name}
Email: ${email}

Message:
${message}`;

    const mailtoLink =
        `mailto:wakodikarsahil24@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
}