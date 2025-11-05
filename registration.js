document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const phonePattern = /^[0-9]+$/;

    if (!email.includes('@')) {
        alert('Please enter a valid email address.');
        return;
    }

    if (!phonePattern.test(phone)) {
        alert('Please enter a valid phone number.');
        return;
    }

    alert('Form submitted successfully!');
    window.location.href = 'login.html';
});
