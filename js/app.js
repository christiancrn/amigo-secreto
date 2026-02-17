let amigos = [];// Declaração de um array vazio para armazenar os nomes dos amigos

function adicionar() {// Função para adicionar um amigo à lista de amigos
    let amigo = document.getElementById("nome-amigo");// Obtém o elemento de input onde o usuário digita o nome do amigo    
    if (amigo.value == '') {// Verifica se o campo de input está vazio
        alert('Digite o nome do amigo!');// Exibe um alerta caso o campo de input esteja vazio
        return;// Encerra a função para evitar adicionar um amigo sem nome
    }

    if (amigos.includes(amigo.value)) {// Verifica se o nome do amigo já está na lista de amigos
        alert('Amigo já adicionado!');// Exibe um alerta caso o nome do amigo já esteja na lista de amigos
        return;// Encerra a função para evitar adicionar um amigo duplicado
    }

    let lista = document.getElementById('lista-amigos');// Obtém o elemento onde a lista de amigos será exibida
    amigos.push(amigo.value);// Adiciona o nome do amigo ao array de amigos
    if (lista.textContent == '') {// Verifica se a lista de amigos está vazia para adicionar o primeiro amigo sem vírgula
        lista.textContent = amigo.value;// Adiciona o nome do amigo à lista de amigos no elemento de exibição
    } else {    
    lista.textContent = lista.textContent + ', ' + amigo.value; // Adiciona o nome do amigo à lista de amigos no elemento de exibição, separando os nomes por vírgula
    }
    amigo.value = '';// Limpa o campo de input após adicionar o amigo

}    

function sortear() {// Função para realizar o sorteio dos amigos
    if (amigos.length < 4) {// Verifica se há pelo menos 4 amigos para sortear
        alert('Adicione pelo menos 4 amigos para sortear!');// Exibe um alerta caso haja menos de 4 amigos
        return;// Encerra a função para evitar o sorteio
    }

   embaralha(amigos);// Embaralha a lista de amigos para garantir um sorteio aleatório
  let sorteio = document.getElementById('lista-sorteio');// 

for (let i = 0; i < amigos.length; i++) {// Itera sobre a lista de amigos para criar as combinações do sorteio  

    if (i == amigos.length - 1) {// Verifica se é o último amigo da lista para criar a combinação com o primeiro amigo
        sorteio.innerHTML = sorteio.innerHTML + amigos[i] +' --> ' +amigos[0] + '<br/>';// Adiciona a combinação do último amigo com o primeiro amigo ao elemento de sorteio
    } else {
        sorteio.innerHTML = sorteio.innerHTML + amigos[i] +' --> ' +amigos[i + 1] + '<br/>';// Adiciona a combinação do amigo atual com o próximo amigo ao elemento de sorteio
    }
}
}

function embaralha (lista) {// Função para embaralhar a lista de amigos usando o algoritmo de Fisher-Yates
    for (let indice = lista.length; indice; indice--) {// Itera sobre a lista de amigos de trás para frente

        const indiceAleatorio = Math.floor(Math.random() * indice);// Gera um índice aleatório dentro do intervalo da lista de amigos

        // atribuição via destructuring
        [lista [indice - 1], lista[indiceAleatorio]] = // Troca os elementos da lista de amigos usando destructuring assignment para criar uma nova combinação aleatória    
        [lista[indiceAleatorio], lista[indice - 1]];// Realiza a troca dos elementos na lista de amigos
    
    }
}

function reiniciar() {// Função para reiniciar a lista de amigos e limpar as exibições
    amigos = [];// Limpa o array de amigos, reiniciando a lista
    document.getElementById('lista-amigos').innerHTML = '';// Limpa a exibição da lista de amigos
    document.getElementById('lista-sorteio').innerHTML = '';// Limpa a exibição do resultado do sorteio
}