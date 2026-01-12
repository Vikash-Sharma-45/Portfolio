// Typing effect for hero title
const titleElement = document.getElementById('typing-title');
const titleText = 'Vikash Sharma';
let index = 0;

function typeWriter() {
    if (index < titleText.length) {
        titleElement.textContent += titleText.charAt(index);
        index++;
        setTimeout(typeWriter, 150); // Adjust speed here (150ms per character)
    }
}
typeWriter(); // Start typing on load

// Smooth scrolling for nav links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Scroll effects using Intersection Observer
const observerOptions = {
    threshold: 0.1, // Trigger when 10% of the element is visible
    rootMargin: '0px 0px -50px 0px' // Adjust for earlier trigger
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections with fade-in class
document.querySelectorAll('.fade-in').forEach(section => {
    observer.observe(section);
});

// Contact form handling (basic - logs to console; extend for backend)
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (name && email && message) {
        alert('Message sent! (In a real app, this would save to a database.)');
        // Here, you could send data to a Node/Express backend with MongoDB
        console.log({ name, email, message });
        this.reset();
    } else {
        alert('Please fill all fields.');
    }
});

// Enhanced particle movement (optional for more dynamism)
function animateParticles() {
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => {
        const randomX = Math.random() * 100 - 50; // Random horizontal movement
        const randomY = Math.random() * 100 - 50; // Random vertical movement
        particle.style.transform = `translate(${randomX}px, ${randomY}px)`;
    });
}
setInterval(animateParticles, 3000); // Animate every 3 seconds