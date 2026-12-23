# Sistema de gestão de campanhas e finanças

## Visão Geral

Plataforma de campanhas e gestão financeira, mantida como trabalho voluntário. Nasceu como app em Flutter e evoluiu para **Next.js + Rust (Axum + PostgreSQL)** com arquitetura multi-tenant isolada por organização.

## O que este projeto demonstra

### Evolução de arquitetura
- transição do MVP mobile em Flutter para aplicação web em Next.js com backend em Rust quando o sistema passou a atender múltiplas organizações simultaneamente;
- decisão guiada por isolamento de dados, previsibilidade operacional e baixa pegada de memória.

### Multi-tenancy isolado
- dados segregados por organização no PostgreSQL, com escopo de tenant aplicado em todas as consultas;
- autenticação por JWT e API escrita em Rust com Axum.

### Operação própria em VPS no Brasil
- deploy automatizado em VPS própria no Brasil com **Coolify** e **Docker**, reduzindo latência para os usuários locais e mantendo operação simples e reprodutível.

## Stack

Rust (Axum), PostgreSQL, Next.js, TypeScript, Tailwind CSS, shadcn/ui, Docker, Coolify.
