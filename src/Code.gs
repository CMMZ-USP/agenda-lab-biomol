/**
 * Agenda do Laboratório de Biologia Molecular – MZUSP
 * Versão 1.1 – novembro de 2026 (modo administração)
 *
 * Regras implementadas:
 *  - login com conta USP; só reserva quem está na aba Usuarios (Ativo = SIM);
 *  - bancadas, capelas e banhos por turno (manhã/tarde); equipamentos por hora;
 *  - antecedência máxima configurável (padrão 7 dias), só dias úteis, respeita Bloqueios;
 *  - uma pessoa não reserva dois recursos do mesmo Grupo no mesmo horário (ex.: duas bancadas);
 *  - check-in pelo celular (link do e-mail, botão no app ou QR code na bancada);
 *  - sem check-in até PRAZO_CHECKIN_MIN após o início, a reserva é liberada e vira FALTA;
 *  - a cada LIMITE_FALTAS faltas no semestre, SUSPENSAO_DIAS dias sem poder reservar;
 *  - lembretes por e-mail na véspera e antes do horário;
 *  - administração (Papel = admin): reserva em nome de usuários, move, cancela, faz check-in e abona faltas,
 *    sem o limite de antecedência e sem o bloqueio por suspensão.
 *
 * Os parâmetros ficam na aba Config da planilha. Não mude a ordem nem o nome das colunas.
 */

const ABAS = {
  CONFIG: 'Config',
  RECURSOS: 'Recursos',
  USUARIOS: 'Usuarios',
  RESERVAS: 'Reservas',
  BLOQUEIOS: 'Bloqueios',
  PROGRAMAS: 'Programas'
};

const CABECALHOS = {
  Config: ['Chave', 'Valor', 'Descrição'],
  Recursos: ['ID', 'Nome', 'Tipo', 'Grupo', 'Ativo', 'Ordem', 'Observação', 'FimDia', 'MaxPorDia', 'ObsObrigatoria', 'Instrucoes', 'Pernoite'],
  Usuarios: ['Email', 'Nome', 'Papel', 'Ativo'],
  Reservas: ['ID', 'RecursoID', 'Recurso', 'Email', 'Nome', 'Data', 'Inicio', 'Fim', 'Status',
             'CriadaEm', 'CheckinEm', 'Token', 'LembreteVespera', 'LembreteAntes', 'Obs'],
  Bloqueios: ['RecursoID', 'DataInicio', 'DataFim', 'Motivo'],
  Programas: ['Recurso', 'Programa', 'DuracaoMin', 'Observação']
};

const CONFIG_PADRAO = [
  ['NOME_LAB', 'Laboratório de Biologia Molecular – MZUSP', 'Nome exibido no app e nos e-mails'],
  ['TURNO_MANHA', '08:00-12:00', 'Horário do turno da manhã (HH:MM-HH:MM)'],
  ['TURNO_TARDE', '13:00-16:00', 'Horário do turno da tarde (HH:MM-HH:MM)'],
  ['HORA_INICIO', '8', 'Primeira hora reservável nos equipamentos por hora'],
  ['HORA_FIM', '16', 'Hora em que termina o último bloco dos equipamentos por hora'],
  ['ANTECEDENCIA_DIAS', '7', 'Quantos dias à frente se pode reservar'],
  ['PRAZO_CHECKIN_MIN', '60', 'Minutos após o início para fazer check-in antes da liberação'],
  ['CHECKIN_ABRE_MIN', '30', 'Minutos antes do início em que o check-in já é aceito'],
  ['LEMBRETE_VESPERA_HORA', '17', 'Hora (0-23) em que sai o lembrete da véspera'],
  ['LEMBRETE_ANTES_MIN', '60', 'Minutos antes do início para o segundo lembrete'],
  ['LIMITE_FALTAS', '3', 'Número de faltas que gera suspensão'],
  ['SUSPENSAO_DIAS', '7', 'Dias sem poder reservar após atingir o limite'],
  ['SEMESTRE_INICIO', '2026-12-01', 'Faltas contadas a partir desta data (AAAA-MM-DD)'],
  ['EMAIL_RESPONSAVEL', '', 'Recebe cópia dos avisos de falta (opcional)'],
  ['URL_APP', '', 'Endereço do app (preenchido automaticamente no primeiro acesso)'],
  ['HORIZONTE_ADMIN_DIAS', '365', 'Até quantos dias à frente a administração pode reservar'],
  ['VISUALIZACAO_DIAS', '365', 'Até quantos dias à frente a agenda pode ser consultada']
];

const RECURSOS_PADRAO = [
  ['BAN1', 'Bancada 1', 'Turno', 'Bancada', 'SIM', 1, '', '', '', '', '', ''],
  ['BAN2', 'Bancada 2', 'Turno', 'Bancada', 'SIM', 2, '', '', '', '', '', ''],
  ['BAN3', 'Bancada 3', 'Turno', 'Bancada', 'SIM', 3, '', '', '', '', '', ''],
  ['BAN4', 'Bancada 4', 'Turno', 'Bancada', 'SIM', 4, '', '', '', '', '', ''],
  ['CAP1', 'Capela hDNA 1', 'Turno', 'Capela', 'SIM', 5, '', '', '', '', '', ''],
  ['CAP2', 'Capela hDNA 2', 'Turno', 'Capela', 'SIM', 6, '', '', '', '', '', ''],
  ['BAN-AG1', 'Banho agitado 1', 'Turno', '', 'SIM', 7, '', '', '', '', '', 'SIM'],
  ['BAN-AG2', 'Banho agitado 2', 'Turno', '', 'SIM', 8, '', '', '', '', '', 'SIM'],
  ['QUBIT', 'Qubit', 'Hora', '', 'SIM', 9, '', '', '', '', '', ''],
  ['NANO', 'Nanodrop', 'Hora', '', 'SIM', 10, 'Avaliar se continua agendável', '', ''],
  ['SONIC', 'Sonicador', 'Hora', '', 'SIM', 11, '', '', '', '', '', ''],
  ['CONC', 'Concentrador', 'Hora', '', 'SIM', 12, '', '', '', '', '', ''],
  ['ELET-P', 'Eletroforese – cuba pequena', 'Hora', '', 'SIM', 13, '', '', '', '', 'Some o tempo de preparo do gel, polimerização e corrida. Ex.: montar gel + polimerizar + corrida de 40 min ≈ 2 h. Use a lista de Programas, se houver.', ''],
  ['ELET-M', 'Eletroforese – cuba média', 'Hora', '', 'SIM', 13.5, '', '', '', '', 'Some o tempo de preparo do gel, polimerização e corrida. Ex.: montar gel + polimerizar + corrida de 40 min ≈ 2 h. Use a lista de Programas, se houver.', ''],
  ['TERMO1', 'Termociclador 1 (Thermo)', 'Hora', '', 'SIM', 14, '', '', '', '', '', 'SIM'],
  ['TERMO2', 'Termociclador 2 (Thermo)', 'Hora', '', 'SIM', 15, '', '', '', '', '', 'SIM'],
  ['TERMO3', 'Termociclador 3 (Thermo)', 'Hora', '', 'SIM', 16, '', '', '', '', '', 'SIM'],
  ['TERMO4', 'Termociclador 4 (Esco)', 'Hora', '', 'SIM', 17, '', '', '', '', 'Esco: não faz todos os programas dos Thermo (detalhar)', 'SIM'],
  ['RT', 'Real Time', 'Hora', '', 'SIM', 18, '', '', '', '', '', 'SIM']
];

// Aba Programas começa vazia. Recurso = ID de um recurso (ex.: RT) ou prefixo com * (TERMO* = todos os termocicladores).
const PROGRAMAS_PADRAO = [];

// Feriados nacionais e de São Paulo (conferir com o calendário USP e acrescentar recessos)
const BLOQUEIOS_PADRAO = [
  ['TODOS', '24/12/2026', '01/01/2027', 'Recesso de fim de ano (conferir)'],
  ['TODOS', '25/01/2027', '25/01/2027', 'Aniversário de São Paulo'],
  ['TODOS', '08/02/2027', '10/02/2027', 'Carnaval'],
  ['TODOS', '26/03/2027', '26/03/2027', 'Sexta-feira Santa'],
  ['TODOS', '21/04/2027', '21/04/2027', 'Tiradentes'],
  ['TODOS', '27/05/2027', '27/05/2027', 'Corpus Christi'],
  ['TODOS', '09/07/2027', '09/07/2027', 'Revolução Constitucionalista'],
  ['TODOS', '07/09/2027', '07/09/2027', 'Independência'],
  ['TODOS', '12/10/2027', '12/10/2027', 'Nossa Senhora Aparecida'],
  ['TODOS', '02/11/2027', '02/11/2027', 'Finados'],
  ['TODOS', '15/11/2027', '15/11/2027', 'Proclamação da República'],
  ['TODOS', '24/12/2027', '31/12/2027', 'Recesso de fim de ano (conferir)']
];

