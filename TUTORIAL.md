# Tutorial da Banca

Para quem nunca usou. Funciona no computador, no Google Chrome (também no Brave e no Edge).

---

## 1. Instalar no Chrome

1. Nesta página do GitHub, clique no botão verde **Code** e depois em **Download ZIP**.
2. Na pasta Downloads, clique com o botão direito no arquivo baixado e escolha **Extrair tudo**.
   Extraia num lugar que você **não vai apagar** (por exemplo, em Documentos).
3. Abra o que foi extraído: aparece a pasta **controltipsnx-main** (às vezes uma dentro da outra, com o mesmo nome). Dentro dela está a pasta **extensao** (é a que tem o arquivo `manifest.json` dentro).
4. No Chrome, digite na barra de endereço `chrome://extensions` e aperte Enter.
   (No Brave: `brave://extensions`. No Edge: `edge://extensions`.)
5. Ligue o **Modo do desenvolvedor** (chave no canto de cima, à direita).
6. Clique em **Carregar sem compactação** e escolha a pasta **extensao**.
7. Clique no ícone de quebra-cabeça 🧩 ao lado da barra de endereço e no alfinete da **Banca**, para ela ficar sempre à vista.

O Chrome pode mostrar um aviso de "extensões no modo de desenvolvedor". É normal: a Banca não vem da loja do Chrome.

---

## 2. Colocar a banca base

Clique no ícone da Banca. Na primeira vez aparece **Vamos começar**:

- **Banca base (R$)**: quanto você começa todo mês (ex.: `5.000`).
- **Saldo do banco**: quanto tem hoje na sua conta do banco para apostas (pode ser `0`).

Toque em **Começar**. Só essas duas coisas você digita; o resto a extensão lê sozinha das casas.

Para mudar depois: na janela da Banca, toque em **Trocar** ao lado da banca base.

---

## 3. Adicionar uma casa

1. Abra o site da casa **e entre na sua conta** (logado).
2. Abra a página **Minhas apostas** (em algumas casas se chama "Apostas", "My Bets" ou "Histórico de apostas").
3. Clique no ícone da Banca e em **Adicionar casa**.
4. Confira o **Nome da casa** e a **Moeda** (R$ vira real; USDT, USDC, US$ e $ viram dólar).
5. Toque em **Salvar casa**.

Pronto: a casa aparece na janela da Banca.

## 4. Adicionar as páginas "Minhas apostas" e "Transações"

A página em que você adicionou a casa (Minhas apostas) já fica lembrada. Falta a de **Transações**:

1. Ainda logado na mesma casa, abra a página **Transações** (às vezes "Histórico", "Depósitos e saques" ou "Transactions").
2. Clique no ícone da Banca e em **Adicionar esta página**.

Dicas:

- Faça **primeiro** "Salvar casa" e **só depois** "Adicionar esta página".
- Se o saldo não aparece em nenhuma dessas páginas, abra também a página da **carteira** (ou da conta) e adicione do mesmo jeito.
- Para ver o que já está lembrado: na janela da Banca, toque na casa → **Páginas desta casa**.
- Repita os passos 3 e 4 para cada casa que você usa.

Casas que a Banca já lê por completo: Stake, Duel, 1win, Roobet, Auge.bet, OddsTurbo, Velvetspin (saldo e Minhas apostas; depósitos e saques ainda à mão), as casas da plataforma Betby e a P2P (p2p.me). Nas outras, no fim do Atualizar você toca no valor certo do saldo.

### Endereço de cada página, casa por casa

Abra cada endereço **logado** e toque em **Adicionar esta página** (a primeira página da casa, use **Adicionar casa**). Se o seu site da casa tem outro endereço (outro domínio ou idioma), troque só o começo.

