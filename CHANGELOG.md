# Histórico de versões

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/);
versões seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

- **MAJOR** (2.0.0): mudança que altera resultados ou é incompatível com a versão anterior.
- **MINOR** (1.1.0): nova etapa, opção ou funcionalidade compatível.
- **PATCH** (1.0.1): correção de erro, texto ou formatação.

## [Não lançado]

## [1.1.0] - 2026-11-30
### Adicionado
- Modo administração (papel `admin`): reservar em nome de usuários, mover reservas, registrar check-in ou falta, cancelar e abonar faltas; aba Administração com faltas do semestre e situação de cada usuário.
- Agenda consultável por 12 meses (setas, botão "Hoje", seletor de data); administração reserva até 1 ano à frente.
- Colunas de regra por recurso: `FimDia`, `MaxPorDia`, `ObsObrigatoria`, `Instrucoes`, `Pernoite`.
- Termocicladores 1–3 (Thermo), 4 (Esco) e Real Time; eletroforese dividida em cuba pequena e cuba média.
- Aba Programas: duração por protocolo, com reserva automática das horas seguidas.
- Reserva de várias horas seguidas em uma única operação.
- Pernoite (termocicladores, Real Time, banhos agitados) com a manhã do próximo dia útil reservada para retirada das amostras.
- Relatório anual de uso (menu Agenda Lab > Gerar relatório de uso).
- Feriados até dezembro de 2027.

### Alterado
- Fechamento geral às 16h (tarde 13h–16h; último bloco por hora 15h–16h).
- Cores de status com mais contraste (livre, sua reserva, reservado, em uso, bloqueado).
- Nenhuma reserva nasce com check-in: reservas em cima da hora têm 60 min contados a partir da reserva.
- "Configurar planilha" passou a atualizar planilhas existentes sem apagar dados.

### Corrigido
- Feriados gravados com dia e mês trocados em planilhas com localidade en_US (Carnaval e 9 de julho de 2027).

## [1.0.0] - 2026-11-27
### Adicionado
- Versão inicial: agenda semanal por turno e por hora, login com conta USP, check-in por e-mail, app ou QR code, lembretes, liberação automática de reservas sem check-in, contagem de faltas e suspensão.