const STATUS = {
  ATIVA: 'ATIVA',          // reservada, aguardando check-in
  PRESENTE: 'PRESENTE',    // check-in feito
  CANCELADA: 'CANCELADA',  // cancelada pelo usuário ou admin
  FALTA: 'FALTA',          // liberada por falta de check-in
  ABONADA: 'ABONADA'       // falta abonada pela administração (editar na planilha)
};

/* ======================================================================
 * Menu da planilha e instalação
 * ==================================================================== */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Agenda Lab')
    .addItem('1. Configurar / atualizar planilha', 'configurar')
    .addItem('2. Ativar lembretes e liberação automática', 'instalarGatilhos')
    .addSeparator()
    .addItem('Processar agora (teste)', 'processar')
    .addItem('Gerar relatório de uso (ano)', 'gerarRelatorio')
    .addItem('Ver cota de e-mails de hoje', 'verCota')
    .addToUi();
}

function configurar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());
  const email = Session.getActiveUser().getEmail();

  criarAba_(ss, ABAS.CONFIG, CONFIG_PADRAO);
  criarAba_(ss, ABAS.RECURSOS, RECURSOS_PADRAO);
  criarAba_(ss, ABAS.USUARIOS, [[email, 'Administração', 'admin', 'SIM']]);
  criarAba_(ss, ABAS.RESERVAS, []);
  criarAba_(ss, ABAS.BLOQUEIOS, bloqueiosComoDatas_(BLOQUEIOS_PADRAO));
  criarAba_(ss, ABAS.PROGRAMAS, PROGRAMAS_PADRAO);

  // Formatos: texto puro onde o app grava datas e horas, para evitar conversões automáticas
  ss.getSheetByName(ABAS.CONFIG).getRange('B:B').setNumberFormat('@');
  ss.getSheetByName(ABAS.RESERVAS).getRange('A:O').setNumberFormat('@');
  ss.getSheetByName(ABAS.BLOQUEIOS).getRange('B:C').setNumberFormat('dd/mm/yyyy');

  // Listas suspensas
  validar_(ss.getSheetByName(ABAS.RECURSOS).getRange('C2:C200'), ['Turno', 'Hora']);
  validar_(ss.getSheetByName(ABAS.RECURSOS).getRange('E2:E200'), ['SIM', 'NAO']);
  validar_(ss.getSheetByName(ABAS.RECURSOS).getRange('J2:J200'), ['SIM', 'NAO']);
  validar_(ss.getSheetByName(ABAS.RECURSOS).getRange('L2:L200'), ['SIM', 'NAO']);
  validar_(ss.getSheetByName(ABAS.USUARIOS).getRange('C2:C500'), ['aluno', 'admin']);
  validar_(ss.getSheetByName(ABAS.USUARIOS).getRange('D2:D500'), ['SIM', 'NAO']);
  validar_(ss.getSheetByName(ABAS.RESERVAS).getRange('I2:I20000'), Object.keys(STATUS));

  const padrao = ss.getSheetByName('Página1') || ss.getSheetByName('Sheet1');
  if (padrao && ss.getSheets().length > 1 && padrao.getLastRow() === 0) ss.deleteSheet(padrao);

  ss.getSheetByName(ABAS.RECURSOS).getRange('H:H').setNumberFormat('@');
  SpreadsheetApp.getUi().alert(
    'Planilha configurada.\n\nPróximos passos:\n' +
    '1) Cadastre os usuários na aba Usuarios (e-mail USP, nome, papel).\n' +
    '2) Confira Config, Recursos e Bloqueios.\n' +
    '3) Menu Agenda Lab > Ativar lembretes e liberação automática.\n' +
    '4) Implantar > Nova implantação > App da Web.');
}

function criarAba_(ss, nome, linhas) {
  let sh = ss.getSheetByName(nome);
  if (sh) { completarAba_(sh, nome); return sh; } // não sobrescreve dados existentes
  sh = ss.insertSheet(nome);
  const cab = CABECALHOS[nome];
  sh.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight('bold').setBackground('#e8eef5');
  sh.setFrozenRows(1);
  if (linhas.length) {
    const rng = sh.getRange(2, 1, linhas.length, cab.length);
    if (nome === ABAS.CONFIG) sh.getRange(2, 2, linhas.length, 1).setNumberFormat('@');
    rng.setValues(linhas);
  }
  sh.autoResizeColumns(1, cab.length);
  return sh;
}

/** Converte 'dd/mm/aaaa' em Date, para a planilha não confundir dia e mês conforme o idioma. */
function bloqueiosComoDatas_(linhas) {
  const d = t => { const [dd, mm, aa] = t.split('/').map(Number); return new Date(aa, mm - 1, dd); };
  return linhas.map(l => [l[0], d(l[1]), d(l[2]), l[3]]);
}

/** Atualização de versão: acrescenta colunas e chaves de Config que ainda não existem, sem mexer no que já está lá. */
function completarAba_(sh, nome) {
  const cab = CABECALHOS[nome];
  const atual = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getDisplayValues()[0].map(c => String(c).trim());
  cab.forEach(c => {
    if (atual.indexOf(c) < 0) {
      const col = atual.filter(Boolean).length + 1;
      sh.getRange(1, col).setValue(c).setFontWeight('bold').setBackground('#e8eef5');
      atual[col - 1] = c;
    }
  });
  if (nome === ABAS.RECURSOS) {
    // acrescenta recursos padrão novos (pelo ID); recursos removidos de propósito devem ficar com Ativo = NAO
    const ids = sh.getDataRange().getDisplayValues().map(l => String(l[0]).trim());
    const novos = RECURSOS_PADRAO.filter(l => ids.indexOf(l[0]) < 0);
    if (novos.length) sh.getRange(sh.getLastRow() + 1, 1, novos.length, novos[0].length).setValues(novos);
    // v1.1: eletroforese dividida em cuba pequena e cuba média; o recurso antigo é desativado
    const iElet = ids.indexOf('ELET');
    if (iElet > 0 && novos.some(l => l[0] === 'ELET-P')) sh.getRange(iElet + 1, 5).setValue('NAO');
    // liga Pernoite nos recursos padrão que o têm, se a célula estiver vazia
    const cabAtual = sh.getRange(1, 1, 1, sh.getLastColumn()).getDisplayValues()[0];
    const colP = cabAtual.indexOf('Pernoite') + 1;
    if (colP > 0) {
      sh.getDataRange().getDisplayValues().forEach((l, i) => {
        const p = RECURSOS_PADRAO.find(x => x[0] === String(l[0]).trim());
        if (i > 0 && p && p[11] === 'SIM' && !String(l[colP - 1]).trim()) sh.getRange(i + 1, colP).setValue('SIM');
      });
    }
  }
  if (nome === ABAS.BLOQUEIOS) {
    // corrige datas de feriados padrão gravadas com dia e mês trocados (versão 1.0 em planilha en_US)
    const linhas = sh.getDataRange().getDisplayValues();
    linhas.forEach((l, i) => {
      if (i === 0) return;
      const padrao = BLOQUEIOS_PADRAO.filter(p => p[3] === String(l[3]).trim());
      if (padrao.length !== 1) return;
      const correto = bloqueiosComoDatas_(padrao)[0];
      sh.getRange(i + 1, 2, 1, 2).setNumberFormat('dd/mm/yyyy').setValues([[correto[1], correto[2]]]);
    });
    // acrescenta feriados padrão ainda não cadastrados (compara pela data de início)
    const existentes = sh.getDataRange().getDisplayValues().map(l => normData_(l[1]));
    const novos = BLOQUEIOS_PADRAO.filter(l => existentes.indexOf(normData_(l[1])) < 0);
    if (novos.length) {
      const r = sh.getLastRow() + 1;
      sh.getRange(r, 2, novos.length, 2).setNumberFormat('dd/mm/yyyy');
      sh.getRange(r, 1, novos.length, 4).setValues(bloqueiosComoDatas_(novos));
    }
  }
  if (nome === ABAS.CONFIG) {
    // v1.1: fechamento às 16h, se a planilha ainda tiver os valores padrão da v1.0
    const antigos = { TURNO_TARDE: '13:00-17:00', HORA_FIM: '18' };
    sh.getDataRange().getDisplayValues().forEach((l, i) => {
      const k = String(l[0]).trim();
      if (antigos[k] !== undefined && String(l[1]).trim() === antigos[k]) {
        const novo = CONFIG_PADRAO.find(p => p[0] === k)[1];
        sh.getRange(i + 1, 2).setNumberFormat('@').setValue(novo);
      }
    });
    const chaves = sh.getDataRange().getDisplayValues().map(l => String(l[0]).trim());
    CONFIG_PADRAO.filter(l => chaves.indexOf(l[0]) < 0).forEach(l => {
      const r = sh.getLastRow() + 1;
      sh.getRange(r, 2).setNumberFormat('@');
      sh.getRange(r, 1, 1, 3).setValues([l]);
    });
  }
}