| Casa | Moeda | Páginas para adicionar |
|---|---|---|
| Stake | US$ | Minhas apostas: `https://stake.com/pt/my-bets/sports` · Transações: `https://stake.com/pt/transactions/deposits` (a Banca abre "Retiradas" sozinha) |
| Duel | US$ | My Bets: `https://duel.com/sports?bt-path=/bets` · `https://duel.com/transactions/bets-sports` · `https://duel.com/transactions/deposits` · `https://duel.com/transactions/withdrawals` |
| Auge.bet | R$ | Minhas apostas: `https://auge.bet/sportsbook/bets` · e a página **Transações** do menu da conta |
| Jogai | R$ | Minhas apostas: `https://jogai.bet/sportsbook/bets` · e a página **Transações** do menu da conta |
| OddsTurbo | R$ | Minhas apostas: `https://oddsturbo.com/minhas-apostas` (só essa) |
| Velvetspin | R$ | Abra **Minhas apostas** no menu de Esportes e adicione a página com ela aberta (a Banca toca em "Carregar mais" sozinha). Depósitos e saques: lance à mão por enquanto. |
| 1win | US$ (USDC) | A página **Histórico de apostas** (o endereço termina em `bets-history`; o domínio da 1win muda, use o que abre para você). O histórico de transações a Banca abre sozinha. |
| Roobet | US$ | Uma página só: abra a janela **History** (menu da conta) e adicione a página com ela aberta. A Banca troca as abas sozinha. |
| P2P (p2p.me) | US$ | A página do saldo e a das ordens (`https://p2p.me/transactions`). |

O **Planilhar** lê a página de apostas: na Stake é a `my-bets`, na Duel é a My Bets (`bt-path=/bets`). Sem ela a casa fica fora do Planilhar e o aviso diz o que falta. Na Stake, o Planilhar volta na lista até a data **Planilhar a partir de**: na primeira vez (ou com uma data antiga) ele pode levar 1 a 2 minutos lendo as páginas da Stake.

---

## 5. Ligar a planilha (ProStake)

1. Abra o ProStake e **entre na sua conta**, neste mesmo Chrome.
2. Na janela da Banca, vá em **Configurações → Planilhas**.
3. Toque em **Ler minhas planilhas do ProStake** e espere (até 45 segundos).
4. Marque **quais planilhas conferir** e **em quais planilhar**. Salva sozinho: aparece "Salvo. Vale no próximo Atualizar."
5. Em **Em qual planilha entra cada casa**, escolha a planilha de cada casa.

**Casa em dólar precisa de planilha em dólar.** Stake, Duel, 1win, Roobet e P2P são em US$: crie no ProStake uma planilha em **US$** para elas. OddsTurbo, Velvetspin, Auge.bet e Jogai são em R$: planilha em **R$**. A Banca só planilha uma casa numa planilha da mesma moeda; sem planilha da moeda certa marcada para planilhar, as apostas dessa casa não entram.

Usa outra planilha (não o ProStake)? Abra a página dela, logado, e em **Configurações → Planilhas** toque em **Adicionar outro planilhador**. Aí você informa o lucro do mês e a Banca confere só esse número (Planilhar e Corrigir só funcionam no ProStake).

---

## 6. Usar no dia a dia

Deixe as casas e o ProStake **logados** no mesmo Chrome.

### Atualizar
Na janela da Banca, toque em **Atualizar**. Ela abre as páginas lembradas de cada casa, lê saldo, apostas e transações e confere com a planilha. O resumo aparece no **painel lateral**. Confira e toque em **Confirmar**.

### Planilhar
Toque em **Planilhar**. O painel lateral mostra as apostas novas que ainda não estão na planilha. Desmarque o que não quiser e toque em **Gravar**. Nada é gravado antes do seu clique. Com muitas apostas, a lista mostra 30 por vez (**Ver mais 30** ou **Ver todas**); no topo, fixos, ficam o total por casa, **Marcar todas / Desmarcar todas** (valem para todas, inclusive as que ainda não estão na tela) e o botão **Gravar**, que diz quantas vai gravar.

### Corrigir
Toque em **Corrigir**. A Banca mostra as apostas que já terminaram nas casas, mas estão pendentes ou com resultado diferente na planilha. Confira e toque em **Gravar resultados**.

