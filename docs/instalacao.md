# Agenda do Lab de Biologia Molecular (MZUSP): guia de instalação e uso

Versão 1.1, 30/11/2026. Este guia é para Joyce e para a equipe técnica.

## O que o sistema faz

O aluno abre o link, entra com a conta USP e vê a agenda da semana. Ele pode navegar pelos próximos 12 meses com as setas, o botão "Hoje" ou o seletor de data. Bancadas, capelas e banhos são reservados por turno (manhã das 8h às 12h, tarde das 13h às 16h). Qubit, Nanodrop, sonicador, concentrador, eletroforese (duas reservas independentes: cuba pequena e cuba média), os quatro termocicladores e o Real Time são reservados por hora, até as 16h. Um equipamento pode encerrar mais cedo (coluna FimDia).

Nos equipamentos por hora, o aluno escolhe a duração ou um programa da aba Programas, e o app reserva as horas seguidas de uma vez. Nos recursos marcados para pernoite (termocicladores, Real Time e Banhos agitados), o aluno pode deixar uma corrida ou incubação durante a noite. Nos equipamentos por hora, isso acontece quando o programa passa do fechamento. Nos banhos, ele marca "Incubação pernoite" ao reservar a tarde. Nos dois casos, a manhã do próximo dia útil fica reservada automaticamente para a mesma pessoa retirar as amostras, já em uso e sem check-in. Se o pernoite for cancelado ou virar falta, essa manhã é liberada.

Os alunos reservam com até 7 dias de antecedência. A administração reserva com até 1 ano.

O check-in é obrigatório e pode ser feito pelo link do e-mail, pelo app ou pelo QR code. Ele fica aberto de 30 minutos antes até 60 minutos depois do início. Nas reservas feitas em cima da hora, os 60 minutos contam a partir do momento da reserva. Nenhuma reserva nasce como "presente". Sem check-in, a reserva é liberada e vira falta. A cada 3 faltas no semestre, o aluno fica 7 dias sem poder reservar.

As cores da agenda são:
- branco com borda verde: livre;
- azul: sua reserva;
- laranja: reservado, aguardando check-in;
- verde com ✓: em uso;
- cinza listrado: bloqueado;
- ☾: pernoite.

## Modo administração (usuários com Papel = admin)

O app mostra a aba **Administração** e libera estas ações na agenda:

- **Reservar em nome de alguém:** toque numa célula livre e escolha a pessoa em "Reservar para". Sem limite de antecedência e sem as regras de MaxPorDia, observação obrigatória e suspensão. A pessoa recebe um e-mail.
- **Mover ou alterar:** toque na reserva e escolha outro recurso, outra data ou outro horário. O app verifica conflitos e avisa a pessoa.
- **Registrar check-in** por quem está no laboratório sem celular.
- **Registrar falta:** para uma reserva em verde cuja pessoa não está usando o recurso. O horário é liberado na hora e a falta conta para a suspensão.
- **Cancelar:** libera o horário sem contar falta.
- **Abonar falta:** na aba Administração, que lista as faltas do semestre e a situação de cada usuário. A suspensão é recalculada.

Os alunos veem só as próprias faltas. A agenda mostra apenas as reservas ativas e as em uso.

## Atualizar da versão 1.0 para a 1.1

1. No editor do Apps Script, substitua todo o conteúdo de `Code.gs` e de `Index` pelos arquivos novos e salve.
2. Na planilha, recarregue a página e escolha **Agenda Lab > 1. Configurar / atualizar planilha**. Isso:
   - acrescenta as colunas novas, os equipamentos de PCR e as duas cubas de eletroforese em Recursos, e desativa o recurso antigo "Eletroforese";
   - cria a aba Programas e as chaves novas em Config;
   - corrige o Carnaval e o 9 de julho, que tinham sido gravados com dia e mês trocados;
   - acrescenta os feriados até dezembro de 2027;
   - muda a tarde para 13h–16h e o fim dos equipamentos para 16h, se esses valores ainda forem os padrões.

   Nenhuma reserva, usuário ou ajuste feito por vocês é apagado.