function validar_(range, valores) {
  range.setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(valores, true).setAllowInvalid(false).build());
}

function instalarGatilhos() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'processar')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('processar').timeBased().everyMinutes(10).create();
  SpreadsheetApp.getUi().alert('Gatilho ativado: lembretes e liberações serão processados a cada 10 minutos.');
}

/**
 * Relatório de uso para prestação de contas: cria (ou refaz) a aba "Relatório AAAA" com
 * uso por recurso, uso por mês e reservas/faltas por usuário. Horas = duração das reservas.
 */
function gerarRelatorio() {
  const ui = SpreadsheetApp.getUi();
  const resp = ui.prompt('Relatório de uso', 'Ano (ex.: 2027):', ui.ButtonSet.OK_CANCEL);
  if (resp.getSelectedButton() !== ui.Button.OK) return;
  const ano = String(resp.getResponseText()).trim();
  if (!/^\d{4}$/.test(ano)) { ui.alert('Ano inválido.'); return; }
  const nome = montarRelatorio_(ano);
  ui.alert('Relatório criado na aba "' + nome + '". Para enviar à direção: File > Download > PDF ou Excel.');
}

function montarRelatorio_(ano) {
  const ss = planilha_();
  const doAno = reservas_().filter(r => r.Data.slice(0, 4) === ano && !/\(ref /.test(r.Obs || ''));
  const horas = r => {
    const [h1, m1] = r.Inicio.split(':').map(Number), [h2, m2] = r.Fim.split(':').map(Number);
    return Math.max(0, (h2 * 60 + m2 - h1 * 60 - m1) / 60);
  };
  const usou = r => r.Status === STATUS.PRESENTE;
  const conta = (lista, chave) => {
    const m = {};
    lista.forEach(r => {
      const k = chave(r);
      const o = m[k] || (m[k] = { reservas: 0, horas: 0, horasUso: 0, faltas: 0, cancel: 0, pessoas: {}, fk: {} });
      if (r.Status === STATUS.CANCELADA) { o.cancel++; return; }
      o.reservas++; o.horas += horas(r); o.pessoas[r.Email] = 1;
      if (usou(r)) o.horasUso += horas(r);
      // horas seguidas perdidas do mesmo recurso no mesmo dia = 1 falta (mesma regra da suspensão)
      const fk = r.Email + '|' + r.Data + '|' + r.RecursoID;
      if (r.Status === STATUS.FALTA && !o.fk[fk]) { o.fk[fk] = 1; o.faltas++; }
    });
    return m;
  };
  const pct = (a, b) => b ? Math.round(100 * a / b) + '%' : '–';
  const linhas = [];
  linhas.push(['Relatório de uso – ' + cfg_().nomeLab + ' – ' + ano], ['Gerado em ' + agoraTxt_() +
    '. Horas usadas = reservas com check-in. Reservas canceladas não entram nos totais de uso.'], []);

  linhas.push(['USO POR RECURSO'], ['Recurso', 'Reservas', 'Horas reservadas', 'Horas usadas', 'Faltas', 'Taxa de faltas', 'Usuários distintos', 'Cancelamentos']);
  const porRec = conta(doAno, r => r.Recurso);
  Object.keys(porRec).sort().forEach(k => { const o = porRec[k];
    linhas.push([k, o.reservas, o.horas, o.horasUso, o.faltas, pct(o.faltas, o.reservas), Object.keys(o.pessoas).length, o.cancel]); });
  linhas.push([]);

  linhas.push(['USO POR MÊS'], ['Mês', 'Reservas', 'Horas reservadas', 'Horas usadas', 'Faltas', 'Taxa de faltas', 'Usuários distintos', 'Cancelamentos']);
  const porMes = conta(doAno, r => r.Data.slice(0, 7));
  Object.keys(porMes).sort().forEach(k => { const o = porMes[k];
    linhas.push([k.slice(5) + '/' + ano, o.reservas, o.horas, o.horasUso, o.faltas, pct(o.faltas, o.reservas), Object.keys(o.pessoas).length, o.cancel]); });
  linhas.push([]);

  linhas.push(['POR USUÁRIO'], ['Nome', 'Reservas', 'Horas reservadas', 'Horas usadas', 'Faltas', 'Taxa de faltas', '', 'Cancelamentos']);
  const nomes = {}; doAno.forEach(r => { nomes[r.Email] = r.Nome; });
  const porUsu = conta(doAno, r => r.Email);
  Object.keys(porUsu).sort((a, b) => String(nomes[a]).localeCompare(String(nomes[b]))).forEach(k => { const o = porUsu[k];
    linhas.push([nomes[k] || k, o.reservas, o.horas, o.horasUso, o.faltas, pct(o.faltas, o.reservas), '', o.cancel]); });

  const titulo = 'Relatório ' + ano;
  let sh = ss.getSheetByName(titulo);
  if (sh) sh.clear(); else sh = ss.insertSheet(titulo);
  const larg = 8;
  const dados = linhas.map(l => { const x = l.slice(); while (x.length < larg) x.push(''); return x; });
  sh.getRange(1, 1, dados.length, larg).setValues(dados);
  sh.getRange(1, 1).setFontWeight('bold').setFontSize(13);
  dados.forEach((l, i) => {
    if (/^(USO POR|POR USUÁRIO)/.test(l[0])) sh.getRange(i + 1, 1).setFontWeight('bold');
    if (l[0] === 'Recurso' || l[0] === 'Mês' || l[0] === 'Nome') sh.getRange(i + 1, 1, 1, larg).setFontWeight('bold').setBackground('#e8eef5');
  });
  sh.getRange(1, 3, dados.length, 2).setNumberFormat('0.0');
  sh.autoResizeColumns(1, larg);
  return titulo;
}

function verCota() {
  SpreadsheetApp.getUi().alert('E-mails que ainda podem ser enviados hoje: ' + MailApp.getRemainingDailyQuota());
}

/* ======================================================================
 * Utilidades
 * ==================================================================== */

function planilha_() {
  const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}

function aba_(nome) {
  const sh = planilha_().getSheetByName(nome);
  if (!sh) throw new Error('Aba "' + nome + '" não encontrada. Rode Agenda Lab > Configurar planilha.');
  return sh;
}

function lerTabela_(nome) {
  const valores = aba_(nome).getDataRange().getDisplayValues();
  const cab = valores.shift().map(c => String(c).trim());
  return valores
    .map((linha, i) => {
      const o = { _linha: i + 2 };
      cab.forEach((c, j) => { o[c] = String(linha[j] === undefined ? '' : linha[j]).trim(); });
      return o;
    })
    .filter(o => cab.some(c => o[c] !== ''));
}

function gravarCampo_(nomeAba, linha, campo, valor) {
  const col = CABECALHOS[nomeAba].indexOf(campo) + 1;
  if (col < 1) throw new Error('Campo inexistente: ' + campo);
  aba_(nomeAba).getRange(linha, col).setNumberFormat('@').setValue(String(valor));
}

const pad_ = n => String(n).padStart(2, '0');
const tz_ = () => Session.getScriptTimeZone();
const agoraTxt_ = () => Utilities.formatDate(new Date(), tz_(), 'yyyy-MM-dd HH:mm');
const hoje_ = () => Utilities.formatDate(new Date(), tz_(), 'yyyy-MM-dd');

function normData_(s) {
  s = String(s || '').trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return m[1] + '-' + pad_(m[2]) + '-' + pad_(m[3]);
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return m[3] + '-' + pad_(m[2]) + '-' + pad_(m[1]);
  return '';
}

function normHora_(s) {
  const m = String(s || '').trim().match(/^(\d{1,2}):(\d{2})/);
  return m ? pad_(m[1]) + ':' + m[2] : '';
}

/** Data/hora local do script (America/Sao_Paulo) a partir de 'AAAA-MM-DD' e 'HH:MM'. */
function dt_(data, hora) {
  const [y, mo, d] = data.split('-').map(Number);
  const [h, mi] = (hora || '12:00').split(':').map(Number);
  return new Date(y, mo - 1, d, h, mi, 0);
}

function addDias_(data, n) {
  const d = dt_(data, '12:00');
  d.setDate(d.getDate() + n);
  return Utilities.formatDate(d, tz_(), 'yyyy-MM-dd');
}

const diaSemana_ = data => dt_(data, '12:00').getDay();
const dataBR_ = data => data.split('-').reverse().join('/');
const horaTxt_ = d => Utilities.formatDate(d, tz_(), 'HH:mm');
const sobrepoe_ = (i1, f1, i2, f2) => i1 < f2 && i2 < f1;
const ocupa_ = r => r.Status === STATUS.ATIVA || r.Status === STATUS.PRESENTE;
const ativo_ = v => !/^n/i.test(String(v || 'SIM').trim());

function cfg_() {
  if (cfg_.cache) return cfg_.cache;
  const o = {};
  lerTabela_(ABAS.CONFIG).forEach(r => { o[r.Chave] = r.Valor; });
  const turno = (txt, padrao) => {
    const p = String(txt || padrao).split('-').map(normHora_);
    return { inicio: p[0], fim: p[1] };
  };
  const num = (k, padrao) => (o[k] === undefined || o[k] === '' || isNaN(Number(o[k]))) ? padrao : Number(o[k]);
  cfg_.cache = {
    nomeLab: o.NOME_LAB || 'Laboratório de Biologia Molecular',
    manha: turno(o.TURNO_MANHA, '08:00-12:00'),
    tarde: turno(o.TURNO_TARDE, '13:00-16:00'),
    horaIni: num('HORA_INICIO', 8),
    horaFim: num('HORA_FIM', 16),
    antecedencia: num('ANTECEDENCIA_DIAS', 7),
    prazoCheckin: num('PRAZO_CHECKIN_MIN', 60),
    checkinAbre: num('CHECKIN_ABRE_MIN', 30),
    vesperaHora: num('LEMBRETE_VESPERA_HORA', 17),
    antesMin: num('LEMBRETE_ANTES_MIN', 60),
    limiteFaltas: Math.max(1, num('LIMITE_FALTAS', 3)),
    suspensaoDias: num('SUSPENSAO_DIAS', 7),
    semestreInicio: normData_(o.SEMESTRE_INICIO) || '2000-01-01',
    emailResp: o.EMAIL_RESPONSAVEL || '',
    urlApp: o.URL_APP || '',
    horizonteAdmin: num('HORIZONTE_ADMIN_DIAS', 365),
    visualizacao: num('VISUALIZACAO_DIAS', 365)
  };
  return cfg_.cache;
}

function urlApp_() {
  return cfg_().urlApp || PropertiesService.getScriptProperties().getProperty('URL_APP') || '';
}

function salvarUrl_() {
  try {
    const url = ScriptApp.getService().getUrl();
    if (!url || /\/dev$/.test(url)) return;
    const props = PropertiesService.getScriptProperties();
    if (props.getProperty('URL_APP') !== url) props.setProperty('URL_APP', url);
    const linha = lerTabela_(ABAS.CONFIG).find(r => r.Chave === 'URL_APP');
    if (linha && !linha.Valor) gravarCampo_(ABAS.CONFIG, linha._linha, 'Valor', url);
  } catch (e) { console.warn('salvarUrl_: ' + e); }
}

/* ======================================================================
 * Dados de domínio
 * ==================================================================== */

function recursosAtivos_() {
  return lerTabela_(ABAS.RECURSOS)
    .filter(r => r.ID && ativo_(r.Ativo))
    .sort((a, b) => (Number(a.Ordem) || 999) - (Number(b.Ordem) || 999));
}

const porTurno_ = rec => /^turno/i.test(rec.Tipo);

/**
 * Blocos reserváveis de um recurso. A coluna FimDia (HH:MM, opcional) encerra o recurso mais cedo
 * que o horário geral: corta o turno da tarde (ou a manhã) e os blocos por hora.
 */
function slots_(rec) {
  const c = cfg_();
  const limite = normHora_(rec.FimDia);
  const corta = s => {
    if (!limite) return s;
    if (s.inicio >= limite) return null;
    return { rotulo: s.rotulo, inicio: s.inicio, fim: s.fim > limite ? limite : s.fim };
  };
  let lista;
  if (porTurno_(rec)) {
    lista = [
      { rotulo: 'Manhã', inicio: c.manha.inicio, fim: c.manha.fim },
      { rotulo: 'Tarde', inicio: c.tarde.inicio, fim: c.tarde.fim }
    ];
  } else {
    lista = [];
    for (let h = c.horaIni; h < c.horaFim; h++) {
      lista.push({ rotulo: pad_(h) + 'h', inicio: pad_(h) + ':00', fim: pad_(h + 1) + ':00' });
    }
    // por hora: só blocos inteiros antes do limite
    if (limite) return lista.filter(s => s.fim <= limite);
  }
  return lista.map(corta).filter(Boolean);
}

function reservas_() {
  return lerTabela_(ABAS.RESERVAS).map(r => {
    r.Data = normData_(r.Data);
    r.Inicio = normHora_(r.Inicio);
    r.Fim = normHora_(r.Fim);
    r.Email = r.Email.toLowerCase();
    r.Status = r.Status.toUpperCase();
    return r;
  }).filter(r => r.ID && r.Data && r.Inicio);
}

function bloqueios_() {
  return lerTabela_(ABAS.BLOQUEIOS).map(b => {
    const ini = normData_(b.DataInicio);
    return { recurso: b.RecursoID || 'TODOS', ini: ini, fim: normData_(b.DataFim) || ini, motivo: b.Motivo || 'Indisponível' };
  }).filter(b => b.ini);
}

function bloqueio_(recursoId, data, lista) {
  return lista.find(b => (b.recurso === 'TODOS' || b.recurso === recursoId) && data >= b.ini && data <= b.fim);
}

function usuario_() {
  const email = String(Session.getActiveUser().getEmail() || '').toLowerCase();
  if (!email) throw new Error('Não foi possível identificar sua conta. Entre com sua conta USP e recarregue a página.');
  const u = lerTabela_(ABAS.USUARIOS).find(r => r.Email.toLowerCase() === email);
  if (!u || !ativo_(u.Ativo)) return { email: email, nome: '', admin: false, cadastrado: false };
  return { email: email, nome: u.Nome || email, admin: /admin/i.test(u.Papel), cadastrado: true };
}

/**
 * Faltas no semestre e eventual suspensão. A cada LIMITE_FALTAS faltas, SUSPENSAO_DIAS dias de suspensão.
 * Várias horas perdidas do mesmo recurso no mesmo dia contam como uma falta.
 */
function situacao_(email, reservas) {
  const c = cfg_();
  const vistos = {};
  const faltas = reservas
    .filter(r => r.Email === email && r.Status === STATUS.FALTA && r.Data >= c.semestreInicio)
    .filter(r => { const k = r.Data + '|' + r.RecursoID; if (vistos[k]) return false; vistos[k] = 1; return true; })
    .map(r => r.Data).sort();
  let ate = '';
  for (let k = c.limiteFaltas; k <= faltas.length; k += c.limiteFaltas) {
    const fim = addDias_(faltas[k - 1], c.suspensaoDias);
    if (fim > ate) ate = fim;
  }
  return { faltas: faltas.length, limite: c.limiteFaltas, suspensoAte: ate > hoje_() ? ate : '' };
}

function janelaCheckin_(r) {
  const c = cfg_();
  const ini = dt_(r.Data, r.Inicio);
  let fecha = ini.getTime() + c.prazoCheckin * 60000;
  // reserva feita (ou movida) depois do início: o prazo conta a partir desse momento
  const m = String(r.CriadaEm || '').match(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})/);
  if (m) fecha = Math.max(fecha, dt_(m[1], m[2]).getTime() + c.prazoCheckin * 60000);
  return {
    abre: new Date(ini.getTime() - c.checkinAbre * 60000),
    fecha: new Date(fecha)
  };
}

