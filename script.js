/**
 * ARQUIVO JAVASCRIPT UNIFICADO
 * 1. Animação Fade-In (Intersection Observer)
 * 2. Sistema de Frases Motivacionais
 * 3. Controle de Interação do Logo
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ANIMAÇÃO FADE-IN ---
    // Faz os elementos surgirem suavemente ao rolar a página
    const fadeInElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Opcional: parar de observar após a animação ocorrer uma vez
                // observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.2 });

    fadeInElements.forEach(el => observer.observe(el));


    // --- 2. SORTEIO DE FRASES MOTIVACIONAIS ---
    const frasesMotivacionais = [
        "Acredite em si mesma e no poder que há dentro de você.",
        "Toda cura começa com o amor-próprio.",
        "Você é mais forte do que imagina e mais capaz do que acredita.",
        "Cada passo, por menor que seja, é progresso.",
        "Quando você se acolhe, o mundo se torna mais leve.",
        "Permita-se recomeçar, quantas vezes forem necessárias.",
        "A transformação começa no momento em que você se escuta.",
        "Sua vulnerabilidade é a sua maior força.",
        "O autoconhecimento é o caminho da libertação.",
        "Seja gentil consigo mesma, você está aprendendo.",
        "Confie no processo, mesmo quando não entender o caminho.",
        "A paz interior nasce da aceitação do que é.",
        "Você não precisa ser perfeita, só verdadeira.",
        "Respire fundo. Tudo o que é seu encontrará o caminho até você.",
        "Floresça onde a vida te plantar.",
        "Amar a si mesma é o primeiro passo para curar o mundo.",
        "Você é luz, mesmo nos dias nublados.",
        "A cada amanhecer, uma nova chance de ser feliz.",
        "O universo recompensa quem se permite crescer.",
        "Ouça sua intuição: ela é a voz da sua alma.",
        "Acalme o coração. Tudo acontece no tempo certo.",
        "A leveza vem quando você solta o que não controla.",
        "Ser forte é continuar mesmo quando o medo grita mais alto.",
        "Transforme dor em sabedoria, não em resistência.",
        "Sua jornada é única. Honre cada passo.",
        "Quando você muda por dentro, tudo muda por fora.",
        "Você é suficiente, exatamente como é.",
        "Nada floresce sem paciência e cuidado.",
        "Seja sua própria cura.",
        "O amor próprio é o solo onde nascem todas as virtudes.",
        "O que você busca também está te procurando.",
        "Não há cura sem coragem de olhar para dentro.",
        "Celebre suas pequenas vitórias, elas constroem grandes mudanças.",
        "A beleza da vida está em recomeçar sem medo.",
        "Permita-se sentir, pois sentir é viver de verdade.",
        "Agradeça mais, preocupe-se menos.",
        "Siga com fé, mesmo sem enxergar o caminho.",
        "Você é o lar onde a sua alma habita. Cuide bem dele.",
        "Liberte-se do que pesa para que possa voar.",
        "Nada é mais poderoso do que uma mente em paz.",
        "A cura acontece quando o amor encontra a dor.",
        "Você é feita de força, luz e recomeços.",
        "Não se apresse. Até as flores precisam do tempo certo para desabrochar.",
        "Acredite no poder da transformação interior.",
        "Sua energia atrai o que você acredita merecer.",
        "Tudo o que você enfrenta está te preparando para algo maior.",
        "O perdão é o remédio da alma cansada.",
        "Ser feliz é escolher ver beleza até nas imperfeições.",
        "Você é o milagre que estava esperando.",
        "Não existe cura sem amor por si mesma.",
        "Pare de se comparar. Sua jornada é só sua.",
        "Aprenda a se ouvir: sua alma sabe o caminho.",
        "Gratidão transforma o comum em extraordinário.",
        "Permita que o amor seja o seu guia.",
        "Você não é o que aconteceu com você. É o que escolhe se tornar.",
        "Tudo o que é verdadeiro floresce sem esforço.",
        "Ame-se o suficiente para não se contentar com menos do que merece.",
        "As respostas que você busca estão dentro de você.",
        "Solte o passado, ele não define o seu futuro.",
        "A fé é a ponte entre o que é e o que pode ser.",
        "Brilhe, mesmo quando ninguém estiver olhando.",
        "Você nasceu para ser luz, não sombra.",
        "A cura começa quando você decide parar de se ferir.",
        "Não existe erro, apenas aprendizado.",
        "Seja paciente com o seu processo. Tudo tem um tempo.",
        "Você é uma história linda em construção.",
        "Sinta orgulho de quem você está se tornando.",
        "Ame o seu processo tanto quanto o seu destino.",
        "Recomeçar é um ato de coragem e fé.",
        "O amor próprio é a base de todas as outras formas de amor.",
        "Você não precisa ter tudo sob controle para ter paz.",
        "Siga o seu coração, ele conhece o caminho da cura.",
        "A alma encontra descanso quando você se aceita por inteiro.",
        "Cada desafio é uma oportunidade de crescimento.",
        "Você não precisa provar nada, só ser você.",
        "A serenidade vem quando você escolhe confiar.",
        "Seja luz, mesmo nas sombras da dúvida.",
        "A autenticidade é a forma mais pura de liberdade.",
        "Não existe caminho errado quando se aprende com ele.",
        "Você é a sua melhor versão a cada novo dia.",
        "O amor cura tudo o que o medo tenta destruir.",
        "Aprenda a se acolher como acolheria quem ama.",
        "A vida te dá novas chances todos os dias.",
        "Sinta orgulho de ter chegado até aqui.",
        "Você é digna de tudo o que sonha.",
        "A energia que você emana cria o mundo ao seu redor.",
        "Nada é mais belo do que uma mulher em paz consigo mesma.",
        "A vida é mais leve quando vivida com propósito.",
        "Permita-se ser um trabalho em andamento.",
        "A cura não é linear, mas é possível.",
        "Ouça o silêncio, ele fala mais do que mil palavras.",
        "Seja a mulher que você precisava quando era menina.",
        "O amor próprio é o início da liberdade emocional.",
        "Tudo o que é verdadeiro traz paz.",
        "Você está exatamente onde precisa estar para evoluir.",
        "A gratidão abre portas que a dúvida fecha.",
        "Não tenha medo de brilhar — o mundo precisa da sua luz.",
        "A alma floresce quando você escolhe se amar.",
        "Você merece uma vida leve e com significado.",
        "Transforme-se com amor, não com pressa."
    ];

    function sortearNovaFrase() {
        const elementoFrase = document.getElementById("frase-do-dia");
        const elementoAutor = document.getElementById("autor-da-frase");

        if (!elementoFrase) return;

        // Efeito de transição suave
        elementoFrase.style.opacity = 0;

        setTimeout(() => {
            const indiceAleatorio = Math.floor(Math.random() * frasesMotivacionais.length);
            const fraseSorteada = frasesMotivacionais[indiceAleatorio];

            elementoFrase.textContent = `"${fraseSorteada}"`;
            if (elementoAutor) elementoAutor.textContent = "";

            elementoFrase.style.opacity = 1;
        }, 300);
    }

    // Inicializa a frase ao carregar
    sortearNovaFrase();

    // Evento para o link "Motive-se" no menu
    const linkMotiveSe = document.getElementById("link-motive-se");
    if (linkMotiveSe) {
        linkMotiveSe.addEventListener('click', () => {
            setTimeout(sortearNovaFrase, 400); // Delay para acompanhar o scroll
        });
    }


    // --- 3. EFEITO DO LOGO ---
    const logoElement = document.querySelector('.logo');
    if (logoElement) {
        logoElement.addEventListener('click', function (e) {
            e.preventDefault(); // Evita o comportamento de "pulo" do link
            this.classList.toggle('logo-grande');
        });
    }

});