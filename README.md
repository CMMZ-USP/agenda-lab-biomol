# Agenda do Laboratório de Biologia Molecular (MZUSP)

<!-- Após a primeira release no Zenodo, substitua o badge abaixo pelo DOI real. -->
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.XXXXXXX.svg)](https://doi.org/10.5281/zenodo.XXXXXXX)

> Sistema de agendamento de bancadas e equipamentos em Google Apps Script, com check-in, liberação automática de reservas sem uso, controle de faltas e relatório anual de uso.

*English summary: Google Apps Script booking system for shared molecular biology lab benches and equipment, with check-in, automatic release of no-show bookings, absence tracking and annual usage reports.*

## Conteúdo

```
.
├── src/
│   ├── Code.gs           # regras, check-in, lembretes, liberação, relatório
│   ├── Index.html        # interface do app (agenda semanal)
│   └── appsscript.json   # manifesto (fuso horário, acesso do app)
├── docs/
│   ├── instalacao.md           # instalação e atualização de versões
│   ├── guia-equipe-tecnica.md  # guia de uso e administração (equipe técnica)
│   └── guia-usuario.md         # guia de uso (alunos e demais usuários)
├── CHANGELOG.md
├── CITATION.cff
└── codemeta.json
```

## Como funciona

- **App da agenda** (Apps Script publicado como app da Web, restrito ao domínio USP): os usuários reservam, cancelam e fazem check-in.
- **Planilha Google** ligada ao script: guarda reservas, usuários, recursos, bloqueios, programas e configurações. É também o painel de administração.
- **Gatilho a cada 10 minutos**: envia lembretes por e-mail (véspera e 60 min antes) e libera como falta as reservas sem check-in.

Principais regras (configuráveis na aba Config): reservas por turno (bancadas, capelas, banhos) ou por hora (equipamentos); fechamento às 16h, com limite por equipamento; alunos reservam até 7 dias à frente e a equipe técnica até 1 ano; check-in de 30 min antes a 60 min depois do início; 3 faltas no semestre levam a 7 dias de suspensão; pernoite com a manhã seguinte reservada para retirada das amostras.

## Como usar

- Instalação, atualização e publicação: [`docs/instalacao.md`](docs/instalacao.md).
- Uso pela equipe técnica: [`docs/guia-equipe-tecnica.md`](docs/guia-equipe-tecnica.md).
- Uso pelos alunos: [`docs/guia-usuario.md`](docs/guia-usuario.md).

Os arquivos em `src/` são colados no editor do Apps Script da planilha (o arquivo HTML deve se chamar `Index`). A cada atualização, publique uma **nova versão na implantação existente** (Deploy > Manage deployments), para não mudar o link do app.

## Autoria

| Nome | Função | ORCID |
|---|---|---|
| Joyce Rodrigues do Prado | Concepção, especificação e validação | [0000-0002-2025-5479](https://orcid.org/0000-0002-2025-5479) |
| Gabriela Procópio Camacho | Revisão e validação | [0000-0002-8792-7719](https://orcid.org/0000-0002-8792-7719) |

## Como citar

Use o botão **"Cite this repository"** (gerado a partir do `CITATION.cff`)
ou o DOI da versão utilizada.

## Financiamento

Desenvolvido no Centro de Museômica do Museu de Zoologia da Universidade de
São Paulo (CMMZ-USP), com equipamentos adquiridos pelo processo
**FAPESP nº 2022/11560-6** (EMU).

## Licença

Código: MIT — ver `LICENSE`.
Documentação: CC BY 4.0 — ver `LICENSE-docs.md`.