function resumoReserva_(r, u) {
  const agora = new Date();
  const j = janelaCheckin_(r);
  const minha = r.Email === u.email;
  const terminou = dt_(r.Data, r.Fim) <= agora;
  return {
    id: r.ID, recursoId: r.RecursoID, recurso: r.Recurso, data: r.Data, inicio: r.Inicio, fim: r.Fim,
    nome: r.Nome, email: u.admin ? r.Email : '', status: r.Status, obs: r.Obs, minha: minha,
    podeCheckin: r.Status === STATUS.ATIVA && agora >= j.abre && (u.admin || (minha && agora <= j.fecha)),
    podeCancelar: (r.Status === STATUS.ATIVA && (u.admin || (minha && agora <= j.fecha))) ||
                  (u.admin && r.Status === STATUS.PRESENTE && !terminou),
    podeMover: u.admin && ocupa_(r) && !terminou,
    podeAbonar: u.admin && r.Status === STATUS.FALTA,
    podeMarcarFalta: u.admin && r.Status === STATUS.PRESENTE && dt_(r.Data, r.Inicio) <= agora,
    prazoCheckin: horaTxt_(j.fecha)
  };
}

function usuariosAtivos_() {
  return lerTabela_(ABAS.USUARIOS)
    .filter(x => x.Email && ativo_(x.Ativo))
    .map(x => ({ email: x.Email.toLowerCase(), nome: x.Nome || x.Email }))
    .sort((a, b) => a.nome.localeCompare(b.nome));
}

