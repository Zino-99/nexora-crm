# Nexora CRM

> Modern CRM platform for managing customers, contacts, leads and sales opportunities.

🚧 **Work in progress** — the front-end foundations (routing, internationalisation, first pages) are in place; the Symfony API is next.

*[Version française plus bas](#version-française)*

## Tech stack

| Layer | Technologies |
|---|---|
| Front-end | React · TypeScript · Vite · Tailwind CSS · React Router · i18next (EN/FR) |
| Back-end *(planned)* | Symfony 7.4 LTS · PHP 8.4 · Doctrine ORM |
| Database *(planned)* | MySQL 8 |
| Infrastructure *(planned)* | Docker · GitHub Actions |

## Project structure

```
frontend/   React application (feature-based: auth, dashboard, clients)
backend/    Symfony API (coming soon)
docs/       Technical documentation and conventions
```

## Getting started (front-end)

```bash
cd frontend
npm install
npm run dev
```

---

## Version française

**Nexora CRM** est une plateforme CRM moderne pour gérer clients, contacts, prospects et opportunités commerciales.

🚧 **Projet en cours** : les fondations du front-end (routage, internationalisation FR/EN, premières pages) sont en place ; l'API Symfony arrive ensuite.

**Stack actuelle :** React, TypeScript, Tailwind CSS, i18next.  
**Prévu :** Symfony 7.4 LTS, PHP 8.4, MySQL 8, Docker, GitHub Actions.