3. Em **File > Settings > Locale**, escolha **Brazil**, para que as datas digitadas à mão sejam lidas como dia/mês.
4. **Deploy > Manage deployments >** ícone de lápis na implantação existente **> Version: New version > Deploy**. O endereço do app continua o mesmo.

## Aba Recursos: colunas de regra (preencher só onde fizer sentido)

| Coluna | Exemplo | Efeito |
|---|---|---|
| FimDia | `15:00` | O recurso encerra mais cedo que o horário geral. |
| MaxPorDia | `2` | Máximo de blocos por pessoa por dia (horas ou turnos). |
| ObsObrigatoria | `SIM` | O aluno precisa informar a atividade e o número de amostras. |
| Instrucoes | "Reserve 1 h para até 24 amostras" | Texto exibido na tela de reserva. |
| Pernoite | `SIM` | Permite corrida ou incubação durante a noite, com a manhã seguinte reservada para a retirada. Vem marcado nos termocicladores, no Real Time e nos Banhos agitados. |

**Pendente:** descrever as limitações do Termociclador 4 (Esco) na coluna Instrucoes, depois de consultar as técnicas.

## Aba Programas

Uma linha por protocolo: **Recurso** (ID do equipamento, por exemplo `RT`; `TERMO*` para os quatro termocicladores; `ELET*` para as duas cubas), **Programa** (nome), **DuracaoMin** (duração total em minutos) e **Observação**. O aluno escolhe o programa e o app reserva as horas necessárias, arredondadas para cima. Com a aba vazia, o aluno escolhe a duração manualmente.

## Administração do dia a dia

- **Novo aluno:** uma linha em Usuarios (e-mail USP exato, nome completo, `aluno`, `SIM`). **Saída:** mudar Ativo para `NAO`.
- **Manutenção ou feriado:** uma linha em Bloqueios (ID do recurso ou `TODOS`).
- **Desativar um equipamento:** mudar Ativo para `NAO` em Recursos. Não apague a linha.
- **Mudar regras gerais:** aba Config. Atualize `SEMESTRE_INICIO` no começo de cada semestre.
- **Relatório anual (direção):** menu **Agenda Lab > Gerar relatório de uso (ano)**. Cria a aba "Relatório AAAA" com uso por recurso, por mês e por usuário (reservas, horas reservadas e usadas, faltas, cancelamentos). Para enviar: File > Download > PDF ou Excel. A aba Reservas guarda o histórico completo para outras análises.

**Não renomeie nem reordene colunas** e não compartilhe a planilha com os alunos.

## Instalação do zero

Os arquivos de código (`Code.gs`, `Index.html` e `appsscript.json`) não ficam neste repositório. Peça a versão atual às responsáveis pelo sistema (ver README).

1. Crie uma planilha nova no Drive e abra **Extensions > Apps Script**.
2. Cole `Code.gs`, crie o arquivo HTML `Index` e cole `Index.html`. Salve.
3. Em Project Settings, defina o fuso horário (GMT-03:00) São Paulo.
4. Rode a função `onOpen` uma vez pelo editor e autorize todas as permissões (Select all).
5. Na planilha, escolha **Agenda Lab > 1. Configurar / atualizar planilha**. Depois, em **File > Settings > Locale**, escolha **Brazil**.
6. Preencha Usuarios e confira Recursos, Programas e Bloqueios.
7. **Deploy > New deployment > Web app**, com Execute as = **Me** e Who has access = **Anyone within** o domínio USP. Abra o URL `/exec` uma vez.
8. Escolha **Agenda Lab > 2. Ativar lembretes e liberação automática**.
9. Teste com duas contas antes de divulgar.

**QR code (opcional):** `URL_DO_APP?q=ID_DO_RECURSO`, por exemplo `...exec?q=TERMO1`.

## Limites conhecidos

- O app roda e envia e-mails em nome da conta que fez a implantação. Se essa pessoa sair da USP, alguém precisa implantar de novo.
- O check-in à distância só é detectado se alguém da equipe notar o recurso vazio. Nesse caso, use **Registrar falta**.
- A liberação e os lembretes podem atrasar até 10 minutos.
- Não há lista de espera nem aprovação prévia de reservas.
