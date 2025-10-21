document.addEventListener('DOMContentLoaded', function() {
    const nomeInput = document.getElementById('nomeInput');
    const adicionarBtn = document.getElementById('adicionarBtn');
    const listaNomes = document.getElementById('listaNomes');
    const limparListaBtn = document.getElementById('limparListaBtn');
    const qtdPosicoes = document.getElementById('qtdPosicoes');
    const sortearBtn = document.getElementById('sortearBtn');
    const resultado = document.getElementById('resultado');
    const nomeGirando = document.getElementById('nomeGirando');
    const listaClassificados = document.getElementById('listaClassificados');
    
    let nomes = [];
    let sorteioEmAndamento = false;
    
    // Função para adicionar nome à lista
    function adicionarNome() {
        const nome = nomeInput.value.trim();
        
        if (nome === '') {
            alert('Por favor, digite um nome válido!');
            return;
        }
        
        if (nomes.includes(nome.toLowerCase())) {
            alert('Este nome já foi adicionado!');
            return;
        }
        
        nomes.push(nome.toLowerCase());
        atualizarLista();
        nomeInput.value = '';
        nomeInput.focus();
        verificarSorteio();
    }
    
    // Função para atualizar a lista visualmente
    function atualizarLista() {
        listaNomes.innerHTML = '';
        
        nomes.forEach((nome, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${capitalizeFirst(nome)}</span>
                <button class="remover-btn" data-index="${index}">Remover</button>
            `;
            listaNomes.appendChild(li);
        });
        
        // Adicionar evento de clique aos botões de remover
        document.querySelectorAll('.remover-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                removerNome(index);
            });
        });
    }
    
    // Função para remover nome da lista
    function removerNome(index) {
        nomes.splice(index, 1);
        atualizarLista();
        verificarSorteio();
    }
    
    // Função para limpar toda a lista
    function limparLista() {
        if (nomes.length > 0 && confirm('Tem certeza que deseja limpar toda a lista?')) {
            nomes = [];
            atualizarLista();
            verificarSorteio();
            resultado.classList.add('hidden');
        }
    }
    
    // Função para verificar se pode habilitar o botão de sorteio
    function verificarSorteio() {
        sortearBtn.disabled = nomes.length < 2;
    }
    
    // Função para capitalizar primeira letra
    function capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    
    // Função especial de sorteio com pegadinha do ronaldinho
    function sortearOrdemEspecial(nomesArray) {
        if (nomesArray.length === 0) return [];
        
        const copiaNomes = [...nomesArray];
        const ronaldinhoIndex = copiaNomes.indexOf('ronaldinho');
        let ronaldinhoSeparado = null;
        
        // Separar o ronaldinho se ele existir
        if (ronaldinhoIndex !== -1) {
            ronaldinhoSeparado = copiaNomes.splice(ronaldinhoIndex, 1)[0];
        }
        
        // Embaralhar os nomes restantes
        const nomesEmbaralhados = embaralharArray(copiaNomes);
        
        // Se houver ronaldinho, decidir onde colocá-lo
        if (ronaldinhoSeparado !== null) {
            if (nomesEmbaralhados.length >= 2) {
                // Se houver 2 ou mais nomes além do ronaldinho, ele fica último ou penúltimo
                const posicao = Math.random() < 0.5 ? nomesEmbaralhados.length : nomesEmbaralhados.length - 1;
                nomesEmbaralhados.splice(posicao, 0, ronaldinhoSeparado);
            } else if (nomesEmbaralhados.length === 1) {
                // Se só houver um outro nome, ronaldinho fica último
                nomesEmbaralhados.push(ronaldinhoSeparado);
            } else {
                // Se só houver ronaldinho, ele é o único
                nomesEmbaralhados.push(ronaldinhoSeparado);
            }
        }
        
        return nomesEmbaralhados;
    }
    
    // Função para embaralhar array (Fisher-Yates)
    function embaralharArray(array) {
        const copia = [...array];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }
    
    // Função para obter medalha
    function getMedalha(posicao) {
        switch(posicao) {
            case 1: return '<span class="medalha ouro">🥇</span>';
            case 2: return '<span class="medalha prata">🥈</span>';
            case 3: return '<span class="medalha bronze">🥉</span>';
            default: return `<span class="posicao">${posicao}º</span>`;
        }
    }
    
    // Função para animar o sorteio
    async function animarSorteio() {
        sorteioEmAndamento = true;
        sortearBtn.disabled = true;
        resultado.classList.remove('hidden');
        listaClassificados.parentElement.style.display = 'none';
        listaClassificados.innerHTML = '';
        
        // Obter quantidade de posições a sortear
        const qtd = qtdPosicoes.value === 'todos' ? nomes.length : parseInt(qtdPosicoes.value);
        const qtdReal = Math.min(qtd, nomes.length);
        
        // Realizar sorteio especial
        const ordemSorteada = sortearOrdemEspecial([...nomes]);
        
        // Animação de rotação rápida
        const duracao = 2000; // 2 segundos
        const intervalo = 100; // mudar nome a cada 100ms
        const iteracoes = duracao / intervalo;
        
        for (let i = 0; i < iteracoes; i++) {
            // Mostrar nome aleatório da lista
            const indiceAleatorio = Math.floor(Math.random() * nomes.length);
            nomeGirando.textContent = capitalizeFirst(nomes[indiceAleatorio]);
            await aguardar(intervalo);
        }
        
        nomeGirando.textContent = '';
        listaClassificados.parentElement.style.display = 'block';
        
        // Mostrar os classificados um por um com animação
        for (let i = 0; i < qtdReal; i++) {
            const li = document.createElement('li');
            li.style.animationDelay = `${i * 0.2}s`;
            
            if (i < 3) {
                li.innerHTML = `
                    ${getMedalha(i + 1)}
                    <span class="nome-classificado">${capitalizeFirst(ordemSorteada[i])}</span>
                `;
            } else {
                li.innerHTML = `
                    <span class="posicao">${i + 1}º</span>
                    <span class="nome-classificado">${capitalizeFirst(ordemSorteada[i])}</span>
                `;
            }
            
            listaClassificados.appendChild(li);
            await aguardar(300);
        }
        
        sorteioEmAndamento = false;
        sortearBtn.disabled = false;
    }
    
    // Função para aguardar (helper para async/await)
    function aguardar(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    // Event listeners
    adicionarBtn.addEventListener('click', adicionarNome);
    
    nomeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            adicionarNome();
        }
    });
    
    limparListaBtn.addEventListener('click', limparLista);
    
    sortearBtn.addEventListener('click', function() {
        if (!sorteioEmAndamento && nomes.length >= 2) {
            animarSorteio();
        }
    });
    
    // Inicialização
    verificarSorteio();
    nomeInput.focus();
});