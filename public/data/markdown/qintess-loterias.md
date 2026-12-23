# Aplicativo iOS das Loterias Caixa

## Contexto

Atuação de 3+ anos (10/2022 – 12/2025) no aplicativo oficial iOS das Loterias (Caixa Econômica Federal), usado por **4–5 milhões de usuários ativos**, com picos de acesso em sorteios como a **Mega da Virada**. Time de 4 desenvolvedores iOS com coordenação via Git Flow e releases via Xcode Archive.

## O que este trabalho demonstra

### Arquitetura real (legado + evolução)
- manutenção e evolução da base existente em **Swift 5.5+ (até Swift 6)**, **UIKit (Storyboard e XIB)** e **MVC**;
- novas funcionalidades construídas com **MVVM + Combine** para fluxo de dados reativo;
- listas com **UICollectionView e Diffable Data Sources** e persistência local com **Core Data**.

### Features entregues
- **Apostas favoritas**: interface reativa com layouts dinâmicos de acordo com o tipo de aposta;
- **Marketplace de bolões e combos**: listagem de produtos, regras de compra e integração com APIs de pagamento;
- **Sincronização de horário com servidor**: controle centralizado de estados no ciclo de vida do iOS.

![Apostas Favoritas Demo](/data/markdown/media/apostas-favoritas.MP4)
![Marketplace Demo](/data/markdown/media/marketplace.MP4)
![Marketplace UI](/data/markdown/media/marketplace-ui.PNG)

### Acessibilidade, estabilidade e plataforma
- acessibilidade **VoiceOver** e integração nativa com **Apple Wallet**;
- atualizações contínuas de compatibilidade de iOS/Xcode, redução de crashes e conformidade estrita com as diretrizes de privacidade e revisão da App Store.

## Stack

Swift, UIKit (Storyboard/XIB), MVC, MVVM, Combine, Core Data, Diffable Data Sources, Apple Wallet, VoiceOver, Xcode, Git Flow.
