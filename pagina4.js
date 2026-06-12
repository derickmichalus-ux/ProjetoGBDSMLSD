// Força o navegador a liberar o scroll da página inteira apenas nesta página
document.documentElement.style.setProperty('overflow-y', 'auto', 'important');
document.body.style.setProperty('overflow-y', 'auto', 'important');
document.body.style.setProperty('height', 'auto', 'important');
const nome = localStorage.getItem("nome");

const universo = localStorage.getItem("universo");

const raca = localStorage.getItem("raca");

const classe = localStorage.getItem("classe");

const estilo = localStorage.getItem("estilo");

const extra = localStorage.getItem("extra");

const personagem = localStorage.getItem("personagem");

const backupPersonagens = localStorage.getItem("backupPersonagens");

function fecharPopup() {

    document.getElementById("popup")
        .style.display = "none";
}

function apagarPersonagens() {

    if(confirm("deseja apagar todos os personagens?")) {

        localStorage.setItem(
            "backupPersonagens",
            localStorage.getItem("personagens")
        );

           localStorage.removeItem("personagens");
           location.reload()
    }
}

function desfazer() {

    let backup =
        localStorage.getItem("backupPersonagens");

    if (!backup) {

        alert("Nenhuma ação para desfazer.");
        return;
    }

    localStorage.setItem(
        "personagens",
        backup
    );

    localStorage.removeItem(
        "backupPersonagens"
    );

    location.reload();
}

document.addEventListener("DOMContentLoaded", () => {

    let personagens =
        JSON.parse(localStorage.getItem("personagens")) || [];

    let lista =
        document.getElementById("lista");

    personagens.forEach((p, index) => {

        let div =
            document.createElement("div");

        div.className = "personagem4";

        div.textContent = p.nome;

        div.onclick = function () {

            document.getElementById("popupNome")
                .textContent = "Nome: " + p.nome;

            document.getElementById("popupClasse")
                .textContent = "Classe: " + p.classe;

            document.getElementById("popupRaca")
                .textContent = "Raça: " + p.raca;

            document.getElementById("popupHistoria")
                .textContent = "História: " + p.historia;

            document.getElementById("popup")
                .style.display = "flex";

            document.getElementById("btnExcluir").onclick =
            function () {

                if (!confirm(`Excluir ${p.nome}?`)) {
                    return;
                }

                personagens.splice(index, 1);

                localStorage.setItem(
                    "personagens",
                    JSON.stringify(personagens)
                );

                location.reload();
            };

            console.log("PERSONAGEM:", p);
            console.log("HISTORIA:", p.historia);
        };

        lista.appendChild(div);
    });

});