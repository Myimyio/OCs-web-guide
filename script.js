function Change(nome) {

    let abas = document.querySelectorAll(".aba");

    abas.forEach(function(aba) {
        aba.classList.remove("ativa");
    });

    document.getElementById(nome).classList.add("ativa");

}

Change("Me");


// ========================================
// ABAS COM PAINEL (AU'S E DESIGN INFO'S)
// ========================================

// Um dicionário por aba. A chave de fora é o id da <section>,
// e a chave de dentro é o value do botão.
var painelDados = {

    // ----------------------------------------
    // AU'S
    // ----------------------------------------
    "Universes": {
        "Middle School": {
            imagem: "middle-school.jpg",
            titulo: "Middle School — The Last Time I Saw You",
            texto:
                "Eulália, a quiet and inwardly shy girl, discovers her extroverted side during a trip to a relative's countryside home. \n\n She had moved away to finish the final years of high school at Instituto Santa Amália, where she attends on a scholarship in exchange for working as the library caretaker. \n \n However, during the nights spent organizing the shelves, she meets a particularly strange boy, one who feels so familiar that he touches her soul more deeply than anything else in her life ever has."
                
                
                "Eulália, uma garota quieta e internamente tímida encontra sua alma extrovertida durante uma viagem à casa de interior de um familiar. \n \n Havia se mudado para terminar os últimos anos do seu ensino médio no Instituto Santa Amália, onde participa como bolsista o caro de cuidadora da biblioteca. \n \n Mas, durante as noites em que arruma as prateleiras, ela conheçe um garoto particularmente estranho e tão familiar que atingiu sua alma mais profundamente do que qualquer acontecimento em sua vida."
        },
        "CEO": {
            imagem: "ceo.jpg",
            titulo: "CEO — Sometimes, The Fate Is Unjust",
            texto: "After many years, Eulália had become someone her former self would hardly recognize, yet someone who had now taken deep root within her very being. \n \n She inherited her grandfather's company instead of her mother, following the deaths of both, and buried her heart alongside their coffins, seven feet beneath the ground. \n \n Porã, a shadow long forgotten, reappears before her, but no longer in her heart as he once did."
        },
    },

    // ----------------------------------------
    // DESIGN INFO'S
    // ----------------------------------------
    "DesignInfos": {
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
            texto: "Cuidador secundário do Altar de Entradas de Tataendy, ex-ostiário de templos, ascendido de ofício. \n \n Criado desde sempre na região norte paulista, sempre foi um fiel leal à Tataendy por influência de sua mãe doente, cuidou desde sua adolescência do templo que o falecimento de seus pais lhe deu. \n \n Incrivelmente gentil, costuma ser um pouco atrapalhado, apesar de dedicado à sua melhora."
        },
        "Yandara": {
            imagem: "design/yandara.jpg",
            titulo: "Yandara, 11y",
            texto: "Feirante, ambulante vendedora de especiarias. \n \n Uma garotinha que morava em uma pequena cidade rural, vende algumas especiarías durante as feiras que acontecem, para os visitantes e mais comumente para as casas de pasto. \n \n Em uma encrenca que se meteu, acabou sendo salva por um traunsente que descobriu ser um visitante, Porã. Com isso, acabou sendo cuidada pelo jovem."
        },
        "Ximeno": {
            imagem: "design/ximeno.jpg",
            titulo: "Ximeno",
            texto: "Tecedora de seda."
        },
        "Tay": {
            imagem: "design/tay.jpg",
            titulo: "Tay",
            texto: "Escreva aqui as informações do design da Tay."
        }
    }

};


// Liga todos os comportamentos de um painel (uma aba)
function iniciarPainel(secao) {

    var dadosDaAba = painelDados[secao.id];
    if (!dadosDaAba) {
        return;
    }

    var menu = secao.querySelector('.painel-menu');
    var menuWrap = secao.querySelector('.painel-menu-wrap');
    var texto = secao.querySelector('.painel-texto');
    var titulo = secao.querySelector('.painel-titulo');
    var descricao = secao.querySelector('.painel-descricao');
    var imagem = secao.querySelector('.painel-img');
    var botoes = secao.querySelectorAll('.painel-menu button');

    // Mostra o item escolhido: troca texto e imagem, com animação
    function mostrar(nome, comAnimacao) {
        var dados = dadosDaAba[nome];
        if (!dados) {
            return;
        }

        // Texto
        titulo.textContent = dados.titulo;
        descricao.textContent = dados.texto;

        // Reinicia a animação do texto
        texto.classList.remove('animar');
        texto.scrollTop = 0;
        void texto.offsetWidth;

        // Imagem
        imagem.classList.remove('animar');

        if (comAnimacao) {
            texto.classList.add('animar');

            imagem.onload = function () {
                void imagem.offsetWidth;
                imagem.classList.add('animar');
            };
        }

        imagem.src = dados.imagem;
    }

    // Mostra o item do botão que já começa selecionado
    var inicial = secao.querySelector('.painel-menu button.selecionado');
    if (inicial) {
        mostrar(inicial.value, false);
    }

    // Troca tudo ao clicar em um botão
    botoes.forEach(function (botao) {
        botao.addEventListener('click', function () {

            // Ignora se já está aberto ou se não há dados para ele
            if (botao.classList.contains('selecionado') || !dadosDaAba[botao.value]) {
                return;
            }

            botoes.forEach(function (b) {
                b.classList.remove('selecionado');
            });
            botao.classList.add('selecionado');

            mostrar(botao.value, true);
        });
    });

    // Degradê de rolagem na coluna de botões
    function atualizarDegrade() {
        var temTopo = menu.scrollTop > 0;
        var temBase = menu.scrollTop + menu.clientHeight < menu.scrollHeight - 1;

        menuWrap.classList.toggle('tem-topo', temTopo);
        menuWrap.classList.toggle('tem-base', temBase);
    }

    menu.addEventListener('scroll', atualizarDegrade);

    // Atualiza quando a aba abre ou a janela muda de tamanho
    new ResizeObserver(atualizarDegrade).observe(menu);

    atualizarDegrade();
}

// Inicia todas as abas que têm a classe aba-painel
document.querySelectorAll('.aba-painel').forEach(iniciarPainel);
