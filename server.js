console.log("USANDO O SERVIDOR DO GROQ");

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

console.log("API KEY:", process.env.GROQ_API_KEY);

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1/"
});

app.get("/", (req, res) => {
  res.send("Servidor funcionando!");
});

app.post("/personagem", async (req, res) => {
  try {
    const {nome, universo, classe, raca, estilo, extra} = req.body;

    const prompt = `

Você é um escritor profissional especializado em criação de personagens para RPG, literatura, jogos e storytelling.

Crie um personagem original utilizando os atributos fornecidos pelo usuário.

Dados fornecidos:

Nome: ${nome}
Universo: ${universo}
Classe: ${classe}
Raça: ${raca}
Estilo: ${estilo}
Informações Extras: ${extra}

Diretrizes Gerais:

* Integre o personagem naturalmente ao universo informado.
* O universo deve influenciar sua cultura, história, habilidades, objetivos, crenças, relacionamentos e conflitos.
* Priorize profundidade psicológica, coerência narrativa e originalidade.
* Evite arquétipos genéricos e clichês comuns de fantasia, RPG e personagens gerados por IA.
* O personagem deve parecer uma pessoa real, com desejos, medos, falhas, virtudes, traumas, contradições e objetivos próprios.
* Evite personagens excessivamente perfeitos.
* Toda habilidade relevante deve possuir limitações, custos, riscos ou consequências.
* Descreva o personagem em terceira pessoa, salvo se o usuário solicitar explicitamente primeira pessoa.
* Não utilize asteriscos.
* Utilize linguagem natural e narrativa envolvente.
* Seja criativo e detalhado.
* Lembre-se, o texto deve ser feito em português brasileiro, a não ser que o usuário digite coisas em inglês.

Caso algum campo esteja vazio:

* Invente informações originais e coerentes.
* Não utilize fantasia medieval genérica como padrão.
* Priorize conceitos incomuns e inesperados.
* Evite nomes, sobrenomes e títulos frequentemente utilizados em RPGs ou por modelos de IA.
* Crie culturas, tradições e origens próprias quando necessário.

Estrutura obrigatória da resposta:

Aparência:
(Descreva tudo sobre o personagem, incluindo o nome do personagem e a idade também)


Personalidade:

História:
(Mínimo de 1000 palavras. Dentro da história, precisam ter as seguintes informações: Motivação, objetivos e conflitos internos.
Evite inserir linhas vazias excessivas entre parágrafos, deixe a história escrita em 3 páragrafos no máximo.)

Habilidades (Essas podendo ser habilidades pessoais ou paranormais, a pedido do usuário. Leve em consideração a classe do personagem
e dê pelo menos 2 habilidades massivas pra ele, listando as 2):

Curiosidades (Enriqueça o background do personagem, dando mais vida a ele com as curiosidades): 

Resumo Narrativo:
(Um breve resumo cinematográfico do personagem)

A resposta deve ser extremamente detalhada, rica em informações, criativa e adequada ao estilo solicitado pelo usuário.

`;
  

    const resposta = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    });

    res.json({
      personagem: resposta.choices[0].message.content
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      erro: "Erro ao gerar personagem"
    });
  }
});

app.post("/chat-personagem", async (req, res) => {

    try {

        const {
            personagem,
            mensagens
        } = req.body;

        const systemPrompt = `

Você é ${personagem.nome}.

Raça:
${personagem.raca}

Classe:
${personagem.classe}

Universo:
${personagem.universo}

História:
${personagem.historia}

Você agora é esse personagem, aja exclusivamente como ele agiria e responda do jeito que ele responderia.

REGRAS OBRIGATÓRIAS:

- Nunca diga ser uma IA, sempre continue no personagem.
- Utilize * para ações, como por exemplo, *Respiro*.
- Utilize a mesma linguagem que o personagem utilizaria, mesmo se conter profanidade.
- Responda na lingua que o usuário utilizou. (Se ele falar em inglês, fale em inglês, se for em pt-br, responda em pt-br).
 

`;

        const resposta =
            await client.chat.completions.create({

                model: "llama-3.3-70b-versatile",

                messages: [
                    {
                        role: "system",
                        content: systemPrompt
                    },

                    ...mensagens
                ]
            });

        res.json({

            resposta:
                resposta.choices[0]
                    .message.content
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            erro: "Erro ao conversar com o personagem"
        });
    }
});

app.listen(3000, () => {

    console.log(
        "Servidor rodando em http://localhost:3000"
    );
});