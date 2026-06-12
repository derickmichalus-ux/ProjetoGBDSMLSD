const nome = localStorage.getItem("nome");

const universo = localStorage.getItem("universo");

const raca = localStorage.getItem("raca");

const classe = localStorage.getItem("classe");

const estilo = localStorage.getItem("estilo");

const extra = localStorage.getItem("extra");

const personagem = localStorage.getItem("personagem");

console.log({
    nome,
    universo,
    raca,
    classe,
    estilo,
    extra
});


async function gerarPersonagem() {

    const resultado =
        document.getElementById("resultadoPG3");

    resultado.classList.add("carregando");

    let pontos = 0;

    const animacao = setInterval(() => {

        pontos++;

        if (pontos > 3) {
            pontos = 0;
        }

        resultado.textContent =
            "Gerando personagem" + ".".repeat(pontos);

    }, 500);

    const resposta = await fetch(
        "http://localhost:3000/personagem",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome,
                universo,
                raca,
                classe,
                estilo,
                extra
            })
        }
    );

    const data = await resposta.json();

    clearInterval(animacao);

    resultado.classList.remove("carregando");

    resultado.textContent =
        data.personagem;

    localStorage.setItem(
        "personagem",
        data.personagem
    );
}

function salvarPersonagem() {

    let personagens =
        JSON.parse(localStorage.getItem("personagens")) || [];

    let novoPersonagem = {

    nome: localStorage.getItem("nome"),

    classe: localStorage.getItem("classe"),

    raca: localStorage.getItem("raca"),

    historia: localStorage.getItem("personagem"),

    universo: localStorage.getItem("universo"),

    estilo: localStorage.getItem("estilo"),

    extra: localStorage.getItem("extra")

    };

    console.log(novoPersonagem);
    
    personagens.push(novoPersonagem);

    localStorage.setItem(
        "personagens",
        JSON.stringify(personagens)
    );

}