function exigirAdmin_() {
  const u = usuario_();
  if (!u.admin) throw new Error('Função restrita à administração do laboratório.');
  return u;
}

/**
 * Verifica se um horário pode ser ocupado por emailAlvo. ignorarId: reserva que está sendo movida.
 * Regras comuns a alunos e administração: dia útil, horário não encerrado, sem bloqueio, sem conflito,
 * uma reserva por Grupo e por pessoa no mesmo horário.
 */
function validarHorario_(rec, data, inicio, emailAlvo, nomeAlvo, reservas, recursos, ignorarId, proprio, semLimites) {
  const slot = slots_(rec).find(s => s.inicio === normHora_(inicio));
  if (!slot) throw new Error('Horário inválido para este recurso.');
  if (!data) throw new Error('Data inválida.');
  const dow = diaSemana_(data);
  if (dow === 0 || dow === 6) throw new Error('Reservas apenas em dias úteis.');
  if (dt_(data, slot.fim) <= new Date()) throw new Error('Esse horário já terminou.');
  const b = bloqueio_(rec.ID, data, bloqueios_());
  if (b) throw new Error('Indisponível nesta data: ' + b.motivo + '.');
  const conflito = reservas.find(r => r.ID !== ignorarId && r.RecursoID === rec.ID && r.Data === data && ocupa_(r) &&
    sobrepoe_(r.Inicio, r.Fim, slot.inicio, slot.fim));
  if (conflito) throw new Error('Horário já reservado por ' + conflito.Nome + '.');
  if (rec.Grupo) {
    const mesmoGrupo = recursos.filter(r => r.Grupo === rec.Grupo).map(r => r.ID);
    const dup = reservas.find(r => r.ID !== ignorarId && r.Email === emailAlvo && mesmoGrupo.indexOf(r.RecursoID) >= 0 &&
      r.Data === data && ocupa_(r) && sobrepoe_(r.Inicio, r.Fim, slot.inicio, slot.fim));
    if (dup) {
      throw new Error((proprio ? 'Você já reservou ' : nomeAlvo + ' já tem ') + dup.Recurso +
        ' nesse horário. Limite: uma ' + rec.Grupo.toLowerCase() + ' por pessoa.');
    }
  }
  const max = maxPorDia_(rec);
  if (max && !semLimites) {
    const jaTem = reservas.filter(r => r.ID !== ignorarId && r.Email === emailAlvo && r.RecursoID === rec.ID &&
      r.Data === data && ocupa_(r)).length;
    if (jaTem + 1 > max) {
      const un = porTurno_(rec) ? (max === 1 ? 'turno' : 'turnos') : (max === 1 ? 'hora' : 'horas');
      throw new Error('Limite de ' + max + ' ' + un + ' por pessoa por dia em ' + rec.Nome + '.');
    }
  }
  return slot;
}

/** Programas cadastrados: { recurso (ID ou prefixo com *), programa, minutos, obs }. Aba opcional. */
function programas_() {
  if (!planilha_().getSheetByName(ABAS.PROGRAMAS)) return [];
  return lerTabela_(ABAS.PROGRAMAS)
    .map(p => ({ recurso: p.Recurso, programa: p.Programa, minutos: parseInt(p.DuracaoMin, 10) || 0, obs: p['Observação'] }))
    .filter(p => p.recurso && p.programa && p.minutos > 0);
}

const pernoite_ = rec => /^s/i.test(String(rec.Pernoite || ''));

/** Próximo dia útil sem bloqueio para o recurso (pula fins de semana e feriados). */
function proximoDiaUtil_(data, recursoId) {
  const bl = bloqueios_();
  let d = data;
  for (let k = 0; k < 15; k++) {
    d = addDias_(d, 1);
    const w = diaSemana_(d);
    if (w !== 0 && w !== 6 && !bloqueio_(recursoId, d, bl)) return d;
  }
  return addDias_(data, 1);
}

/** Cancela a reserva de retirada (manhã seguinte) ligada a um pernoite que deixou de existir. */
function desfazerRetirada_(idPrincipal, lista) {
  (lista || reservas_())
    .filter(x => ocupa_(x) && String(x.Obs || '').indexOf('(ref ' + idPrincipal + ')') >= 0)
    .forEach(x => { gravarCampo_(ABAS.RESERVAS, x._linha, 'Status', STATUS.CANCELADA); x.Status = STATUS.CANCELADA; });
}

function maxPorDia_(rec) {
  const n = parseInt(rec.MaxPorDia, 10);
  return n > 0 ? n : 0;
}

/* ======================================================================
 * Funções chamadas pela interface
 * ==================================================================== */

function getInicial() {
  const u = usuario_();
  const c = cfg_();
  const hoje = hoje_();
  return {
    usuario: u,
    nomeLab: c.nomeLab,
    hoje: hoje,
    maxData: addDias_(hoje, u.admin ? c.horizonteAdmin : c.antecedencia),
    maxVer: addDias_(hoje, Math.max(c.visualizacao, u.admin ? c.horizonteAdmin : 0)),
    antecedencia: c.antecedencia,
    prazoCheckin: c.prazoCheckin,
    recursos: recursosAtivos_().map(r => ({
      id: r.ID, nome: r.Nome, turno: porTurno_(r), grupo: r.Grupo, obs: r['Observação'], slots: slots_(r),
      maxPorDia: maxPorDia_(r), obsObrigatoria: /^s/i.test(r.ObsObrigatoria || ''), instrucoes: r.Instrucoes || '',
      pernoite: pernoite_(r)
    })),
    usuarios: u.admin ? usuariosAtivos_() : [],
    programas: programas_(),
    situacao: u.cadastrado ? situacao_(u.email, reservas_()) : null
  };
}

function getSemana(segunda) {
  const u = usuario_();
  segunda = normData_(segunda);
  const dias = [0, 1, 2, 3, 4].map(n => addDias_(segunda, n));
  const bl = bloqueios_();
  const bloqueados = {};
  recursosAtivos_().forEach(rec => dias.forEach(d => {
    const b = bloqueio_(rec.ID, d, bl);
    if (b) bloqueados[rec.ID + '|' + d] = b.motivo;
  }));
  const reservas = reservas_()
    .filter(r => r.Data >= dias[0] && r.Data <= dias[4] && ocupa_(r))
    .map(r => resumoReserva_(r, u));
  return { dias: dias, reservas: reservas, bloqueados: bloqueados, agora: agoraTxt_() };
}

function getMinhas() {
  const u = usuario_();
  const todas = reservas_();
  const desde = addDias_(hoje_(), -30);
  const minhas = todas
    .filter(r => r.Email === u.email && r.Data >= desde)
    .sort((a, b) => (a.Data + a.Inicio).localeCompare(b.Data + b.Inicio))
    .map(r => resumoReserva_(r, u));
  return { reservas: minhas, situacao: u.cadastrado ? situacao_(u.email, todas) : null, hoje: hoje_() };
}

/** Painel da administração: faltas do semestre (desde SEMESTRE_INICIO) e situação de cada usuário. */
function getAdmin() {
  const u = exigirAdmin_();
  const todas = reservas_();
  const desde = cfg_().semestreInicio;
  const faltas = todas
    .filter(r => (r.Status === STATUS.FALTA || r.Status === STATUS.ABONADA) && r.Data >= desde)
    .sort((a, b) => (b.Data + b.Inicio).localeCompare(a.Data + a.Inicio))
    .map(r => resumoReserva_(r, u));
  const situacoes = usuariosAtivos_()
    .map(x => Object.assign({ nome: x.nome, email: x.email }, situacao_(x.email, todas)))
    .filter(s => s.faltas > 0)
    .sort((a, b) => b.faltas - a.faltas);
  return { faltas: faltas, situacoes: situacoes, desde: desde };
}

