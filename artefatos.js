/* ==========================================================
   ARTEFATOS — atalhos para as páginas de estudo feitas no Claude
   ----------------------------------------------------------
   Aparecem no Início, em "Estudos no Claude". Cada cartão abre o
   artefato em outra aba, onde o progresso e a correção funcionam.

   PARA ACRESCENTAR UM: copie uma linha da lista, troque o título,
   o detalhe, a sigla (até 3 letras) e o link. Salve e recarregue.
   Para tirar um, apague a linha dele. A ordem aqui é a da tela.
   ========================================================== */

const ARTEFATOS = [
    { titulo: 'Dutch Trainer', detalhe: 'Curso de holandês', sigla: 'NL', url: 'https://claude.ai/artifact/RRJwWEmfDvWp5f33FzHdji' },
    { titulo: 'History of Economic Thought', detalhe: 'Plataforma de estudo', sigla: 'HET', url: 'https://claude.ai/artifact/VhhS7nVr8pRaBF4KkXK8d4' },
    { titulo: 'Finance 1', detalhe: 'Plataforma de estudo', sigla: 'FIN', url: 'https://claude.ai/artifact/2YznRaYSGp8woatw3rRY3z' }
];

(() => {
    const lista = document.getElementById('artefatos-lista');
    if (!lista) return;

    const parte = (classe, texto) => {
        const el = document.createElement('span');
        el.className = classe;
        el.textContent = texto;
        return el;
    };

    ARTEFATOS.forEach(({ titulo, detalhe, sigla, url }) => {
        const cartao = document.createElement('a');
        cartao.className = 'gmail-card art-card';
        cartao.href = url;
        cartao.target = '_blank';
        cartao.rel = 'noopener noreferrer';

        const icone = parte('gmail-icon art-icone', sigla);
        icone.setAttribute('aria-hidden', 'true');

        const texto = parte('gmail-text', '');
        texto.append(parte('gmail-count', titulo), parte('gmail-label', detalhe));

        const seta = parte('gmail-go', '→');
        seta.setAttribute('aria-hidden', 'true');

        cartao.append(icone, texto, seta);
        lista.append(cartao);
    });
})();
