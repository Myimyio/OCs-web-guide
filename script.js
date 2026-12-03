function Change(nome) {

    let abas = document.querySelectorAll(".aba");

    abas.forEach(function(aba) {
        aba.classList.remove("ativa");
    });

    document.getElementById(nome).classList.add("ativa");

}

Change("Me");


// ========================================
// ABA DESIGN INFO'S
// ========================================

// Dicionário: value do botão -> imagem, título e texto
var designDados = {
    "Eulália": {
        imagem: "design/eula.jpg",
        titulo: "Eulália, 19y",
        texto: "Amanuense subordinada de Tataendy, ascendida de ofício. \n \n Nascida na fronteira entre Mato Grosso do Sul e Paraguai, mudou-se durante a infância para a província paulista, onde alcançou a ascenção a partir de seus estudos. \n \n Hoje em dia, se arrepende de tudo que a levou até sua posição atual de trabalhadora sobrecarregada e explorada."
    },
    "Porã": {
        imagem: "design/pora.jpg",
        titulo: "Porã, 16yrs",
        texto: "Feirante, mercenário, preceptor. \n \n Originário de um povo indígena cuja única sobrevivente tinha sido sua mãe, que agora não tem mais contato. \n \n Sempre morou na província paulista metrópoles, e quando foi para uma área rural, passou a cuidar de uma garotinha com uma história semelhante à sua."
    },
    "Tataendy": {
        imagem: "design/tataendy.jpg",
        titulo: "Tataendy, ???y",
        texto: "Divindade de local, posto nascido a partir da presença. \n \n Divindade adorada pelas bençãos generosas oferecidas, com residência no norte paulista. Superior de Eulália, não se sabe se ele foi um nascido como divíno ou um ascendido que superou os limites do céu. \n \n Costuma sair muito e ser propositalmente inconveniente, e no entanto, generoso e alegre."
    },
    "Ari": {
        imagem: "design/ari.jpg",
        titulo: "Ari, 17y",
        texto: "Cuidador secundário do Altar de Entradas de Tataendy, ex-ostiário de templos, ascendido de ofício. \n \n Criado desde sempre na região norte paulista, sempre foi um fiel leal à Tataendy por influência de sua mãe doente, cuidou desde sua adolescência do templo que o falecimento de seus pais lhe deu. \n \n Inc´rivelmente gentil, costuma ser um pouco atrapalhado, apesar de dedicado à sua melhora."
    },
    "Yandara": {
        imagem: "design/yandara.jpg",
        titulo: "Yandara, 11y",
        texto: "Feirante, ambulante vendedora de especiarias. \n \n"
    },
    "Ximeno": {
        imagem: "design/ximeno.jpg",
        titulo: "Ximeno",
        texto: "Escreva aqui as informações do design do Ximeno."
    },
    "Tay": {
        imagem: "design/tay.jpg",
        titulo: "Tay",
        texto: "Escreva aqui as informações do design da Tay."
    }
};

var designImg = document.getElementById('designImg');
var designTexto = document.getElementById('designTexto');
var designTitulo = document.getElementById('designTitulo');
var designDescricao = document.getElementById('designDescricao');
var designBotoes = document.querySelectorAll('#designMenu button');

// Mostra o personagem escolhido: troca texto e imagem, com animação
function mostrarDesign(nome, comAnimacao) {
    var dados = designDados[nome];
    if (!dados) {
        return;
    }

    // Texto
    designTitulo.textContent = dados.titulo;
    designDescricao.textContent = dados.texto;

    // Reinicia a animação do texto
    designTexto.classList.remove('animar');
    designTexto.scrollTop = 0;
    void designTexto.offsetWidth;

    // Imagem
    designImg.classList.remove('animar');

    if (comAnimacao) {
        designTexto.classList.add('animar');

        designImg.onload = function () {
            void designImg.offsetWidth;
            designImg.classList.add('animar');
        };
    }

    designImg.src = dados.imagem;
}

// Mostra o personagem do botão que já começa selecionado
var inicial = document.querySelector('#designMenu button.selecionado');
if (inicial) {
    mostrarDesign(inicial.value, false);
}

// Troca tudo ao clicar em um botão
designBotoes.forEach(function (botao) {
    botao.addEventListener('click', function () {

        // Ignora se o botão já está aberto ou se não há dados para ele
        if (botao.classList.contains('selecionado') || !designDados[botao.value]) {
            return;
        }

        // Marca o botão clicado
        designBotoes.forEach(function (b) {
            b.classList.remove('selecionado');
        });
        botao.classList.add('selecionado');

        mostrarDesign(botao.value, true);
    });
});


// Degradê de rolagem na coluna de botões
var designMenu = document.getElementById('designMenu');
var designMenuWrap = document.getElementById('designMenuWrap');

function atualizarDegrade() {
    var temTopo = designMenu.scrollTop > 0;
    var temBase = designMenu.scrollTop + designMenu.clientHeight < designMenu.scrollHeight - 1;

    designMenuWrap.classList.toggle('tem-topo', temTopo);
    designMenuWrap.classList.toggle('tem-base', temBase);
}

// Atualiza ao rolar
designMenu.addEventListener('scroll', atualizarDegrade);

// Atualiza quando a aba abre ou a janela muda de tamanho
new ResizeObserver(atualizarDegrade).observe(designMenu);

atualizarDegrade();