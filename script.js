// script.js - External JavaScript file

function sayHello() {
    const messages = [
        "Hello, World! 🌍",
        "Hi there! 👋",
        "Greetings from the web! ✨",
        "Hello again! 😊",
        "Welcome to JavaScript! 🚀"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("message").textContent = randomMessage;
}

// Run when the page loads
window.onload = function() {
    console.log("Hello, World! (from external script.js)");
    
    // Optional: Show a welcome message after 1 second
    setTimeout(() => {
        document.getElementById("message").textContent = "Page loaded successfully! 🎉";
    }, 1000);
};