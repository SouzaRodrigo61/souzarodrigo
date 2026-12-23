# Fintech de crédito consignado digital

## Visão Geral

Atuação ponta a ponta em um ecossistema de crédito consignado digital: app mobile principal em Flutter, SDK white-label para parceiros (modelo B2B2C, incluindo app parceiro com folha de **200 mil funcionários**) em React Native e em Flutter, microsserviço de elegibilidade em .NET Core e roteamento universal web-para-app.

## O que este trabalho demonstra

### App mobile em Flutter
- funil de contratação completo: simulação, biometria e verificação de documento antifraude, OTP, assinatura eletrônica e desembolso, com retomada de jornada interrompida;
- orquestração de estado consolidada com **BLoC + restartable()**, eliminando condições de corrida e telas em branco causadas por polling concorrente.

### SDK white-label em React Native e em Flutter
- a mesma solução construída nas duas stacks, para o parceiro integrar no app que já opera — incluindo operação B2B2C com folha de 200 mil funcionários;
- publicação automatizada no npm via Trusted Publishing (OIDC) e versionamento semântico;
- criptografia de dados sensíveis ponta a ponta (**RSA-OAEP + HMAC-SHA256**) e kill switch remoto por feature flag;
- falhas do SDK isoladas, sem derrubar o app hospedeiro.

### Observabilidade e qualidade
- Datadog (RUM e Logs) em Flutter e React Native;
- testes unitários e e2e (Maestro), com 100% de cobertura nos módulos críticos de telemetria, cache e feature flags.

### Back-end e web
- contribuições no microsserviço **.NET Core** de elegibilidade por parceiro (descriptografia RSA e lookup seguro por hash HMAC);
- links universais (Android App Links e iOS Universal Links) no webapp Next.js.

## Stack

Flutter, Dart, BLoC, React Native, TypeScript, SDK white-label (RN e Flutter), .NET Core, Next.js, Datadog, OpenFeature, Maestro, GitHub Actions.
