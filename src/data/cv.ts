// Dados estruturados de perfil profissional (PT e EN) — sem telefone ou endereço residencial.

export interface CvExperience {
  role: string
  company: string
  location?: string
  period: string
  bullets: string[]
}

export interface CvProject {
  name: string
  description: string
  link?: string
}

export interface CvEducation {
  title: string
  institution: string
  period: string
}

export interface CvData {
  name: string
  title: string
  location: string
  contacts: string[]
  summary: string
  sections: {
    experience: string
    projects: string
    education: string
    skills: string
    languages: string
  }
  experiences: CvExperience[]
  projects: CvProject[]
  education: CvEducation[]
  skills: { group: string; items: string }[]
  languages: string[]
}

const CONTACTS = [
  "Brasília, DF, Brasil",
  "souza.rodrigo61@gmail.com",
  "linkedin.com/in/souzarodrigo61",
  "github.com/SouzaRodrigo61",
  "souzarodrigo.com.br",
]

export const cv: Record<"pt" | "en", CvData> = {
  pt: {
    name: "Rodrigo Santos de Souza",
    title: "Senior iOS & Full-Stack Engineer — Mobile, Backend & Fintech | Engenharia AI-first",
    location: "Brasília, DF, Brasil",
    contacts: CONTACTS,
    summary:
      "Engenheiro sênior com 10+ anos entregando aplicativos móveis e backends de missão crítica em Caixa (4–5M de usuários), Banco do Brasil (-90% em batch de 20 GB), PagSeguro e fintechs (SDK parceiro para folha de 200 mil funcionários; R$ 2M+ em pagamentos cashless). Full-stack em mobile nativo (iOS/Swift, Kotlin/Android) e multiplataforma (Flutter, React Native), web com React/Next.js e backends em Rust, Java, Node.js e .NET Core. Fluxo de engenharia AI-first com especificação, verificação independente e testes automatizados.",
    sections: {
      experience: "Experiência Profissional",
      projects: "Projetos e Open Source",
      education: "Formação Acadêmica",
      skills: "Competências Técnicas",
      languages: "Idiomas",
    },
    experiences: [
      {
        role: "Senior Full-Stack Mobile Developer",
        company: "Vale Consignado (fintech de crédito consignado) — via Smart System até 08/2026; internalizado em 09/2026",
        period: "02/2026 – presente",
        bullets: [
          "Construí do zero o funil de crédito consignado CLT no app Flutter: simulação, biometria/documentoscopia antifraude, OTP, assinatura eletrônica e desembolso, com retomada de jornada interrompida.",
          "Consolidei a orquestração da Home (múltiplos pollers e cubits) em arquitetura única com BLoC + restartable(), eliminando condições de corrida e bugs de produção (tela branca, polling concorrente).",
          "Desenvolvi o SDK white-label para parceiros (modelo B2B2C, incluindo app parceiro com folha de 200 mil funcionários) em React Native e em Flutter: publicação npm com Trusted Publishing (OIDC), criptografia de CPF ponta a ponta (RSA-OAEP + HMAC-SHA256) e kill switch remoto por feature flag.",
          "Implementei observabilidade com Datadog (RUM + Logs) em Flutter e React Native, com 100% de cobertura de testes nos módulos críticos de telemetria, cache e feature flags.",
          "Contribuí no microsserviço .NET Core de decisão de crédito (elegibilidade por parceiro, descriptografia RSA e hash HMAC para lookup seguro) e no deep linking universal do webapp Next.js.",
        ],
      },
      {
        role: "Senior iOS Developer",
        company: "Qintess — Loterias Caixa (Caixa Econômica Federal)",
        period: "10/2022 – 12/2025",
        bullets: [
          "Atuei por 3+ anos no aplicativo oficial iOS das Loterias Caixa (4–5 milhões de usuários ativos, com picos sazonais como a Mega da Virada), evoluindo estabilidade, performance e compatibilidade de versões iOS/Xcode.",
          "Mantive e evoluí a base UIKit em Swift 5.5+ (até Swift 6) com Storyboard/XIB e MVC, estruturando novas funcionalidades — Apostas Favoritas e Marketplace de bolões e combos — em MVVM + Combine, UICollectionView com Diffable Data Sources e Core Data.",
          "Implementei acessibilidade VoiceOver e integração nativa com Apple Wallet, garantindo conformidade contínua com as diretrizes de privacidade e revisão da App Store.",
          "Coordenei entregas em Git Flow para o time de 4 desenvolvedores iOS e gerenciei builds e releases via Xcode Archive.",
        ],
      },
      {
        role: "iOS Developer",
        company: "Invillia — PagSeguro",
        period: "12/2021 – 09/2022",
        bullets: [
          "Desenvolvi a plataforma de saque-aniversário FGTS no ecossistema PagSeguro (Swift, XIB/ViewCode, SwiftUI e integração Flutter via Method Channel), com feature toggles e CI/CD no Bitrise.",
        ],
      },
      {
        role: "Mobile Developer",
        company: "Vizir — Natura & Co",
        period: "04/2021 – 12/2021",
        bullets: [
          "Desenvolvi Natura Pay e Natura FVN em projeto híbrido iOS nativo (ViewCode/Swift) + React Native (iOS Native Modules), com backend Node.js/TypeScript na AWS e observabilidade com Elasticsearch.",
        ],
      },
      {
        role: "Analista de Sistemas",
        company: "Qintess — Polícia Federal",
        period: "11/2020 – 03/2021",
        bullets: [
          "Atuei na sustentação e evolução de sistemas legados críticos da Polícia Federal em Java 6–8, garantindo continuidade operacional e correção de incidentes em produção.",
        ],
      },
      {
        role: "Analista de Sistemas Sênior",
        company: "Connectis — Banco do Brasil",
        period: "10/2019 – 11/2020",
        bullets: [
          "Migrei o processamento em lote de 20 GB da validação de taxas de intercâmbio (Visa, Mastercard, Elo) do mainframe COBOL para arquitetura híbrida com Java Quarkus, Spring Batch e Angular 8 na plataforma 3.0 do BB, reduzindo o tempo de execução de 50 min para 5 min (-90%).",
        ],
      },
      {
        role: "Analista de Sistemas Pleno",
        company: "Cast Group — Banco do Brasil",
        period: "08/2018 – 11/2019",
        bullets: [
          "Desenvolvi o projeto Blockchain SBP (Sistema Brasileiro de Poderes) com Hyperledger Fabric, Node.js, CouchDB e OpenShift, além de sustentação de rotinas mainframe (COBOL/Natural/JCL).",
        ],
      },
      {
        role: "Analista de Sistemas Júnior",
        company: "Stefanini",
        period: "06/2016 – 08/2018",
        bullets: [
          "Mantive e migrei rotinas mainframe (COBOL e Natural) e desenvolvi rotinas em Java com frontend AngularJS.",
        ],
      },
    ],
    projects: [
      {
        name: "SwiftDataTCA — Open source (82 stars · 11 forks)",
        description:
          "Referência e sample pioneiro integrando SwiftData (WWDC 2023) com The Composable Architecture (TCA) para apps iOS modernos, construído junto à comunidade Point-Free.",
        link: "github.com/SouzaRodrigo61/SwiftDataTCA",
      },
      {
        name: "DivinaPay (Divina Cashless) — Sócio Desenvolvedor (encerrada em 2025)",
        description:
          "Plataforma de pagamentos cashless para eventos: app Flutter, backend Rust (Axum/Salvo), PostgreSQL e painel Svelte 5. Processou R$ 2M+ em transações em 30+ eventos sob picos elevados de concorrência.",
        link: "divinapay.com",
      },
      {
        name: "Kernos — WMS no celular para distribuidoras",
        description:
          "Produto próprio: WMS sem coletor, no celular da equipe, para distribuidoras de Brasília/DF. Backend em Rust (Axum, PostgreSQL multi-tenant com isolamento testado), webapp React e integração MCP.",
        link: "kernos.com.br",
      },
      {
        name: "codemode-cli & rtk — Open source (tooling para agentes de IA)",
        description:
          "Binários Rust usados no fluxo diário: codemode-cli colapsa N tool-calls em 1 script Rhai sandboxed (3.813 tool-calls evitadas em 279 execuções); rtk comprime output de shell antes do contexto (91% de redução em 17,8 mil comandos).",
        link: "github.com/SouzaRodrigo61/codemode-cli",
      },
      {
        name: "Sistema de gestão de campanhas — Desenvolvedor (trabalho voluntário)",
        description:
          "Plataforma multi-tenant de campanhas e gestão financeira evoluída de Flutter para Next.js + Rust (Axum, PostgreSQL), com isolamento por organização e deploy automatizado em VPS própria no Brasil via Coolify.",
      },
    ],
    education: [
      {
        title: "Pós-graduação em Desenvolvimento Mobile",
        institution: "Universidade Católica de Brasília (UCB)",
        period: "2019 – 2021",
      },
      {
        title: "Bacharelado em Sistemas de Informação",
        institution: "Centro Universitário Projeção",
        period: "2016 – 2019",
      },
    ],
    skills: [
      { group: "Mobile", items: "Swift, UIKit, SwiftUI, Combine, Core Data, TCA, Flutter, Dart, BLoC, React Native, Kotlin/Android" },
      { group: "Backend", items: "Rust (Axum/Salvo), Java (Quarkus, Spring Batch), Node.js, .NET Core, PostgreSQL, MongoDB, Supabase" },
      { group: "Web", items: "React, Next.js, TypeScript, Angular, Tailwind CSS" },
      { group: "Infra & Qualidade", items: "Docker, Kubernetes, GitHub Actions, Bitrise, Coolify, Datadog (RUM/Logs), OpenFeature, Maestro e2e, testes automatizados" },
      { group: "Engenharia AI-first", items: "Claude Code, Codex, Grok Build, OpenCode, orquestração de subagentes, MCP, programmatic tool calling, sandboxing, redução de contexto (codemode-cli, RTK)" },
    ],
    languages: ["Português (nativo)", "Inglês (intermediário)"],
  },
  en: {
    name: "Rodrigo Santos de Souza",
    title: "Senior iOS & Full-Stack Engineer — Mobile, Backend & Fintech | AI-first Engineering",
    location: "Brasília, Brazil",
    contacts: CONTACTS,
    summary:
      "Senior engineer with 10+ years shipping mission-critical mobile apps and backends at Caixa (4–5M users), Banco do Brasil (-90% on a 20 GB batch migration), PagSeguro and fintechs (partner SDK for a 200k-employee payroll; R$ 2M+ BRL in cashless payments). Full-stack across native mobile (iOS/Swift, Kotlin/Android), cross-platform (Flutter, React Native), React/Next.js web, and Rust, Java, Node.js and .NET Core backends. AI-first engineering workflow backed by specifications, independent verification and automated testing.",
    sections: {
      experience: "Professional Experience",
      projects: "Projects & Open Source",
      education: "Education",
      skills: "Technical Skills",
      languages: "Languages",
    },
    experiences: [
      {
        role: "Senior Full-Stack Mobile Developer",
        company: "Vale Consignado (payroll-loan fintech) — via Smart System until 08/2026; hired in-house in 09/2026",
        period: "02/2026 – present",
        bullets: [
          "Built the payroll-loan credit funnel from scratch in the main Flutter app: simulation, anti-fraud biometrics/document verification, OTP, e-signature and disbursement, with interrupted-journey resumption.",
          "Consolidated home-screen orchestration (multiple pollers and cubits) into a single BLoC + restartable() architecture, eliminating race conditions and production bugs (blank screen, concurrent polling).",
          "Developed the white-label SDK for partners (B2B2C model, including a partner app serving a 200k-employee payroll) in both React Native and Flutter: npm Trusted Publishing (OIDC), end-to-end document encryption (RSA-OAEP + HMAC-SHA256) and remote feature-flag kill switch.",
          "Implemented observability with Datadog (RUM + Logs) across Flutter and React Native, with 100% test coverage in critical telemetry, cache and feature-flag modules.",
          "Contributed to the .NET Core credit-decision microservice (per-partner eligibility, RSA decryption and HMAC hashing for secure lookup) and universal deep linking in the Next.js web app.",
        ],
      },
      {
        role: "Senior iOS Developer",
        company: "Qintess — Loterias Caixa (Caixa Econômica Federal, national lottery app)",
        period: "10/2022 – 12/2025",
        bullets: [
          "Worked for 3+ years on the official Caixa Lotteries iOS app (4–5 million active users, with major seasonal peaks such as Mega da Virada), driving stability, performance and continuous iOS/Xcode compatibility.",
          "Maintained and evolved the Swift 5.5+ (up to Swift 6) UIKit codebase (Storyboard/XIB, MVC), building new features — Favorite Bets and Syndicate/Combo Marketplace — with MVVM + Combine, UICollectionView Diffable Data Sources and Core Data.",
          "Implemented VoiceOver accessibility and native Apple Wallet integration, ensuring ongoing compliance with App Store privacy and review guidelines.",
          "Coordinated Git Flow deliveries across a 4-developer iOS team and managed production releases via Xcode Archive.",
        ],
      },
      {
        role: "iOS Developer",
        company: "Invillia — PagSeguro",
        period: "12/2021 – 09/2022",
        bullets: [
          "Developed the FGTS anniversary-withdrawal platform in the PagSeguro ecosystem (Swift, XIB/ViewCode, SwiftUI and Flutter Method Channel), with feature toggles and CI/CD on Bitrise.",
        ],
      },
      {
        role: "Mobile Developer",
        company: "Vizir — Natura & Co",
        period: "04/2021 – 12/2021",
        bullets: [
          "Developed Natura Pay and Natura FVN in a hybrid native-iOS (ViewCode/Swift) + React Native project (iOS Native Modules), with a Node.js/TypeScript backend on AWS and Elasticsearch observability.",
        ],
      },
      {
        role: "Systems Analyst",
        company: "Qintess — Brazilian Federal Police (Polícia Federal)",
        period: "11/2020 – 03/2021",
        bullets: [
          "Maintained and evolved mission-critical legacy systems for the Brazilian Federal Police in Java 6–8, ensuring operational continuity and production incident resolution.",
        ],
      },
      {
        role: "Senior Systems Analyst",
        company: "Connectis — Banco do Brasil",
        period: "10/2019 – 11/2020",
        bullets: [
          "Migrated a 20 GB card-network interchange-fee batch validation workload (Visa, Mastercard, Elo) from COBOL mainframe to a hybrid Java Quarkus, Spring Batch and Angular 8 architecture on BB's 3.0 platform, cutting processing time from 50 min to 5 min (-90%).",
        ],
      },
      {
        role: "Systems Analyst",
        company: "Cast Group — Banco do Brasil",
        period: "08/2018 – 11/2019",
        bullets: [
          "Developed the SBP Blockchain project (Brazilian powers-of-attorney system) with Hyperledger Fabric, Node.js, CouchDB and OpenShift, plus mainframe maintenance (COBOL/Natural/JCL).",
        ],
      },
      {
        role: "Junior Systems Analyst",
        company: "Stefanini",
        period: "06/2016 – 08/2018",
        bullets: [
          "Maintained and migrated mainframe routines (COBOL and Natural) and developed Java services with AngularJS frontends.",
        ],
      },
    ],
    projects: [
      {
        name: "SwiftDataTCA — Open source (82 stars · 11 forks)",
        description:
          "Early reference architecture and sample integrating SwiftData (WWDC 2023) with The Composable Architecture (TCA) for modern iOS apps, built with the Point-Free community.",
        link: "github.com/SouzaRodrigo61/SwiftDataTCA",
      },
      {
        name: "DivinaPay (Divina Cashless) — Founding Developer (wound down in 2025)",
        description:
          "Cashless payments platform for live events: Flutter app, Rust backend (Axum/Salvo), PostgreSQL and Svelte 5 operational dashboard. Processed R$ 2M+ (BRL) across 30+ events under high concurrency peaks.",
        link: "divinapay.com",
      },
      {
        name: "Kernos — Mobile WMS for distributors",
        description:
          "Own product: handheld-free mobile WMS for distributors in Brasília, Brazil. Rust backend (Axum, multi-tenant PostgreSQL with integration-tested isolation), React webapp and MCP integration.",
        link: "kernos.com.br",
      },
      {
        name: "codemode-cli & rtk — Open source (AI agent tooling)",
        description:
          "Rust binaries used daily: codemode-cli collapses N tool calls into 1 sandboxed Rhai script (3,813 tool calls avoided across 279 runs); rtk compresses shell output before context ingestion (91% reduction across 17.8k commands).",
        link: "github.com/SouzaRodrigo61/codemode-cli",
      },
      {
        name: "Campaign management system — Developer (volunteer work)",
        description:
          "Multi-tenant campaign and financial-management platform evolved from Flutter to Next.js + Rust (Axum, PostgreSQL), with strict per-organization isolation and automated deployment on a self-managed VPS in Brazil via Coolify.",
      },
    ],
    education: [
      {
        title: "Postgraduate degree in Mobile Development",
        institution: "Universidade Católica de Brasília (UCB)",
        period: "2019 – 2021",
      },
      {
        title: "B.Sc. in Information Systems",
        institution: "Centro Universitário Projeção",
        period: "2016 – 2019",
      },
    ],
    skills: [
      { group: "Mobile", items: "Swift, UIKit, SwiftUI, Combine, Core Data, TCA, Flutter, Dart, BLoC, React Native, Kotlin/Android" },
      { group: "Backend", items: "Rust (Axum/Salvo), Java (Quarkus, Spring Batch), Node.js, .NET Core, PostgreSQL, MongoDB, Supabase" },
      { group: "Web", items: "React, Next.js, TypeScript, Angular, Tailwind CSS" },
      { group: "Infra & Quality", items: "Docker, Kubernetes, GitHub Actions, Bitrise, Coolify, Datadog (RUM/Logs), OpenFeature, Maestro e2e, automated testing" },
      { group: "AI-first Engineering", items: "Claude Code, Codex, Grok Build, OpenCode, sub-agent orchestration, MCP, programmatic tool calling, sandboxing, context reduction (codemode-cli, RTK)" },
    ],
    languages: ["Portuguese (native)", "English (intermediate)"],
  },
}