/** emailAlvo (opcional, só administração): reserva em nome de outra pessoa. */
/**
 * emailAlvo (opcional, só administração): reserva em nome de outra pessoa.
 * blocos (opcional): número de blocos seguidos a reservar (equipamentos por hora). Tudo ou nada.
 * pernoiteTurno (opcional): incubação pernoite na tarde de recursos por turno com Pernoite = SIM.
 * Pernoite reserva também a manhã do próximo dia útil para a mesma pessoa (retirada das amostras).
 */
function reservar(recursoId, data, inicio, obs, emailAlvo, blocos, pernoiteTurno) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const u = usuario_();
    if (!u.cadastrado) throw new Error('Seu e-mail (' + u.email + ') não está cadastrado. Procure a responsável pelo laboratório.');
    const c = cfg_();
    const recursos = recursosAtivos_();
    const rec = recursos.find(r => r.ID === recursoId);
    if (!rec) throw new Error('Recurso inexistente ou desativado.');

    let alvo = { email: u.email, nome: u.nome };
    const porAdmin = !!emailAlvo && String(emailAlvo).toLowerCase() !== u.email;
    if (porAdmin) {
      if (!u.admin) throw new Error('Só a administração pode reservar em nome de outra pessoa.');
      alvo = usuariosAtivos_().find(x => x.email === String(emailAlvo).toLowerCase());
      if (!alvo) throw new Error('Usuário não encontrado ou inativo na aba Usuarios.');
    }

    data = normData_(data);
    const hoje = hoje_();
    if (!data || data < hoje) throw new Error('Data inválida.');
    const max = addDias_(hoje, u.admin ? c.horizonteAdmin : c.antecedencia);
    if (data > max) {
      throw new Error('Só é possível reservar até ' + dataBR_(max) +
        (u.admin ? '.' : ' (' + c.antecedencia + ' dias de antecedência).'));
    }

    const reservas = reservas_();
    if (!u.admin) {
      const sit = situacao_(u.email, reservas);
      if (sit.suspensoAte) {
        throw new Error('Você atingiu ' + sit.faltas + ' faltas no semestre. Novas reservas liberadas a partir de ' + dataBR_(sit.suspensoAte) + '.');
      }
    }
    if (!u.admin && /^s/i.test(rec.ObsObrigatoria || '') && !String(obs || '').trim()) {
      throw new Error('Para ' + rec.Nome + ', informe a atividade e o número de amostras na observação.');
    }
    let n = Math.max(1, Math.min(parseInt(blocos, 10) || 1, 24));
    const todosSlots = slots_(rec);
    const i0 = todosSlots.findIndex(x => x.inicio === normHora_(inicio));
    if (i0 < 0) throw new Error('Horário inválido para este recurso.');
    // Pernoite: programa que termina depois do fechamento ocupa o recurso até o fim do dia
    let pernoite = i0 + n > todosSlots.length && pernoite_(rec);
    if (pernoite) n = todosSlots.length - i0;
    if (porTurno_(rec)) {
      n = 1;
      if (pernoiteTurno) {
        if (!pernoite_(rec)) throw new Error(rec.Nome + ' não permite pernoite.');
        if (i0 !== todosSlots.length - 1) throw new Error('Pernoite só pode começar no último turno do dia.');
        pernoite = true;
      }
    }
    if (i0 + n > todosSlots.length) {
      throw new Error('Não cabem ' + n + ' blocos a partir de ' + todosSlots[i0].inicio + ': ' + rec.Nome + ' encerra às ' + todosSlots[todosSlots.length - 1].fim + '.');
    }
    const escolhidos = [];
    for (let k = 0; k < n; k++) {
      const sk = todosSlots[i0 + k];
      if (k > 0 && sk.inicio !== todosSlots[i0 + k - 1].fim) throw new Error('Os blocos precisam ser seguidos.');
      validarHorario_(rec, data, sk.inicio, alvo.email, alvo.nome, reservas, recursos, '', !porAdmin, u.admin);
      // simula a reserva para validar o próximo bloco (conflito e limite diário)
      reservas.push({ ID: '_novo' + k, RecursoID: rec.ID, Recurso: rec.Nome, Email: alvo.email, Nome: alvo.nome,
        Data: data, Inicio: sk.inicio, Fim: sk.fim, Status: STATUS.ATIVA });
      escolhidos.push(sk);
    }
    const slot = { inicio: escolhidos[0].inicio, fim: escolhidos[n - 1].fim };

    // Pernoite: manhã do próximo dia útil fica com a mesma pessoa para retirar as amostras
    let retirada = null;
    if (pernoite) {
      const dia2 = proximoDiaUtil_(data, rec.ID);
      const manha = todosSlots.filter(x => porTurno_(rec) ? x.rotulo === 'Manhã' : x.fim <= c.manha.fim);
      manha.forEach(sk => {
        try {
          validarHorario_(rec, dia2, sk.inicio, alvo.email, alvo.nome, reservas, recursos, '', !porAdmin, true);
        } catch (e) {
          throw new Error('Pernoite não disponível: a manhã de ' + dataBR_(dia2) + ' em ' + rec.Nome + ' não está livre (' + e.message + ')');
        }
        reservas.push({ ID: '_ret', RecursoID: rec.ID, Email: alvo.email, Data: dia2, Inicio: sk.inicio, Fim: sk.fim, Status: STATUS.PRESENTE });
      });
      retirada = { data: dia2, slots: manha };
    }

    // Toda reserva nasce ATIVA: presença só com check-in (inclusive reservas em cima da hora).
    let obsFinal = String(obs || '').slice(0, 200);
    if (pernoite) obsFinal = (obsFinal ? obsFinal + ' · ' : '') + 'PERNOITE';
    obsFinal = obsFinal.replace(/\(ref [^)]*\)/g, '');
    if (porAdmin) obsFinal = (obsFinal ? obsFinal + ' · ' : '') + 'registrada por ' + u.nome;
    const criada = agoraTxt_();
    const linhas = escolhidos.map(sk => {
      const linha = {
        ID: Utilities.getUuid().slice(0, 8),
        RecursoID: rec.ID, Recurso: rec.Nome, Email: alvo.email, Nome: alvo.nome,
        Data: data, Inicio: sk.inicio, Fim: sk.fim,
        Status: STATUS.ATIVA,
        CriadaEm: criada, CheckinEm: '',
        Token: Utilities.getUuid().replace(/-/g, ''),
        LembreteVespera: '', LembreteAntes: '',
        Obs: obsFinal
      };
      return linha;
    });
    if (retirada) {
      const ref = linhas[linhas.length - 1].ID; // cancelar/perder o último bloco desfaz a retirada
      retirada.slots.forEach(sk => linhas.push({
        ID: Utilities.getUuid().slice(0, 8),
        RecursoID: rec.ID, Recurso: rec.Nome, Email: alvo.email, Nome: alvo.nome,
        Data: retirada.data, Inicio: sk.inicio, Fim: sk.fim,
        Status: STATUS.PRESENTE, CriadaEm: criada, CheckinEm: '',
        Token: Utilities.getUuid().replace(/-/g, ''), LembreteVespera: '', LembreteAntes: '',
        Obs: 'PERNOITE – retirada das amostras (ref ' + ref + ')'
      }));
    }
    const sh = aba_(ABAS.RESERVAS);
    linhas.forEach((l, i) => { linhas[i] = CABECALHOS.Reservas.map(k => l[k]); });
    sh.getRange(sh.getLastRow() + 1, 1, linhas.length, linhas[0].length).setNumberFormat('@').setValues(linhas);
    SpreadsheetApp.flush();

    const desc = rec.Nome + ', ' + dataBR_(data) + ', ' + slot.inicio + '–' + slot.fim;
    if (porAdmin) {
      avisarUsuario_(alvo.email, 'Reserva registrada para você: ' + desc,
        '<p>Olá, ' + esc_(alvo.nome) + '.</p><p>' + esc_(u.nome) + ' registrou uma reserva em seu nome: <b>' + esc_(desc) + '</b>.</p>' +
        '<p>O check-in continua obrigatório (até ' + c.prazoCheckin + ' min após o início). Você receberá o lembrete com o link.</p>' +
        '<p>Se não for usar, cancele pelo app para liberar o horário.</p>');
      return 'Reserva registrada para ' + alvo.nome + ': ' + desc + '.';
    }
    const avisoPernoite = pernoite ? ' Pernoite: a manhã de ' + dataBR_(retirada.data) + ' ficou reservada para você retirar as amostras.' : '';
    return 'Reserva confirmada: ' + desc + (pernoite ? ' (pernoite)' : '') + '. Faça o check-in em até ' + c.prazoCheckin +
      ' min após o início' + (dt_(data, slot.inicio) <= new Date() ? ' (contados a partir de agora).' : '.') + avisoPernoite;
  } finally {
    lock.releaseLock();
  }
}

