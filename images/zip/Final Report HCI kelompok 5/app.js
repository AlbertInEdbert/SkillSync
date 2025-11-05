document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.getElementById('menu-icon');
    if (menuIcon) {
        menuIcon.addEventListener('click', function() {
            const navbar = document.querySelector('header .navbar');
            navbar.classList.toggle('active');
        });
    }
});
