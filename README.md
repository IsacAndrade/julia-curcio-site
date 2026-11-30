# Júlia Curcio

Site da microempreendedora Júlia Curcio (@linha.1989), que produz conteúdo e comunicação para marcas e profissionais. A página pública reúne o ofício, os serviços, o método de trabalho, o portfólio, as publicações recentes do Instagram e o contato pelo WhatsApp. A área de manutenção permite trocar os trabalhos e ver quantas visitas a página recebeu.

O front e o back sobem no mesmo processo. Em produção, os dois estão em um único endereço.

## Tecnologias

- Front: HTML, CSS e JavaScript, sem framework
- Back: Node.js 20 ou superior e Express 5
- Banco: MongoDB, no database `julia_curcio`
- Produção: Render, com MongoDB Atlas
- Desenvolvimento, sem URI configurada: MongoDB em memória

## Como rodar localmente

Na pasta `backend`:

```powershell
cd backend
npm install
copy .env.example .env
npm run dev
```

O site abre em http://127.0.0.1:3000.

`npm run dev` reinicia o processo quando um arquivo muda. `npm start` sobe do mesmo jeito, sem o reinício automático.

## Variáveis de ambiente

O modelo está em `backend/.env.example`.

| Variável | Uso |
|---|---|
| `STRING_CONEXAO` | URI do MongoDB Atlas. Vazia no desenvolvimento: o servidor usa um banco em memória e grava a URI temporária em `backend/.mongo-uri`. Em produção a variável é obrigatória. Sem ela, o processo encerra. |
| `PORT` | Porta local. O padrão é `3000`. Na Render, a plataforma define `PORT`. |

A URI do Atlas não entra no Git. No serviço da Render, ela fica na variável `STRING_CONEXAO`.

## Banco de dados

O servidor cria o que falta na primeira execução. Não há tabelas SQL.

| Coleção | Conteúdo |
|---|---|
| `chaves` | Hash scrypt da chave de manutenção. A chave em texto não é gravada. |
| `posts` | Trabalhos do portfólio, com título, formato, descrição, itens e a imagem. |
| `visitas` | Um documento com o total de visitas da página pública. |

Ao subir, `scripts/seed.js` grava a chave inicial se a coleção `chaves` estiver vazia. Os trabalhos entram pela área `/adm`, não por um dump, porque cada item leva a foto escolhida pela profissional.

Para popular um Atlas já existente, com `STRING_CONEXAO` preenchida no `.env`:

```powershell
cd backend
npm run seed
```

`npm run chave` gera outra chave, apaga as anteriores e imprime a nova no terminal. A linha impressa precisa ser guardada fora do projeto.

### MongoDB Atlas

1. Crie um cluster e um usuário do banco.
2. Em Network Access, libere o acesso dos servidores da Render. O recorte usado neste projeto é `0.0.0.0/0`.
3. Copie a URI de conexão.
4. No `.env` local, ou na variável `STRING_CONEXAO` da Render, cole essa URI.
5. O código usa o database `julia_curcio`, qualquer que seja o nome escrito na URI.

## Credencial de demonstração

Não há usuário e senha separados. A manutenção pede uma chave.

- Página: https://julia-curcio-api.onrender.com/login

Chave errada responde “Chave não confere.” Depois de cinco tentativas em quinze minutos, a entrada pede para esperar. Com a chave certa, `/adm` mostra a edição dos trabalhos e o total de visitas. Sair encerra a sessão.

## Deploy

Front e back estão no mesmo serviço da Render.

https://julia-curcio-api.onrender.com

O arquivo `render.yaml` descreve o serviço `julia-curcio-api`: Node, pasta `backend`, `npm install` no build e `npm start` para subir. A variável `STRING_CONEXAO` é configurada no painel, não no arquivo. O primeiro acesso depois de um tempo parado pode demorar, porque o plano gratuito adormece.
