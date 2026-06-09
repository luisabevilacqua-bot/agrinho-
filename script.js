document.getElementById('formulario-agua').addEventListener('submit', function(event) {
    // Evita que a página recarregue ao enviar o formulário
    event.preventDefault();

    // Captura os valores digitados pelo usuário
    const tempoBanho = parseFloat(document.getElementById('banho').value) || 0;
    const tempoTorneira = parseFloat(document.getElementById('torneira').value) || 0;
    const qtdDescarga = parseInt(document.getElementById('descarga').value) || 0;

    // Constantes de consumo aproximado (em litros)
    const LITROS_POR_MINUTO_BANHO = 9;
    const LITROS_POR_MINUTO_TORNEIRA = 12;
    const LITROS_POR_DESCARGA = 6;
    const META_ONU = 110;

    // Cálculo do consumo diário do usuário
    const consumoBanho = tempoBanho * LITROS_POR_MINUTO_BANHO;
    const consumoTorneira = tempoTorneira * LITROS_POR_MINUTO_TORNEIRA;
    const consumoDescarga = qtdDescarga * LITROS_POR_DESCARGA;
    
    const consumoTotal = consumoBanho + consumoTorneira + consumoDescarga;

    // Exibe a seção de resultados
    const secaoResultado = document.getElementById('resultado');
    secaoResultado.classList.remove('ocultar');

    // Atualiza o texto do consumo na tela
    document.getElementById('consumo-total').innerHTML = `Seu consumo estimado é de: <strong style="color: #0077b6;">${consumoTotal.toFixed(0)} litros/dia</strong>.`;

    // Lógica de economia e feedback
    const divDica = document.getElementById('dica-economia');
    
    if (consumoTotal <= META_ONU) {
        divDica.innerHTML = `<strong>Parabéns!</strong> Seu consumo está dentro da meta recomendada pela ONU (${META_ONU} litros). Você está ajudando a preservar o nosso planeta! 🌱`;
        divDica.style.borderLeftColor = "#2a9d8f";
    } else {
        const excesso = consumoTotal - META_ONU;
        // Simulando uma economia potencial se reduzirem 3 minutos de banho e 2 de torneira
        const economiaPotencial = (3 * LITROS_POR_MINUTO_BANHO) + (2 * LITROS_POR_MINUTO_TORNEIRA);
        
        divDica.innerHTML = `
            <strong>Atenção:</strong> Você está superando a meta da ONU em ${excesso.toFixed(0)} litros.<br><br>
            💡 <strong>Dica de Economia:</strong> Se você reduzir seu banho em 3 minutos e fechar a torneira 2 minutos mais rápido enquanto escova os dentes, você economizará cerca de <strong>${economiaPotencial} litros por dia</strong>!
        `;
        divDica.style.borderLeftColor = "#e63946";
    }
});