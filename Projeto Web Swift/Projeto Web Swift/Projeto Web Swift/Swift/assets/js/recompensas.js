document.addEventListener('DOMContentLoaded', function () {
    // --- Seleciona os elementos da página com os novos IDs ---
    const displayPontos = document.getElementById('totalPontos');
    const modal = document.getElementById('confirmModal');
    const btnConfirmar = document.getElementById('btnConfirmar');
    const listaResgates = document.getElementById('listaResgates');
    
    // Objeto para guardar os dados do item clicado
    let itemParaResgate = {};

    // --- Prepara o modal com os dados do card clicado ---
    modal.addEventListener('show.bs.modal', function (event) {
        const botao = event.relatedTarget;
        const card = botao.closest('.reward-card');
        
        const nome = card.querySelector('.card-title').textContent;
        const textoPontos = card.querySelector('.points-value').textContent;
        const custo = parseInt(card.dataset.custo, 10);

        // Guarda os dados no objeto
        itemParaResgate = { nome, custo };
        
        // Atualiza o texto do modal
        modal.querySelector('#nomeItemModal').textContent = nome;
        modal.querySelector('#pontosItemModal').textContent = textoPontos;
    });

    // --- Executa o resgate ao clicar em "Confirmar" ---
    btnConfirmar.addEventListener('click', function() {
        // Pega o total de pontos do usuário
        let pontosUsuario = parseInt(displayPontos.textContent.replace('.', ''), 10);
        
        // Verifica se tem pontos suficientes
        if (pontosUsuario >= itemParaResgate.custo) {
            // Subtrai os pontos
            pontosUsuario -= itemParaResgate.custo;
            
            // Atualiza o total de pontos na tela
            displayPontos.textContent = pontosUsuario.toLocaleString('pt-BR');
            
            // Adiciona o item na lista de resgates recentes
            adicionarNaLista(itemParaResgate.nome, itemParaResgate.custo);
            
            alert(`Recompensa "${itemParaResgate.nome}" resgatada com sucesso!`);
        } else {
            // Exibe um erro se não tiver pontos
            alert('Erro: Pontos insuficientes para resgatar esta recompensa.');
        }
        
        // Fecha o modal
        const modalInstance = bootstrap.Modal.getInstance(modal);
        modalInstance.hide();
    });

    // --- Função que cria e adiciona um novo item na lista de resgates ---
    function adicionarNaLista(nome, custo) {
        const novoItem = document.createElement('div');
        novoItem.className = 'recent-item';
        
        const hoje = new Date();
        const dataFormatada = hoje.toLocaleDateString('pt-BR');
        
        novoItem.innerHTML = `
            <div>
                <p class="fw-bold mb-0">${nome}</p>
                <span class="text-muted small">${dataFormatada}</span>
            </div>
            <div class="text-end">
                <span class="fw-bold text-danger">-${custo} pts</span>
                <span class="badge bg-success-subtle text-success-emphasis rounded-pill">Usado</span>
            </div>
        `;
        
        // Adiciona o novo item no topo da lista
        listaResgates.prepend(novoItem);
    }
});