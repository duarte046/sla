// Dados dinâmicos dos momentos marcantes da Copa do Mundo de 2022
const momentsData = [
    {
        title: "A Consagração do Craque",
        description: "Lionel Messi ergue a taça mais desejada do planeta, coroando uma carreira lendária com o topo do futebol mundial.",
        image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=600&auto=format&fit=crop"
    },
    {
        title: "A Defesa Milagrosa",
        description: "No último lance da prorrogação, Emiliano 'Dibu' Martínez salva o chute à queima-roupa de Kolo Muani, mantendo a Argentina viva.",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=600&auto=format&fit=crop"
    },
    {
        title: "A Batalha da Final",
        description: "Um empate eletrizante em 3 a 3 contra a França repleto de reviravoltas históricas, decidido apenas nos pênaltis (4 a 2).",
        image: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=600&auto=format&fit=crop"
    }
];

// Função para renderizar os cards de momentos dinamicamente na página
function renderMoments() {
    const gridContainer = document.getElementById('momentsGrid');
    
    if (!gridContainer) return;

    momentsData.forEach(moment => {
        const card = document.createElement('div');
        card.className = 'moment-card';
        
        card.innerHTML = `
            <img src="${moment.image}" alt="${moment.title}">
            <div class="moment-info">
                <h4>${moment.title}</h4>
                <p>${moment.description}</p>
            </div>
        `;
        
        gridContainer.appendChild(card);
    });
}

// Inicialização de scripts após o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
    renderMoments();
    console.log("CYBERPITCH // Sistema carregado com sucesso.");
});
