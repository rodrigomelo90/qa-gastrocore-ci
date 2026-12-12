[![QA Playwright E2E](https://github.com/rodrigomelo90/qa-gastrocore-ci/actions/workflows/qa-e2e.yml/badge.svg)](https://github.com/rodrigomelo90/qa-gastrocore-ci/actions/workflows/qa-e2e.yml)

# QA GastroCore CI

A esteira de Integração Contínua executa automaticamente os testes E2E em Playwright contra o ambiente público do GastroCore Lab a cada `push` ou `pull_request` na `main`, em execução noturna agendada e sob demanda via `workflow_dispatch`. Para evitar execuções obsoletas e travamentos, o workflow aplica `concurrency` com cancelamento automático, `timeout-minutes` no job e `fail-fast: false` na matriz de navegadores. Em qualquer desfecho (`if: always()`), publica o relatório HTML em `playwright-report/` por 7 dias e registra o resumo da execução no Job Summary.