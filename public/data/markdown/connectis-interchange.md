# Validação de taxas de intercâmbio — Banco do Brasil

## Contexto

Analista de Sistemas Sênior na Connectis, no projeto de validação das taxas de intercâmbio das bandeiras (Visa, Mastercard, Elo) do Banco do Brasil, entre 10/2019 e 11/2020.

## O que este trabalho demonstra

### Migração de sistema crítico com ganho mensurável
- migração de rotina batch de **20 GB** da análise de intercâmbio do mainframe COBOL para a plataforma moderna do banco, reduzindo o tempo de processamento de **50 min para 5 min (-90%)**;
- arquitetura híbrida: **Java Quarkus** e **Spring Batch** para grandes volumes, integrados a APIs em COBOL online seguindo o padrão da plataforma 3.0 do BB, permitindo transição gradual sem ruptura.

### Frontend e infraestrutura
- telas em **Angular 8** integradas tanto aos serviços modernos em Quarkus quanto aos serviços COBOL online;
- contêineres com Docker e Kubernetes (gerenciados via Rancher), CI/CD no Jenkins e Elasticsearch para monitoramento e auditoria.

## Aprendizado

Em sistema financeiro, compatibilidade e precisão pesam tanto quanto performance: a melhor migração entrega ganho real de tempo sem comprometer a conciliação contábil.

## Stack

Java, Quarkus, Spring Batch, COBOL, Angular 8, Docker, Kubernetes, Rancher, Jenkins, Elasticsearch.
