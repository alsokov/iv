const pages = {
    home: `
        <section>
          <h2>Quem Somos</h2>
          <p>Somos uma organização sem fins lucrativos que atua com ações sociais em comunidades carentes, promovendo educação, saúde e inclusão.</p>
          <img src="imagens/ong.jpg" alt="Imagem da ONG">
        </section>

        <section>
          <h2>Missão, Visão e Valores</h2>
          <ul>
            <li><strong>Missão:</strong> Ajudar quem mais precisa.</li>
            <li><strong>Visão:</strong> Um futuro com mais igualdade.</li>
            <li><strong>Valores:</strong> Solidariedade, transparência e respeito.</li>
          </ul>
        </section>

        <section>
          <h2>Contato</h2>
          <p>Email: contato@ongesperancaviva.org</p>
          <p>Telefone: (91) 99999-9999</p>
          <p>Endereço: Rua das Flores, 123 - Barcarena, PA</p>
        </section>
    `,
    projetos: `
        <section>
          <h2>Projetos</h2>
          <div id="project-list"></div>
        </section>
    `,
    cadastro: `
        <section>
          <h2>Cadastro</h2>
          <form id="contactForm">
            <label>Nome: <input type="text" name="nome" required></label><br>
            <label>Email: <input type="email" name="email" required></label><br>
            <label>Mensagem: <textarea name="mensagem" required></textarea></label><br>
            <button type="submit">Enviar</button>
          </form>
          <div id="formMessage"></div>
        </section>
    `
};

// Carregar a página selecionada
function loadPage(page) {
    const content = document.getElementById('content');
    content.innerHTML = pages[page];

    if (page === 'cadastro') {
        initFormValidation();
    }

    if (page === 'projetos') {
        loadProjects();
    }
}

// Template JS para projetos
function loadProjects() {
    const projects = [
        {nome: "Projeto A", descricao: "Descrição do Projeto A"},
        {nome: "Projeto B", descricao: "Descrição do Projeto B"},
        {nome: "Projeto C", descricao: "Descrição do Projeto C"}
    ];

    const list = document.getElementById('project-list');
    list.innerHTML = projects.map(p => `
        <div class="project-card">
            <h3>${p.nome}</h3>
            <p>${p.descricao}</p>
        </div>
    `).join('');
}

// Eventos de navegação
document.querySelectorAll('nav button').forEach(btn => {
    btn.addEventListener('click', () => {
        loadPage(btn.dataset.page);
    });
});