function cancelar(id) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const u = usuario_();
    const r = reservas_().find(x => x.ID === id);
    if (!r) throw new Error('Reserva não encontrada.');
    const outro = r.Email !== u.email;
    if (outro && !u.admin) throw new Error('Você só pode cancelar as suas reservas.');
    if (u.admin) {
      if (!ocupa_(r)) throw new Error('Esta reserva não está ativa.');
      if (r.Status === STATUS.PRESENTE && dt_(r.Data, r.Fim) <= new Date()) throw new Error('Este horário já terminou.');
    } else {
      if (r.Status !== STATUS.ATIVA) throw new Error('Só reservas ainda sem check-in podem ser canceladas.');
      if (new Date() > janelaCheckin_(r).fecha) throw new Error('O prazo já passou; a reserva será registrada como falta.');
    }
    gravarCampo_(ABAS.RESERVAS, r._linha, 'Status', STATUS.CANCELADA);
    desfazerRetirada_(r.ID);
    if (outro) {
      avisarUsuario_(r.Email, 'Reserva cancelada pela administração: ' + r.Recurso + ' (' + dataBR_(r.Data) + ')',
        '<p>Olá, ' + esc_(r.Nome) + '.</p><p>' + esc_(u.nome) + ' cancelou sua reserva de <b>' + esc_(r.Recurso) + '</b> em ' +
        dataBR_(r.Data) + ', ' + r.Inicio + '–' + r.Fim + '. Isso não conta como falta.</p>');
    }
    return 'Reserva cancelada' + (outro ? ' e ' + r.Nome + ' avisado(a) por e-mail.' : '.');
  } finally {
    lock.releaseLock();
  }
}

/** Administração: muda recurso, data e/ou horário de uma reserva, com as mesmas verificações de conflito. */
function mover(id, recursoId, data, inicio) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const u = exigirAdmin_();
    const reservas = reservas_();
    const r = reservas.find(x => x.ID === id);
    if (!r) throw new Error('Reserva não encontrada.');
    if (!ocupa_(r)) throw new Error('Só reservas ativas podem ser alteradas.');
    const recursos = recursosAtivos_();
    const rec = recursos.find(x => x.ID === recursoId);
    if (!rec) throw new Error('Recurso inexistente ou desativado.');
    data = normData_(data);
    if (!data || data < hoje_()) throw new Error('Data inválida.');
    const slot = validarHorario_(rec, data, inicio, r.Email, r.Nome, reservas, recursos, r.ID, false, true);

    const antes = r.Recurso + ', ' + dataBR_(r.Data) + ', ' + r.Inicio + '–' + r.Fim;
    const depois = rec.Nome + ', ' + dataBR_(data) + ', ' + slot.inicio + '–' + slot.fim;
    const jaComecou = dt_(data, slot.inicio) <= new Date();
    const campos = {
      RecursoID: rec.ID, Recurso: rec.Nome, Data: data, Inicio: slot.inicio, Fim: slot.fim,
      Status: STATUS.ATIVA, CheckinEm: '', LembreteVespera: '', LembreteAntes: ''
    };
    if (jaComecou) campos.CriadaEm = agoraTxt_(); // prazo de check-in recomeça a contar
    Object.keys(campos).forEach(k => gravarCampo_(ABAS.RESERVAS, r._linha, k, campos[k]));
    if (r.Email !== u.email) {
      avisarUsuario_(r.Email, 'Sua reserva foi alterada: ' + depois,
        '<p>Olá, ' + esc_(r.Nome) + '.</p><p>' + esc_(u.nome) + ' alterou sua reserva.</p>' +
        '<p>Antes: ' + esc_(antes) + '<br><b>Agora: ' + esc_(depois) + '</b></p>' +
        '<p>O check-in é obrigatório no novo horário.</p>');
    }
    return 'Reserva alterada para ' + depois + '.';
  } finally {
    lock.releaseLock();
  }
}

function checkin(id) {
  const u = usuario_();
  const r = reservas_().find(x => x.ID === id);
  if (!r) throw new Error('Reserva não encontrada.');
  const outro = r.Email !== u.email;
  if (outro && !u.admin) throw new Error('O check-in deve ser feito pela pessoa que reservou.');
  const res = fazerCheckin_(r, u.admin);
  if (!res.ok) throw new Error(res.msg);
  return res.titulo + (outro ? ' para ' + r.Nome : '') + '. ' + res.msg;
}

/** Administração: abona uma falta (FALTA → ABONADA). A suspensão é recalculada automaticamente. */
function abonar(id) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    exigirAdmin_();
    const r = reservas_().find(x => x.ID === id);
    if (!r) throw new Error('Reserva não encontrada.');
    if (r.Status !== STATUS.FALTA) throw new Error('Esta reserva não está registrada como falta.');
    gravarCampo_(ABAS.RESERVAS, r._linha, 'Status', STATUS.ABONADA);
    return 'Falta abonada: ' + r.Nome + ', ' + r.Recurso + ' (' + dataBR_(r.Data) + ').';
  } finally {
    lock.releaseLock();
  }
}

/** Administração: check-in feito, mas a pessoa não está usando o recurso (PRESENTE → FALTA). */
function registrarFalta(id) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const u = exigirAdmin_();
    const todas = reservas_();
    const r = todas.find(x => x.ID === id);
    if (!r) throw new Error('Reserva não encontrada.');
    if (r.Status !== STATUS.PRESENTE) throw new Error('Só reservas com check-in podem ser convertidas em falta.');
    if (dt_(r.Data, r.Inicio) > new Date()) throw new Error('Este horário ainda não começou.');
    gravarCampo_(ABAS.RESERVAS, r._linha, 'Status', STATUS.FALTA);
    r.Status = STATUS.FALTA;
    const sit = situacao_(r.Email, todas);
    avisarUsuario_(r.Email, 'Falta registrada: ' + r.Recurso + ' (' + dataBR_(r.Data) + ')',
      '<p>Olá, ' + esc_(r.Nome) + '.</p><p>' + esc_(u.nome) + ' registrou falta na sua reserva de <b>' + esc_(r.Recurso) +
      '</b> em ' + dataBR_(r.Data) + ', ' + r.Inicio + '–' + r.Fim + ': o check-in foi feito, mas o recurso não estava em uso.</p>' +
      '<p>Faltas no semestre: <b>' + sit.faltas + '</b> (limite: ' + sit.limite + ').' +
      (sit.suspensoAte ? ' Novas reservas ficam bloqueadas até ' + dataBR_(sit.suspensoAte) + '.' : '') + '</p>' +
      '<p>Se houve engano, procure a equipe técnica.</p>');
    return 'Falta registrada para ' + r.Nome + '. A reserva foi liberada.';
  } finally {
    lock.releaseLock();
  }
}

function avisarUsuario_(email, assunto, corpo) {
  enviar_(email, assunto, corpo + '<p style="color:#777;font-size:12px">' + esc_(cfg_().nomeLab) +
    (urlApp_() ? ' · <a href="' + urlApp_() + '">abrir agenda</a>' : '') + '</p>', '');
}

/* ======================================================================
 * Check-in por link (e-mail) e por QR code da bancada
 * ==================================================================== */

