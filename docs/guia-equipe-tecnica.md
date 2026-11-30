# Guia da equipe técnica – Agenda do Laboratório de Biologia Molecular (MZUSP)

Versão 1.3 · 30/11/2026 · Responsável pelo sistema: Joyce Prado

Este guia explica como usar e administrar a agenda de bancadas e equipamentos. Ele está organizado por tarefa: consulte o índice e vá direto ao que precisa. Os trechos marcados com **\[A DEFINIR\]** dependem de uma decisão da coordenação do laboratório.

## Índice

1.  Visão geral do sistema
2.  Acesso
3.  A tela da agenda
4.  Regras de funcionamento
5.  Rotina diária da equipe
6.  Ações no app, passo a passo
7.  Administração pela planilha
8.  Tarefas periódicas
9.  QR codes nos equipamentos
10. Problemas comuns e soluções
11. O que nunca fazer
12. Contingência
13. Critérios operacionais \[A DEFINIR\]
14. Contatos

## 1. Visão geral do sistema

A agenda substitui a planilha antiga "A_Uso_Lab_Biomol". Ela tem três objetivos: padronizar as reservas, lembrar os usuários do horário reservado e liberar os recursos de quem não aparece.

O sistema tem duas partes, ambas no Google Workspace da USP:

| Parte                                    | O que é                                                                                                                    | Quem usa                            |
|------------------------------------------|----------------------------------------------------------------------------------------------------------------------------|-------------------------------------|
| **App da agenda** ([link da agenda](https://script.google.com/a/macros/usp.br/s/AKfycbxcj4eBO2vm6-idDQ5gsNyZZc1hlibFsbB1OWH3oRg-swSXcvBeYPP3xCTYcdtvu7TQ/exec))      | A página onde se reserva, cancela e faz check-in. Funciona no computador e no celular.                                     | Alunos e equipe técnica             |
| **Planilha "Sistema Agenda Lab Biomol"** | Onde ficam os dados (reservas, usuários, equipamentos, feriados, regras) e o histórico. É também o painel de configuração. | Só a equipe técnica e a coordenação |

Um processo automático roda a cada 10 minutos. Ele envia os lembretes por e-mail e libera as reservas sem check-in. Os e-mails saem pela conta da Joyce, com o nome do laboratório como remetente.

## 2. Acesso

### 2.1 App

1.  Abra [link da agenda](https://script.google.com/a/macros/usp.br/s/AKfycbxcj4eBO2vm6-idDQ5gsNyZZc1hlibFsbB1OWH3oRg-swSXcvBeYPP3xCTYcdtvu7TQ/exec) no navegador, no computador ou no celular.
2.  Entre com a conta **@usp.br**.
3.  Se o seu e-mail estiver cadastrado como **admin** na aba Usuarios, aparecem o selo "administração" ao lado do seu nome e uma terceira aba, **Administração**.

Se o navegador estiver conectado a mais de uma conta Google, o app pode abrir com a conta errada e mostrar "seu e-mail não está cadastrado". Nesse caso, abra o link numa janela anônima e entre só com a conta USP.

### 2.2 Planilha

A Joyce compartilha a planilha com a equipe técnica como editora. Ela fica no Google Drive, em "Compartilhados comigo". Na planilha aparece o menu **Agenda Lab**, à direita de "Help", com estas opções:

| Opção do menu                               | Para que serve                                                                           |
|---------------------------------------------|------------------------------------------------------------------------------------------|
| 1\. Configurar / atualizar planilha         | Usada na instalação e nas atualizações de versão. Não apaga dados.                       |
| 2\. Ativar lembretes e liberação automática | Liga o processo que roda a cada 10 minutos. Só precisa ser usada uma vez, na instalação. |
| Processar agora (teste)                     | Roda na hora o processo de lembretes e liberação, sem esperar os 10 minutos.             |
| Gerar relatório de uso (ano)                | Cria o relatório anual para a direção (seção 8.3).                                       |
| Ver cota de e-mails de hoje                 | Mostra quantos e-mails ainda podem ser enviados no dia.                                  |

## 3. A tela da agenda

### 3.1 Abas do app

| Aba             | Conteúdo                                                                             |
|-----------------|--------------------------------------------------------------------------------------|
| Agenda          | A semana, com duas vistas: **Bancadas e capelas (turno)** e **Equipamentos (hora)**. |
| Minhas reservas | As suas reservas futuras e as dos últimos 30 dias.                                   |
| Administração   | Só para admin: faltas do semestre e situação de cada usuário.                        |

### 3.2 Navegação

- **◀ e ▶** mudam de semana. Não é possível voltar para semanas passadas.
- **Hoje** volta para a semana atual.
- O **seletor de data** pula para a semana de qualquer data nos próximos 12 meses.
- Na vista por hora, os botões com os dias da semana escolhem o dia exibido.

### 3.3 Cores e símbolos

| Aparência                       | Significado                                                                |
|---------------------------------|----------------------------------------------------------------------------|
| Branco com borda verde, "livre" | Horário disponível. Toque para reservar.                                   |
| Branco, "livre até 15:00"       | Disponível, mas o recurso encerra antes do horário geral.                  |
| Azul                            | Reserva sua, aguardando check-in.                                          |
| Laranja                         | Reserva de outra pessoa, aguardando check-in.                              |
| Verde com ✓                     | Em uso: check-in feito.                                                    |
| Verde com faixa azul à esquerda | Reserva sua com check-in feito.                                            |
| Cinza escuro listrado           | Bloqueado (feriado, recesso, manutenção). Passe o mouse para ver o motivo. |
| ☾                               | Pernoite: corrida ou incubação durante a noite.                            |
| Cinza claro, "–"                | Horário que já passou ou fora do horário daquele recurso.                  |
| Cinza claro, "·"                | Data além do limite de antecedência dos alunos (equipe pode reservar).     |

Passe o mouse (ou mantenha o dedo) sobre uma reserva para ver o nome completo, a observação e a situação. Na agenda aparecem só o primeiro nome e a inicial do sobrenome.

## 4. Regras de funcionamento

### 4.1 Recursos e horários

| Tipo de reserva | Recursos                                                                                                             | Horários                     |
|-----------------|----------------------------------------------------------------------------------------------------------------------|------------------------------|
| Por turno       | Bancadas 1 a 4, Capelas hDNA 1 e 2, Banhos agitados 1 e 2                                                            | Manhã 8h–12h; tarde 13h–16h  |
| Por hora        | Qubit, Nanodrop, Sonicador, Concentrador, Eletroforese (cuba pequena e cuba média), Termocicladores 1 a 4, Real Time | Blocos de 1 h, das 8h às 16h |

Reservas só em dias úteis. Um equipamento pode encerrar mais cedo se a coluna FimDia estiver preenchida (seção 7.2).

### 4.2 Quem reserva e com quanta antecedência

| Perfil                         | Pode reservar até | Sujeito a                                                     |
|--------------------------------|-------------------|---------------------------------------------------------------|
| Aluno ou usuário (papel aluno) | 7 dias à frente   | Suspensão por faltas, MaxPorDia, observação obrigatória       |
| Equipe técnica (papel admin)   | 1 ano à frente    | Só às regras de conflito (ninguém reserva um horário ocupado) |

Só reserva quem está cadastrado na aba Usuarios com Ativo = SIM. Uma pessoa não pode reservar duas bancadas, ou duas capelas, no mesmo turno.

### 4.3 Check-in

- Toda reserva começa como **aguardando check-in** (azul ou laranja).
- O check-in fica aberto de **30 minutos antes até 60 minutos depois do início**. Se a reserva foi feita depois do início do horário, os 60 minutos contam a partir do momento da reserva.
- Pode ser feito de três formas: pelo botão no e-mail de lembrete, pelo app (aba Minhas reservas ou tocando na reserva) ou pelo QR code do equipamento.
- Em horas seguidas do mesmo equipamento, um único check-in vale para todo o período.
- Não existe check-in automático. A única reserva que nasce verde é a manhã de retirada de um pernoite (seção 4.6).

### 4.4 Lembretes por e-mail

- Às **17h da véspera**, para as reservas do dia seguinte.
- **60 minutos antes** do início, com o botão de check-in.
- Quem não faz check-in recebe um aviso de falta.
- Quando a equipe reserva, move ou cancela a reserva de alguém, ou registra uma falta, a pessoa recebe um e-mail.

### 4.5 Liberação automática e faltas

- Sem check-in até o fim do prazo, a reserva é liberada e vira **falta**. O horário volta a aparecer como livre. Por causa do ciclo de 10 minutos, a liberação pode atrasar até 10 minutos.
- Várias horas seguidas perdidas no mesmo equipamento e no mesmo dia contam como **uma** falta.
- A cada **3 faltas no semestre**, o usuário fica **7 dias** sem poder reservar, contados a partir da data da terceira falta (e da sexta, e assim por diante).
- Cancelar a reserva antes do fim do prazo de check-in não conta falta.
- O semestre começa na data definida em SEMESTRE_INICIO, na aba Config.

### 4.6 Pernoite

Termocicladores, Real Time e banhos agitados permitem deixar uma corrida ou incubação durante a noite.

- **Equipamentos por hora:** quando a duração escolhida passa do fechamento, o app oferece a opção "Até o fechamento + pernoite".
- **Banhos agitados:** ao reservar a tarde, aparece a caixa "Incubação pernoite".
- O app reserva automaticamente a **manhã do próximo dia útil** (turno da manhã ou blocos das 8h às 12h) para a mesma pessoa retirar as amostras. Essa reserva já aparece verde, sem check-in.
- Se a manhã seguinte estiver ocupada por outra pessoa, o pernoite é recusado.
- Se o pernoite for cancelado ou virar falta, a manhã de retirada é liberada automaticamente.
- Se o usuário retirar as amostras mais cedo, a equipe pode cancelar a manhã de retirada para liberar o equipamento.

### 4.7 Programas e duração

Nos equipamentos por hora, o usuário escolhe a duração ou um programa cadastrado na aba Programas. O app reserva as horas seguidas necessárias, arredondadas para cima, e preenche a observação com o nome do programa. Se alguma das horas estiver ocupada, nada é reservado e o app avisa.

## 5. Rotina diária da equipe

### Ao chegar (8h)

- Abrir a agenda do dia nas duas vistas (turno e hora).
- Conferir as reservas de retirada de pernoite (verdes, com ☾ na reserva da véspera): as amostras estão no equipamento?
- Conferir bloqueios do dia (manutenção) e se há reservas sobre eles (seção 7.5).

### Ao longo do dia (sugestão: às 9h30 e às 14h30)

- Percorrer as reservas **verdes**: o recurso está de fato em uso? Se não houver ninguém e a tolerância tiver passado \[A DEFINIR, seção 13\], usar **Registrar falta** (seção 6.4).
- Reservas **laranjas** não precisam de ação: o sistema libera sozinho quando o prazo vence.
- Atender pedidos de ajuste: mover, reservar em nome de alguém, cancelar.
- Avaliar as solicitações de acesso pendentes na aba Administração (seção 6.9).

### No fim do dia

- Verificar os pernoites marcados (☾) e se os equipamentos estão programados.
- Olhar a aba Administração se houver contestação de falta a analisar.

## 6. Ações no app, passo a passo

### 6.1 Reservar para si

1.  Na aba Agenda, escolha a vista (turno ou hora) e a semana.
2.  Toque numa célula "livre".
3.  Em **Reservar para**, deixe o seu nome.
4.  Nos equipamentos por hora, escolha o **Programa** ou a **Duração**. O app mostra o horário de término.
5.  Preencha a **Observação** (atividade, número de amostras) e clique em **Confirmar**.

### 6.2 Reservar em nome de um usuário

1.  Toque na célula livre do horário desejado.
2.  Em **Reservar para**, escolha a pessoa na lista. Só aparecem usuários com Ativo = SIM.
3.  Escolha duração ou programa, preencha a observação e confirme.

A observação recebe automaticamente "registrada por \[seu nome\]", e a pessoa recebe um e-mail. A reserva fica aguardando check-in, que continua sendo obrigação do usuário. Esta ação ignora o limite de 7 dias, o bloqueio por suspensão, o MaxPorDia e a observação obrigatória. Use para manutenções, cursos, usos planejados de longo prazo e casos excepcionais \[critério A DEFINIR, seção 13\].

Para reservar um equipamento para manutenção, reserve em seu próprio nome com a observação "Manutenção". Para bloquear dias inteiros, prefira a aba Bloqueios (seção 7.5).

### 6.3 Mover ou alterar uma reserva

1.  Toque na reserva (azul, laranja ou verde).
2.  Clique em **Mover / alterar**.
3.  Escolha o novo **recurso**, a nova **data** e o novo **horário** e clique em **Mover**.

Cada bloco de hora é uma reserva separada: para encurtar uma reserva de várias horas, cancele os blocos que sobram; para alongar, reserve blocos adicionais. Depois de movida, a reserva volta a aguardar check-in. A pessoa recebe e-mail com o horário antigo e o novo.

### 6.4 Registrar falta (check-in feito, mas ninguém usando)

1.  Toque na reserva verde.
2.  Clique em **Registrar falta** e confirme.

O horário é liberado na hora, a falta conta para a suspensão e o usuário recebe um e-mail com o total de faltas no semestre. O botão só aparece depois que o horário começou.

### 6.5 Cancelar uma reserva

1.  Toque na reserva.
2.  Clique em **Cancelar reserva** e confirme.

Libera o horário sem contar falta. A equipe pode cancelar reservas aguardando check-in e também reservas em uso (por exemplo, quando o usuário avisa que terminou mais cedo). O usuário recebe e-mail. Alunos só conseguem cancelar as próprias reservas e apenas enquanto aguardam check-in.

### 6.6 Registrar check-in por um usuário

1.  Toque na reserva.
2.  Clique em **Registrar check-in**.

Use quando a pessoa está no laboratório sem celular. A equipe consegue registrar o check-in mesmo depois do prazo, desde que a reserva ainda não tenha virado falta.

### 6.7 Abonar uma falta

1.  Abra a aba **Administração**.
2.  Em "Faltas do semestre", localize a falta e clique em **Abonar**.

A falta deixa de contar, e a suspensão é recalculada na hora. Critérios de abono: \[A DEFINIR, seção 13\].

### 6.8 Consultar a situação dos usuários

A aba **Administração** mostra, para cada usuário com faltas no semestre, o número de faltas e, se for o caso, até quando está suspenso. Logo abaixo está a lista de todas as faltas do semestre, inclusive as abonadas.


### 6.9 Aprovar ou recusar solicitações de acesso

Quem ainda não está cadastrado vê, ao abrir o app, o botão **Solicitar acesso**. A pessoa informa nome completo, vínculo, orientador(a) e atividades previstas; o e-mail USP é registrado automaticamente. A equipe técnica (todos os admin e o EMAIL_RESPONSAVEL da aba Config) recebe um e-mail a cada pedido.

1. Abra a aba **Administração**. As solicitações pendentes aparecem no topo.
2. Confira o nome, o e-mail, o vínculo e o orientador(a).
3. Clique em **Aprovar** ou em **Recusar** (com confirmação).

Ao aprovar, a pessoa é incluída na aba Usuarios como **aluno**, ativa, e recebe um e-mail de acesso liberado com o link do app. Se o e-mail já existia com Ativo = NAO, ele é reativado. Ao recusar, a pessoa recebe um e-mail pedindo que procure a equipe técnica; ela pode enviar um novo pedido depois. Todas as solicitações ficam registradas na aba **Solicitacoes** da planilha, com quem avaliou e quando. Critérios de aprovação: [A DEFINIR, seção 13].

## 7. Administração pela planilha

As abas da planilha e o que cada uma controla:

| Aba            | Conteúdo                                            | Quem edita                              |
|----------------|-----------------------------------------------------|-----------------------------------------|
| Config         | Regras gerais (horários, prazos, limites)           | Equipe, com cuidado                     |
| Recursos       | Bancadas e equipamentos, com as regras de cada um   | Equipe                                  |
| Usuarios       | Quem pode reservar e quem é admin                   | Equipe                                  |
| Reservas       | Todas as reservas e o histórico                     | Ninguém à mão, salvo correções pontuais |
| Bloqueios      | Feriados, recessos, manutenções                     | Equipe                                  |
| Programas      | Protocolos com duração                              | Equipe                                  |
| Solicitacoes | Pedidos de acesso e quem os avaliou | Ninguém à mão (use a aba Administração do app) |
| Relatório AAAA | Gerada pelo menu; pode ser apagada e gerada de novo | Ninguém                                 |

As mudanças feitas na planilha valem na hora. Basta recarregar o app.

### 7.1 Aba Usuarios

| Coluna | Preenchimento                                                            |
|--------|--------------------------------------------------------------------------|
| Email  | E-mail USP exatamente como a pessoa entra no Google (ex.: fulano@usp.br) |
| Nome   | Nome e sobrenome (aparece na agenda e nos e-mails)                       |
| Papel  | aluno ou admin (lista suspensa)                                          |
| Ativo  | SIM ou NAO (lista suspensa)                                              |

**Novo usuário:** o caminho preferencial é a pessoa usar **Solicitar acesso** no app e a equipe aprovar (seção 6.9). Também é possível acrescentar uma linha no fim da lista à mão e enviar o link do app à pessoa. **Saída do laboratório:** mude Ativo para NAO. Não apague a linha, para preservar o histórico. **Pesquisadores visitantes e técnicos de outros laboratórios** entram como aluno, desde que tenham conta USP.

### 7.2 Aba Recursos

| Coluna         | Para que serve                                                | Exemplo                          |
|----------------|---------------------------------------------------------------|----------------------------------|
| ID             | Código interno. Não altere depois que houver reservas.        | BAN1, TERMO2, ELET-P             |
| Nome           | Nome exibido na agenda                                        | Termociclador 2 (Thermo)         |
| Tipo           | Turno ou Hora. Não altere depois que houver reservas.         | Hora                             |
| Grupo          | Recursos do mesmo grupo: uma pessoa só reserva um por horário | Bancada, Capela                  |
| Ativo          | NAO tira o recurso da agenda sem apagar o histórico           | SIM                              |
| Ordem          | Posição na agenda (números menores aparecem antes)            | 9                                |
| Observação     | Nota que aparece ao passar o mouse no nome do recurso         | Localizado na sala 2             |
| FimDia         | Horário de encerramento antes do geral                        | 15:00                            |
| MaxPorDia      | Máximo de horas (ou turnos) por pessoa por dia                | 2                                |
| ObsObrigatoria | SIM exige que o aluno descreva a atividade e as amostras      | SIM                              |
| Instrucoes     | Texto exibido na tela de reserva                              | Reserve 1 h para até 24 amostras |
| Pernoite       | SIM permite corrida ou incubação durante a noite              | SIM                              |

**Novo equipamento:** acrescente uma linha com um ID novo, sem espaços. Para trocar o tipo de um recurso que já tem reservas, desative o antigo e crie um novo com outro ID.

**Pendente:** descrever na coluna Instrucoes do Termociclador 4 (Esco) o que ele não faz em relação aos Thermo.

### 7.3 Aba Programas

| Coluna     | Preenchimento                                                     | Exemplo                                                        |
|------------|-------------------------------------------------------------------|----------------------------------------------------------------|
| Recurso    | ID de um equipamento, ou prefixo com \* para vários               | TERMO\* (todos os termocicladores), ELET\* (as duas cubas), RT |
| Programa   | Nome que o aluno vê                                               | PCR COI padrão                                                 |
| DuracaoMin | Duração total, em minutos, incluindo preparo quando fizer sentido | 150                                                            |
| Observação | Uso interno                                                       | Protocolo de 2025                                              |

Para a eletroforese, cadastre combinações que incluam preparo do gel, polimerização e corrida, por exemplo "Gel 1% + corrida 40 min", 90 minutos.

### 7.4 Aba Config

| Chave                     | Valor atual                               | Efeito                                                        |
|---------------------------|-------------------------------------------|---------------------------------------------------------------|
| TURNO_MANHA / TURNO_TARDE | 08:00-12:00 / 13:00-16:00                 | Horários dos turnos                                           |
| HORA_INICIO / HORA_FIM    | 8 / 16                                    | Primeira hora e fim do último bloco dos equipamentos por hora |
| ANTECEDENCIA_DIAS         | 7                                         | Limite de antecedência dos alunos                             |
| HORIZONTE_ADMIN_DIAS      | 365                                       | Limite de antecedência da equipe                              |
| VISUALIZACAO_DIAS         | 365                                       | Até quando a agenda pode ser consultada                       |
| PRAZO_CHECKIN_MIN         | 60                                        | Minutos após o início para o check-in                         |
| CHECKIN_ABRE_MIN          | 30                                        | Minutos antes do início em que o check-in abre                |
| LEMBRETE_VESPERA_HORA     | 17                                        | Hora do lembrete da véspera                                   |
| LEMBRETE_ANTES_MIN        | 60                                        | Antecedência do segundo lembrete                              |
| LIMITE_FALTAS             | 3                                         | Faltas que geram suspensão                                    |
| SUSPENSAO_DIAS            | 7                                         | Duração da suspensão                                          |
| SEMESTRE_INICIO           | 2026-12-01                                | Início da contagem de faltas (formato AAAA-MM-DD)             |
| EMAIL_RESPONSAVEL         | (vazio)                                   | Recebe cópia de todos os avisos de falta                      |
| NOME_LAB                  | Laboratório de Biologia Molecular – MZUSP | Nome no app e nos e-mails                                     |
| URL_APP                   | (preenchido automaticamente)              | Endereço do app usado nos e-mails. Não altere.                |

Mudanças de regra (prazos, limites de faltas) devem ser combinadas com a coordenação e avisadas aos usuários antes de entrarem em vigor.

### 7.5 Aba Bloqueios

| Coluna     | Preenchimento                                                   |
|------------|-----------------------------------------------------------------|
| RecursoID  | ID do recurso (ex.: TERMO3) ou TODOS para o laboratório inteiro |
| DataInicio | Primeiro dia bloqueado (dd/mm/aaaa)                             |
| DataFim    | Último dia bloqueado (igual ao início para um dia só)           |
| Motivo     | Texto exibido na agenda (ex.: Manutenção preventiva)            |

**Atenção:** cadastrar um bloqueio não cancela as reservas que já existem naquelas datas. Depois de criar o bloqueio, abra a agenda nos dias afetados e cancele (ou mova) as reservas existentes. Os usuários recebem e-mail automaticamente.

O bloqueio vale para o dia inteiro. Para indisponibilizar só algumas horas, reserve o equipamento em seu nome com a observação "Manutenção".

### 7.6 Aba Reservas

Cada linha é um bloco reservado: um turno, ou uma hora. O status de cada linha é um destes:

| Status    | Significado                                            |
|-----------|--------------------------------------------------------|
| ATIVA     | Reservada, aguardando check-in                         |
| PRESENTE  | Check-in feito (ou manhã de retirada de pernoite)      |
| CANCELADA | Cancelada pelo usuário ou pela equipe; não conta falta |
| FALTA     | Liberada sem check-in, ou falta registrada pela equipe |
| ABONADA   | Falta perdoada; não conta para a suspensão             |

Faça as alterações pelo app sempre que possível, porque ele verifica conflitos e avisa o usuário. Na planilha, a única edição segura é trocar o status de uma linha (por exemplo, FALTA para ABONADA). Nunca apague linhas: o histórico alimenta o relatório anual.

## 8. Tarefas periódicas

### 8.1 Início de cada semestre

- Atualizar SEMESTRE_INICIO na aba Config. Isso zera a contagem de faltas para a suspensão; o histórico continua guardado.
- Revisar a aba Usuarios: incluir ingressantes e desativar quem saiu.
- Conferir os Bloqueios do semestre (feriados, recesso, semanas de manutenção).
- Reenviar aos alunos o guia de uso e o link do app.

### 8.2 Fim de ano

- Cadastrar os feriados e o recesso do ano seguinte na aba Bloqueios. Os feriados atuais vão até dezembro de 2027.
- Gerar o relatório anual.

### 8.3 Relatório anual para a direção

1.  Na planilha, abra **Agenda Lab \> Gerar relatório de uso (ano)**.
2.  Digite o ano (ex.: 2027) e clique em OK.
3.  A aba "Relatório 2027" é criada com o uso por recurso, por mês e por usuário: reservas, horas reservadas, horas usadas (com check-in), faltas, taxa de faltas e cancelamentos.
4.  Com a aba aberta, use **File \> Download \> PDF** (ou Excel) para enviar à direção.

Gerar de novo o mesmo ano substitui a aba anterior.

### 8.4 Atualizações do sistema

As atualizações de código são feitas pela Joyce. Depois de uma atualização, pode ser necessário rodar **Agenda Lab \> 1. Configurar / atualizar planilha**, que acrescenta colunas e opções novas sem apagar dados.

## 9. QR codes nos equipamentos

O QR code permite ao usuário fazer o check-in lendo o código com a câmera do celular, ao lado do equipamento.

1.  Monte o endereço de cada recurso: `https://script.google.com/a/macros/usp.br/s/AKfycbxcj4eBO2vm6-idDQ5gsNyZZc1hlibFsbB1OWH3oRg-swSXcvBeYPP3xCTYcdtvu7TQ/exec?q=ID`. Exemplo: `https://script.google.com/a/macros/usp.br/s/AKfycbxcj4eBO2vm6-idDQ5gsNyZZc1hlibFsbB1OWH3oRg-swSXcvBeYPP3xCTYcdtvu7TQ/exec?q=TERMO1`.
2.  Gere um QR code com esse endereço em qualquer gerador gratuito.
3.  Imprima com o nome do equipamento e fixe junto a ele.

O QR funciona só com a conta USP do usuário e só quando ele tem uma reserva com check-in aberto naquele equipamento.

## 10. Problemas comuns e soluções

| Situação                                                  | Causa provável                                                                                             | Solução                                                                                                           |
|-----------------------------------------------------------|------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| Usuário vê "seu e-mail não está cadastrado"               | E-mail ausente ou diferente na aba Usuarios; ou navegador com outra conta Google                           | Comparar o e-mail exibido no aviso com a aba Usuarios; pedir que abra o link em janela anônima só com a conta USP; se não estiver cadastrado, que use Solicitar acesso |
| Usuário não recebeu o lembrete                            | E-mail na caixa de spam ou de promoções; reserva feita depois do horário do lembrete; cota diária esgotada | Pedir que procure no spam e marque como "não é spam"; verificar a cota pelo menu                                  |
| O link de check-in do e-mail diz "prazo encerrado"        | Passaram 60 minutos do início                                                                              | A reserva vira falta. Se houver justificativa, abonar (seção 6.7)                                                 |
| O link de check-in diz "check-in ainda não aberto"        | Faltam mais de 30 minutos para o início                                                                    | Tentar de novo mais perto do horário                                                                              |
| Usuário suspenso contesta                                 | Três faltas no semestre                                                                                    | Analisar as faltas na aba Administração; abonar se o critério permitir \[A DEFINIR\]                              |
| Aluno reservou o equipamento ou a duração errada          | Erro de reserva                                                                                            | Mover (seção 6.3) ou cancelar os blocos que sobram (seção 6.5)                                                    |
| Aluno terminou antes e quer liberar o horário             | Alunos não cancelam reservas em uso                                                                        | A equipe cancela a reserva (seção 6.5)                                                                            |
| Pernoite recusado                                         | A manhã seguinte já está reservada por outra pessoa                                                        | Escolher outro equipamento ou conversar com quem reservou a manhã                                                 |
| "Limite de N horas por pessoa por dia"                    | Regra MaxPorDia do equipamento                                                                             | Se for justificado, a equipe reserva em nome do aluno                                                             |
| Feriado aparece no dia errado                             | Data digitada com dia e mês trocados                                                                       | Conferir a data na aba Bloqueios; a planilha deve estar com File \> Settings \> Locale = Brazil                   |
| Mudança na planilha não aparece no app                    | Página desatualizada                                                                                       | Recarregar o app                                                                                                  |
| Reservas não estão sendo liberadas nem lembretes enviados | Processo automático desligado                                                                              | Usar "Processar agora (teste)"; se não resolver, avisar a Joyce                                                   |

## 11. O que nunca fazer

- Apagar linhas das abas Reservas, Usuarios ou Recursos. Use status CANCELADA ou Ativo = NAO.
- Renomear, reordenar ou apagar colunas, ou renomear as abas.
- Alterar o ID ou o Tipo de um recurso que já tem reservas.
- Compartilhar a planilha com alunos. Eles usam só o link do app.
- Abrir o editor do Apps Script e alterar o código, ou criar uma "New deployment": isso troca o link do app e quebra os links já divulgados.
- Digitar datas fora do padrão dd/mm/aaaa na aba Bloqueios.

## 12. Contingência

- **App fora do ar ou com erro:** anotar a mensagem de erro e avisar a Joyce. Enquanto isso, registrar as reservas do dia em papel e lançar no app (em nome dos usuários) quando voltar a funcionar.
- **E-mails não estão chegando:** verificar a cota pelo menu. O app continua funcionando; o check-in pode ser feito pelo próprio app.
- **Mudança de responsável pelo sistema:** o app roda pela conta da Joyce. Se ela deixar de ser a responsável, outra pessoa precisa reinstalar o sistema a partir da planilha, seguindo o guia técnico de instalação (com a Joyce).

## 13. Critérios operacionais \[A DEFINIR\]

O sistema dá à equipe ferramentas de exceção. Para que sejam usadas de forma igual por todos, a coordenação precisa definir:

| Tema                              | Pergunta a responder                                                                                                                      | Decisão       |
|-----------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|---------------|
| Abono de falta                    | Em que situações uma falta é abonada (doença, problema no equipamento, aviso prévio por e-mail)? Quem decide: a técnica ou a coordenação? | \[A DEFINIR\] |
| Tolerância para "Registrar falta" | Quanto tempo a técnica espera, numa reserva verde sem ninguém, antes de registrar falta?                                                  | \[A DEFINIR\] |
| Reserva em nome de usuários       | Quando a equipe reserva por um aluno (pedido por e-mail? só casos excepcionais?) e se reservas de longo prazo exigem justificativa        | \[A DEFINIR\] |
| Prioridade em conflitos           | Há preferência em algum caso (prazo de defesa, equipamento comprado por um projeto específico, cursos)?                                   | \[A DEFINIR\] |
| Usuários externos                 | Pessoas sem conta USP podem usar o laboratório? Como reservam?                                                                            | \[A DEFINIR\] |
| Aprovação de acesso | Quem aprova as solicitações e com que critério (vínculo com projeto do laboratório? aval do(a) orientador(a)?) | \[A DEFINIR\] |

## 14. Contatos

| Assunto                                        | Contato                          |
|------------------------------------------------|----------------------------------|
| Coordenação do laboratório e decisões de regra | \[A DEFINIR\]                    |
| Sistema (erros, atualizações, novas funções)   | Responsável pelo sistema (ver README)  |
| Equipe técnica do laboratório                  | \[A DEFINIR\]                    |
