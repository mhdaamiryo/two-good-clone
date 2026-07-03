// Get references to the button and the mobile menu container
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

// Add an event listener to the button
mobileMenuButton.addEventListener('click', () => {
    // Toggle the 'hidden' class to show/hide the menu entirely
    mobileMenu.classList.toggle('hidden');

    // Also toggle transform classes for the slide effect
    if (!mobileMenu.classList.contains('hidden')) {
        // If it's visible, ensure it slides into view
        mobileMenu.classList.remove('-translate-y-full');
        mobileMenu.classList.add('translate-y-0');
    } else {
        // If it's hidden, ensure it slides out
        mobileMenu.classList.remove('translate-y-0');
        mobileMenu.classList.add('-translate-y-full');
    }
});

// Update the copyright year dynamically
document.getElementById("year").innerHTML = new Date().getFullYear();