### Contas (fechamento de cada dia)
Usa mais de uma conta na mesma casa? A cada leitura, a Banca guarda as apostas com a conta em que foram feitas, mesmo depois de você sair dela.

- Quando aparecer **Qual conta é essa?**, escreva um nome (ex.: conta2) e toque em **Salvar**.
- Toque em **Contas** para ver cada conta e o fechamento de cada dia: quantas apostas, quantas na planilha e o lucro.
- Em **Pendências** ficam as apostas que faltam planilhar (toque em **Copiar**) e os resultados para conferir, de todas as contas.
- Corrigiu um resultado à mão na planilha? Toque em **Corrigi**.
- Conta limitada? Abra a conta e toque em **Encerrar conta**. O histórico continua guardado.
- Só a Stake e a Duel mostram em qual conta você está. Nas outras casas, se trocar de conta, abra a conta em **Contas** e toque em **Entrei em outra conta** antes de atualizar.

### Cópia de segurança
De vez em quando: **Configurações → Meus dados → Baixar cópia**. Guarde o arquivo só para você.

---

## 7. Erros comuns e como resolver

| O que aparece | O que fazer |
|---|---|
| Não acho o botão **Carregar sem compactação** | Ligue o **Modo do desenvolvedor** (canto de cima, à direita, em `chrome://extensions`). |
| "Não foi possível carregar o manifesto" / "Manifest file is missing" | Você escolheu a pasta errada. Escolha a pasta **extensao**, a que tem o `manifest.json` dentro (não a pasta de fora, nem o arquivo .zip). |
| O ícone da Banca não aparece | Clique no quebra-cabeça 🧩 e no alfinete da Banca. |
| **Adicionar casa** não aparece | Abra uma página da casa (Minhas apostas) **logado** antes de clicar no ícone. Se mesmo assim não aparecer, toque em **+ Nova casa**. |
| A casa fica com erro ou sem saldo no Atualizar | Entre de novo na casa (a sessão expirou) e toque em **Atualizar** outra vez. Se o saldo não aparece nas páginas lembradas, adicione a página da carteira. |
| "Páginas sem casa" | Você adicionou uma página antes de salvar a casa. Na janela da Banca, em **Páginas sem casa**, vincule a página à casa certa. |
| A lista de planilhas vem vazia | Entre no ProStake **neste mesmo Chrome** e toque em **Ler minhas planilhas do ProStake** de novo. |
| Planilhar não mostra nada | Leia o quadro **Por que não há nada para planilhar**: ele diz casa por casa quantas apostas leu e onde elas estão (já na planilha e em qual, antes da data, sem planilha da moeda, nenhuma aposta lida…). Confira em **Configurações → Planilhas** se há planilha marcada **para planilhar**, **na moeda da casa** (US$ para Stake, Duel, 1win, Roobet), e se cada casa tem planilha escolhida. Rode o **Atualizar** antes. |
| "O Planilhar não achou página de apostas para ler" | O aviso diz, casa por casa, o que falta. Adicione a página de apostas da tabela "Endereço de cada página" (logado). |
| A casa leu saldo 0 e nenhuma aposta | Fica "Falta configurar": confira se estava logado na conta certa e toque em **Ler só esta casa**. |
| O dinheiro não bate na primeira vez | Confira o saldo do banco e a banca base (toque em **Trocar**). |
| A lista ficou no painel lateral, mas ele não abriu | Clique com o botão direito no ícone da Banca → **Abrir painel lateral**. |
| Atualizei a versão e sumiu tudo | Nunca remova a extensão para atualizar. Restaure a cópia em **Configurações → Meus dados**. |

---

## 8. Atualizar para uma versão nova

1. Antes, faça a cópia: **Configurações → Meus dados → Baixar cópia**.
2. Baixe o ZIP novo e extraia **no mesmo lugar**, por cima da pasta antiga, substituindo os arquivos.
3. Em `chrome://extensions`, clique em recarregar (↻) na Banca. Seus dados continuam.

Não remova a extensão para atualizar: remover apaga os dados. Se mudar a pasta de lugar, restaure a cópia em **Meus dados**.
