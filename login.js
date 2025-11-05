document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    let isValid = true;

    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    const email = document.getElementById('email').value;
    if (!email.includes('@') || !email.includes('.')) {
        document.getElementById('email-error').textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    const password = document.getElementById('password').value;
    if (password.length < 6) {
        document.getElementById('password-error').textContent = 'Password must be at least 6 characters long.';
        isValid = false;
    }

    if (isValid) {
        alert('Login successful!');
        window.location.href = 'home.html';
    }

    return isValid;
});