function doGet(e) {
  salvarUrl_();
  const p = (e && e.parameter) || {};
  if (p.c) return pagina_(checkinToken_(p.c));
  if (p.q) return pagina_(checkinQr_(p.q));
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Agenda – ' + cfg_().nomeLab)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** forcar: administração registrando check-in por outra pessoa (aceito também após o prazo, se ainda não virou falta). */
function fazerCheckin_(r, forcar) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    // relê a linha para evitar decisão sobre dado antigo
    const atual = reservas_().find(x => x.ID === r.ID) || r;
    const desc = atual.Recurso + ', ' + dataBR_(atual.Data) + ', ' + atual.Inicio + '–' + atual.Fim + '.';
    if (atual.Status === STATUS.PRESENTE) return { ok: true, titulo: 'Check-in já registrado', msg: desc };
    if (atual.Status !== STATUS.ATIVA) {
      return { ok: false, titulo: 'Reserva não está ativa', msg: desc + ' Situação: ' + atual.Status.toLowerCase() + '.' };
    }
    const j = janelaCheckin_(atual);
    const agora = new Date();
    if (agora < j.abre) {
      return { ok: false, titulo: 'Check-in ainda não aberto', msg: desc + ' O check-in abre às ' + horaTxt_(j.abre) + ' de ' + dataBR_(atual.Data) + '.' };
    }
    if (agora > j.fecha && !forcar) {
      return { ok: false, titulo: 'Prazo encerrado', msg: desc + ' O prazo terminou às ' + horaTxt_(j.fecha) + ' e a reserva foi liberada.' };
    }
    gravarCampo_(ABAS.RESERVAS, atual._linha, 'Status', STATUS.PRESENTE);
    gravarCampo_(ABAS.RESERVAS, atual._linha, 'CheckinEm', agoraTxt_());
    // Horas seguidas do mesmo recurso, pela mesma pessoa, entram no mesmo check-in
    const todas = reservas_();
    let fim = atual.Fim, extras = 0, seguinte;
    while ((seguinte = todas.find(x => x.Email === atual.Email && x.RecursoID === atual.RecursoID &&
           x.Data === atual.Data && x.Inicio === fim && x.Status === STATUS.ATIVA))) {
      gravarCampo_(ABAS.RESERVAS, seguinte._linha, 'Status', STATUS.PRESENTE);
      gravarCampo_(ABAS.RESERVAS, seguinte._linha, 'CheckinEm', agoraTxt_());
      seguinte.Status = STATUS.PRESENTE;
      fim = seguinte.Fim; extras++;
    }
    return { ok: true, titulo: 'Check-in confirmado', msg: extras ? desc.replace(/–\d{2}:\d{2}\.$/, '–' + fim + '.') : desc };
  } finally {
    lock.releaseLock();
  }
}

function checkinToken_(token) {
  const r = reservas_().find(x => x.Token === token);
  if (!r) return { ok: false, titulo: 'Link inválido', msg: 'Reserva não encontrada. Use o link mais recente do e-mail ou faça o check-in pelo app.' };
  return fazerCheckin_(r);
}

function checkinQr_(recursoId) {
  let u;
  try { u = usuario_(); } catch (e) { return { ok: false, titulo: 'Conta não identificada', msg: e.message }; }
  const agora = new Date();
  const r = reservas_().find(x => x.RecursoID === recursoId && x.Email === u.email && x.Status === STATUS.ATIVA &&
    agora >= janelaCheckin_(x).abre && agora <= janelaCheckin_(x).fecha);
  if (!r) {
    return { ok: false, titulo: 'Nenhuma reserva para check-in', msg: 'Você não tem reserva deste recurso com check-in aberto agora.' };
  }
  return fazerCheckin_(r);
}

function pagina_(res) {
  const cor = res.ok ? '#1b7f3b' : '#b3261e';
  const url = urlApp_();
  const html =
    '<div style="font-family:Arial,sans-serif;max-width:480px;margin:40px auto;padding:24px;text-align:center">' +
    '<div style="font-size:48px;color:' + cor + '">' + (res.ok ? '✓' : '!') + '</div>' +
    '<h2 style="color:' + cor + '">' + esc_(res.titulo) + '</h2>' +
    '<p style="font-size:16px;color:#333">' + esc_(res.msg) + '</p>' +
    (url ? '<p><a href="' + url + '" target="_top">Abrir a agenda</a></p>' : '') +
    '</div>';
  return HtmlService.createHtmlOutput(html).setTitle(res.titulo)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function esc_(s) {
  return String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
}

/* ======================================================================
 * Processamento periódico (gatilho a cada 10 min)
 * ==================================================================== */

function processar() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    const c = cfg_();
    const todas = reservas_();
    const agora = new Date();
    const amanha = addDias_(hoje_(), 1);
    let liberadas = 0, lembretes = 0;
    const avisados = {};
    // reserva que continua outra da mesma pessoa no mesmo recurso (horas seguidas): sem lembrete próprio
    const continua = r => todas.some(x => x !== r && x.Email === r.Email && x.RecursoID === r.RecursoID &&
      x.Data === r.Data && x.Fim === r.Inicio && ocupa_(x));

    todas.sort((a, b) => (a.Data + a.Inicio).localeCompare(b.Data + b.Inicio)).forEach(r => {
      if (r.Status !== STATUS.ATIVA) return;
      const ini = dt_(r.Data, r.Inicio);
      const j = janelaCheckin_(r);

      // 1. Liberação por falta de check-in
      if (agora > j.fecha) {
        gravarCampo_(ABAS.RESERVAS, r._linha, 'Status', STATUS.FALTA);
        r.Status = STATUS.FALTA;
        desfazerRetirada_(r.ID, todas);
        const chave = r.Email + '|' + r.Data + '|' + r.RecursoID;
        if (!avisados[chave]) { avisarFalta_(r, situacao_(r.Email, todas)); avisados[chave] = 1; }
        liberadas++;
        return;
      }
      if (continua(r)) return;
      // 2. Lembrete da véspera
      if (r.Data === amanha && !r.LembreteVespera && agora.getHours() >= c.vesperaHora) {
        if (enviarLembrete_(r, 'amanhã')) {
          gravarCampo_(ABAS.RESERVAS, r._linha, 'LembreteVespera', agoraTxt_());
          lembretes++;
        }
      }
      // 3. Lembrete antes do horário (com link de check-in)
      const faltamMin = (ini.getTime() - agora.getTime()) / 60000;
      if (!r.LembreteAntes && faltamMin <= c.antesMin) {
        if (enviarLembrete_(r, faltamMin > 0 ? 'em breve' : 'agora')) {
          gravarCampo_(ABAS.RESERVAS, r._linha, 'LembreteAntes', agoraTxt_());
          lembretes++;
        }
      }
    });
    console.log('processar: ' + liberadas + ' liberadas, ' + lembretes + ' lembretes.');
  } finally {
    lock.releaseLock();
  }
}

function enviarLembrete_(r, quando) {
  const c = cfg_();
  const url = urlApp_();
  const j = janelaCheckin_(r);
  const link = url ? url + '?c=' + r.Token : '';
  const assunto = 'Lembrete: ' + r.Recurso + ' ' + quando + ' (' + dataBR_(r.Data) + ', ' + r.Inicio + ')';
  const corpo =
    '<p>Olá, ' + esc_(r.Nome) + '.</p>' +
    '<p>Você reservou <b>' + esc_(r.Recurso) + '</b> em <b>' + dataBR_(r.Data) + ', das ' + r.Inicio + ' às ' + r.Fim + '</b>.</p>' +
    '<p>Faça o check-in entre ' + horaTxt_(j.abre) + ' e ' + horaTxt_(j.fecha) + '. Sem check-in, a reserva é liberada e conta como falta ' +
    '(' + c.limiteFaltas + ' faltas no semestre suspendem novas reservas por ' + c.suspensaoDias + ' dias).</p>' +
    (link ? '<p><a href="' + link + '" style="background:#1a5fb4;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">Fazer check-in</a></p>' : '') +
    '<p>Se não for usar, cancele pelo app' + (url ? ' (<a href="' + url + '">' + 'abrir agenda</a>)' : '') + ' para liberar o horário a colegas.</p>' +
    '<p style="color:#777;font-size:12px">' + esc_(c.nomeLab) + '</p>';
  return enviar_(r.Email, assunto, corpo, '');
}

function avisarFalta_(r, sit) {
  const c = cfg_();
  const assunto = 'Reserva liberada por falta de check-in: ' + r.Recurso + ' (' + dataBR_(r.Data) + ')';
  const corpo =
    '<p>Olá, ' + esc_(r.Nome) + '.</p>' +
    '<p>Sua reserva de <b>' + esc_(r.Recurso) + '</b> em ' + dataBR_(r.Data) + ', ' + r.Inicio + '–' + r.Fim +
    ', foi liberada porque não houve check-in até ' + c.prazoCheckin + ' minutos após o início.</p>' +
    '<p>Faltas no semestre: <b>' + sit.faltas + '</b> (limite: ' + sit.limite + ').' +
    (sit.suspensoAte ? ' Novas reservas ficam bloqueadas até ' + dataBR_(sit.suspensoAte) + '.' : '') + '</p>' +
    '<p>Se houve engano, procure a responsável pelo laboratório.</p>' +
    '<p style="color:#777;font-size:12px">' + esc_(c.nomeLab) + '</p>';
  enviar_(r.Email, assunto, corpo, c.emailResp);
}

function enviar_(para, assunto, html, cc) {
  try {
    if (MailApp.getRemainingDailyQuota() < 1) {
      console.warn('Cota diária de e-mails esgotada; não enviado: ' + assunto);
      return false;
    }
    const opts = { to: para, subject: assunto, htmlBody: html, name: cfg_().nomeLab };
    if (cc) opts.cc = cc;
    MailApp.sendEmail(opts);
    return true;
  } catch (e) {
    console.error('Falha ao enviar e-mail para ' + para + ': ' + e);
    return false;
  }
}
