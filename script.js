// Typing Effect for your Role
const textElement = document.getElementById("typing-text");
const textToType = "Student at St. Joseph College of Engineering";
let index = 0;

function typeWriter() {
    if (index < textToType.length) {
        textElement.innerHTML += textToType.charAt(index);
        index++;
        setTimeout(typeWriter, 100); // Speed of typing (lower is faster)
    }
}

// Start typing when the page loads
window.onload = typeWriter;

// Console greeting
console.log("Welcome to Mohnish's Portfolio! Built with HTML, CSS, and JS.");