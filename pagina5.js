const nome = localStorage.getItem("nome");

const universo = localStorage.getItem("universo");

const raca = localStorage.getItem("raca");

const classe = localStorage.getItem("classe");

const estilo = localStorage.getItem("estilo");

const extra = localStorage.getItem("extra");

const historia = localStorage.getItem("personagem");

let mensagens = [];

async function enviarMensagem() {

    const mensagemUsuario =
        document.getElementById("mensagem").value;

    if (!mensagemUsuario.trim()) {
        return;
    }

    mensagens.push({
        role: "user",
        content: mensagemUsuario
    });

    const resposta = await fetch(
        "http://localhost:3000/chat-personagem",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                personagem: {

                    nome,
                    universo,
                    raca,
                    classe,
                    estilo,
                    historia,
                    extra
                },

                mensagens
            })
        }
    );

    const data =
        await resposta.json();

    mensagens.push({
        role: "assistant",
        content: data.resposta
    });

    document.getElementById("chat")
        .innerHTML +=
        `<p><b>Você:</b> ${mensagemUsuario}</p>`;

    document.getElementById("chat")
        .innerHTML +=
        `<p><b>${nome}:</b> ${data.resposta}</p>`;

    document.getElementById("mensagem").value = "";
}