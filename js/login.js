function login(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (email === 'user@teste.com' && senha === '1234') {
        window.location.href = 'menu.html';
    }
    else {
        alert('Login Inválido.');
    }
}