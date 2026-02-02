document.addEventListener("DOMContentLoaded", function () {
    // Objetivo:
	// Enviar um texto de um formulário para uma API do n8n e exibir o resultado do código html, css e colocar a animação no fundo da tela do site.
	// Passos:
	// 1. No JavaScript, pegar o evento de submit do formulário para evitar o recarregamento da página.
    const formulario = document.querySelector(".form-group");
    const descricaoInput = this.getElementById("description");
    const codigoHtml = document.getElementById("html-code");
    const codigoCss = document.getElementById("css-code");
    const secaoPreview = document.getElementById("preview-section");
    
    
    formulario.addEventListener("submit", async function (evento) {
        evento.preventDefault(); // Evita o recarregamento da página

        // 2. Obter o valor digitado pelo usuário no campo de texto.
        const descricao = descricaoInput.value.trim();

        if(!descricao){
            return; // Se o campo estiver vazio, não faz nada
        }
        
        // 3. Exibir um indicador de carregamento enquanto a requisição está sendo processada.
        mostrarCarregamento(true);

        // 4. Fazer uma requisição HTTP (POST) para a API do n8n, enviando o texto do formulário no corpo da requisição em formato JSON.
        try{
            const resposta = await fetch("https://lcforreal.app.n8n.cloud/webhook/fundo-magico", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ descricao })
            });

            const dados = await resposta.json();

            codigoHtml.textContent = dados.html || "";
            codigoCss.textContent = dados.css || "";
            
            secaoPreview.style.display = "block";
            secaoPreview.innerHTML = dados.html || "";

            let tagEstilo = document.getElementById("estilo-dinamico");
            // se esta tag já existir, remova ela antes de criar uma nova
            if(tagEstilo){
                tagEstilo.remove();
            }

            if(dados.css){
                tagEstilo = document.createElement("style");
                tagEstilo.id = "estilo-dinamico";
                tagEstilo.textContent = dados.css;
                document.head.appendChild(tagEstilo);
            }

        }catch(error){
            console.error("Erro ao enviar requisição:", error);
            codigoHtml.textContent = "Não consegui gerar o HTML, tente novamente.";
            codigoCss.textContent = "Não consegui gerar o CSS, tente novamente.";
            secaoPreview.innerHTML = "";
        } finally{
            mostrarCarregamento(false);
        }
    });

    function mostrarCarregamento(estaCarregando) {
        const botaoEnviar = document.getElementById("generate-btn");
        if(estaCarregando){
            botaoEnviar.textContent = "Gerando fundo mágico...";
        } else {
            botaoEnviar.textContent = "Gerar fundo mágico";
        }
    }


















});