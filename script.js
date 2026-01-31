function showScreen(id) {
    document.querySelectorAll('.card, .card-caixa').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function login() {
    const user = document.getElementById('user-login').value;
    const pass = document.getElementById('pass-login').value;

    // Login padrão: admin / Senha: 123
    if (user.toLowerCase() === 'admin' && pass === '123') {
        document.getElementById('display-user').innerText = user.toUpperCase();
        showScreen('caixa-screen');
    } else {
        alert('Usuário ou senha incorretos! (Padrão: admin / 123)');
    }
}

function register() {
    alert('Acesso simulado com sucesso! Use admin / 123 para entrar.');
    showScreen('login-screen');
}

function calcular() {
    const v = (id) => {
        const val = document.getElementById(id).value;
        if (!val) return 0;
        // Permite somar valores usando o sinal de + no campo
        return val.split('+').reduce((a, b) => a + (parseFloat(b.replace(',', '.')) || 0), 0);
    };

    const total = v('f_dinheiro') + v('f_pix') + v('f_rec') + v('f_cred') + v('f_deb');
    document.getElementById('total-final').innerText = `R$ ${total.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
}