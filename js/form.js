function initFormValidation() {
    const form = document.getElementById('contactForm');
    const message = document.getElementById('formMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const nome = form.nome.value.trim();
        const email = form.email.value.trim();
        const mensagem = form.mensagem.value.trim();

        if (!nome || !email || !mensagem) {
            message.textContent = "Preencha todos os campos!";
            message.style.color = "red";
            return;
        }

        if (!validateEmail(email)) {
            message.textContent = "Email inválido!";
            message.style.color = "red";
            return;
        }

        message.textContent = "Formulário enviado com sucesso!";
        message.style.color = "green";

        form.reset();
    });
}

function validateEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
}
