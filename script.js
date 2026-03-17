// Usamos uma API gratuita que fixa o USD como base.
const API_URL = "https://open.er-api.com/v6/latest/USD";

// Mapeamento dos elementos da tela
const amountInput = document.getElementById('amount');
const currencyFrom = document.getElementById('currency-from');
const currencyTo = document.getElementById('currency-to');
const btnSwap = document.getElementById('btn-swap');
const resultDisplay = document.getElementById('final-result');
const rateInfo = document.getElementById('exchange-rate-info');
const loadingDiv = document.getElementById('loading');
const errorMsg = document.getElementById('error-msg');

// ==========================================
// EFEITO ESPECIAL: Chuva de Minhocas 🪱
// ==========================================
function createWormRain() {
    const rainContainer = document.getElementById('worm-rain');
    const numberOfWorms = 40; // Quantidade de minhocas caindo

    for (let i = 0; i < numberOfWorms; i++) {
        const worm = document.createElement('div');
        worm.classList.add('falling-worm');
        worm.innerText = '🪱';

        // Posição aleatória na tela (0 a 100 da largura)
        worm.style.left = Math.random() * 100 + 'vw';

        // Tempo de queda aleatório (entre 3 e 8 segundos)
        const fallDuration = Math.random() * 5 + 3;
        worm.style.animationDuration = fallDuration + 's';

        // Atraso para não caírem todas juntas
        const fallDelay = Math.random() * 5;
        worm.style.animationDelay = fallDelay + 's';

        // Tamanho aleatório (profundidade 3D)
        const wormSize = Math.random() * 25 + 10;
        worm.style.fontSize = wormSize + 'px';

        // Desfoca as minhocas menores (que estão lá no fundo)
        if (wormSize < 18) {
            worm.style.filter = 'blur(2px)';
            worm.style.zIndex = "0";
        } else {
            worm.style.zIndex = "2";
        }

        rainContainer.appendChild(worm);
    }
}

// ==========================================
// HACKER NÍVEL 3: LocalStorage
// ==========================================
function loadSavedCurrencies() {
    const savedFrom = localStorage.getItem('minhoca_from');
    const savedTo = localStorage.getItem('minhoca_to');
    
    if (savedFrom) currencyFrom.value = savedFrom;
    if (savedTo) currencyTo.value = savedTo;
}

function saveCurrencies() {
    localStorage.setItem('minhoca_from', currencyFrom.value);
    localStorage.setItem('minhoca_to', currencyTo.value);
}

// ==========================================
// O CÉREBRO: Lógica de Conversão e Matemática
// ==========================================
async function calculateExchange() {
    const amount = parseFloat(amountInput.value);
    const from = currencyFrom.value;
    const to = currencyTo.value;

    // Tratamento de Erro: Se o campo estiver vazio ou texto
    if (isNaN(amount) || amount <= 0) {
        errorMsg.style.display = 'block';
        resultDisplay.innerText = "R$ 0,00";
        rateInfo.innerText = "";
        return;
    }
    errorMsg.style.display = 'none';

    // Feedback Visual: Loading
    resultDisplay.classList.add('hidden');
    rateInfo.classList.add('hidden');
    loadingDiv.classList.remove('hidden');

    try {
        // Consome a API do Mercado Financeiro
        const response = await fetch(API_URL);
        const data = await response.json();

        // Extrai os valores das chaves dinâmicas
        const rateFrom = data.rates[from]; 
        const rateTo = data.rates[to];

        // LÓGICA ALGORÍTMICA (Cross-Rate Math):
        // 1. Converte a moeda original para USD
        const amountInUSD = amount / rateFrom;
        // 2. Converte o USD para a moeda de destino
        const finalResult = amountInUSD * rateTo;

        // Formatação de UI: Intl.NumberFormat
        const formattedResult = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: to
        }).format(finalResult);

        // Atualiza a tela com o valor final
        resultDisplay.innerText = formattedResult;

        // Bônus: Mostra a taxa de 1 para 1
        const unitRate = (1 / rateFrom) * rateTo;
        rateInfo.innerText = `1 ${from} = ${unitRate.toFixed(4)} ${to}`;

    } catch (error) {
        console.error("Erro ao buscar dados da API da Minhoca:", error);
        resultDisplay.innerText = "Erro na conexão!";
    } finally {
        // Tira o loading e mostra o resultado
        loadingDiv.classList.add('hidden');
        resultDisplay.classList.remove('hidden');
        rateInfo.classList.remove('hidden');
    }
}

// ==========================================
// HACKER NÍVEL 1: O Botão de Inversão
// ==========================================
btnSwap.addEventListener('click', () => {
    let temp = currencyFrom.value;
    currencyFrom.value = currencyTo.value;
    currencyTo.value = temp;

    saveCurrencies();
    if(amountInput.value) calculateExchange();
});

// ==========================================
// HACKER NÍVEL 2: Reatividade Total
// ==========================================
amountInput.addEventListener('input', calculateExchange);

currencyFrom.addEventListener('change', () => {
    saveCurrencies();
    calculateExchange();
});

currencyTo.addEventListener('change', () => {
    saveCurrencies();
    calculateExchange();
});

// ==========================================
// INICIALIZAÇÃO DA PÁGINA
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    loadSavedCurrencies();
    createWormRain(); // Ativa a chuva de minhocas!
});