// 1️⃣ Seleciona os elementos da tela
const input = document.getElementById('texto');      // campo onde o usuário digita
const botao = document.getElementById('btnGerar');   // botão de gerar QR Code
const resultado = document.getElementById('containerResultado'); // onde o QR Code vai aparecer
const loading = document.getElementById('loading');  // mensagem de "Gerando QR Code..."

// 2️⃣ Evento do botão
botao.addEventListener('click', () => {
    const texto = input.value.trim();  // pega o texto digitado e remove espaços extras

    if (!texto) {                      // valida se o campo está vazio
        alert("Digite algum texto ou link!");
        return;
    }

    // 3️⃣ Limpa QR Code antigo
    resultado.innerHTML = '';

    // 4️⃣ Mostra a mensagem de carregando
    loading.style.display = "block";

    // 5️⃣ Monta a URL da API do QR Code
    const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(texto)}`;

    // 6️⃣ Cria a imagem do QR Code
    const img = document.createElement('img');
    img.src = apiUrl;
    img.alt = "QR Code gerado";

    // 7️⃣ Quando a imagem carregar, esconde a mensagem de carregando
    img.onload = () => loading.style.display = "none";

    // 8️⃣ Permite baixar a imagem ao clicar nela
    img.addEventListener('click', () => {
        const link = document.createElement('a');  // cria um link dinamicamente
        link.href = apiUrl;                         // endereço da imagem
        link.download = 'QRCode.png';               // nome do arquivo
        link.click();                               // dispara o download
    });

    // 9️⃣ Adiciona a imagem na tela
    resultado.appendChild(img);
});
