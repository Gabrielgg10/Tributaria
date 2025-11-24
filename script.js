// ==========================================================================
// FUNÇÃO DE BUSCA E DESTAQUE
// ==========================================================================
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('search-form');
    const input = document.getElementById('search-input');
    const mainContent = document.querySelector('main');
    let originalContent = mainContent.innerHTML;

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const searchTerm = input.value.trim();

        mainContent.innerHTML = originalContent;
        originalContent = document.querySelector('main').innerHTML;

        if (searchTerm === '') { return; }

        const regex = new RegExp(`(${searchTerm})`, 'gi');
        let firstMatch = null;

        const treeWalker = document.createTreeWalker(mainContent, NodeFilter.SHOW_TEXT, null, false);
        let currentNode;
        while (currentNode = treeWalker.nextNode()) {
            if (currentNode.parentElement.tagName === 'SCRIPT' || currentNode.parentElement.tagName === 'STYLE') { continue; }
            
            const text = currentNode.nodeValue;
            if (regex.test(text)) {
                const newHTML = text.replace(regex, '<mark class="highlight">$1</mark>');
                const span = document.createElement('span');
                span.innerHTML = newHTML;
                
                if (!firstMatch) { firstMatch = span.querySelector('mark'); }
                
                currentNode.parentNode.replaceChild(span, currentNode);
            }
        }

        if (firstMatch) {
            firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });

    // ==========================================================================
    // ANIMAÇÃO AO ROLAR A PÁGINA (INTERSECTION OBSERVER)
    // ==========================================================================
    const elementosAnimados = document.querySelectorAll('.animar');

    const observer = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observer.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elementosAnimados.forEach(el => {
        observer.observe(el);
    });
});
