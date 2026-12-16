---
id: capstone-rag
order: 2
category: backend
stack: Python, FastAPI, Azure OpenAI, PostgreSQL, PGVector, SQLModel
repoUrl: https://github.com/BeinBout/Capstone-Project-AI
repoLabel_en: View BeinBout/Capstone-Project-AI
repoLabel_de: BeinBout/Capstone-Project-AI ansehen
repoLabel_id: Lihat BeinBout/Capstone-Project-AI
status_en: Shipped · Team Capstone
status_de: Abgeschlossen · Team-Capstone
status_id: Selesai · Team Capstone
badge_en: SHIPPED ARCHITECTURE · TEAM CAPSTONE 2025
badge_de: ABGESCHLOSSENE ARCHITEKTUR · TEAMPROJEKT 2025
badge_id: ARSITEKTUR TERIMPLEMENTASI · CAPSTONE TIM 2025
title_en: AI Service: NLP and RAG-Based Analysis
title_de: AI Service: NLP- und RAG-basierte Analyse
title_id: AI Service: Analisis Berbasis NLP dan RAG
context_en: Coding Camp Dicoding & DBS Foundation 2025 · Team Project
context_de: Coding Camp Dicoding & DBS Foundation 2025 · Teamprojekt
context_id: Coding Camp Dicoding & DBS Foundation 2025 · Proyek Tim
summary_en: Backend service that analyzes user-submitted problems using natural language processing and Retrieval-Augmented Generation (RAG) backed by PostgreSQL PGVector and Azure OpenAI.
summary_de: Backend-Dienst zur Analyse von Nutzeranfragen mit Natural Language Processing und Retrieval-Augmented Generation (RAG) auf Basis von PostgreSQL PGVector und Azure OpenAI.
summary_id: Layanan backend untuk menganalisis permasalahan pengguna dengan pemrosesan bahasa alami dan Retrieval-Augmented Generation (RAG) memakai PostgreSQL PGVector serta Azure OpenAI.
---

<!-- lang:en -->
## 01 / Request & Retrieval Pipeline (RAG)

The service validates incoming payloads through FastAPI and SQLModel, converts queries into vector embeddings via Azure OpenAI, retrieves relevant context from PostgreSQL PGVector, and returns grounded analysis as structured JSON.

```mermaid
flowchart LR
  CLIENT["Client Request"]
  API["FastAPI + SQLModel"]
  EMB["Azure OpenAI Embeddings"]
  DB["PostgreSQL + PGVector"]
  LLM["Azure OpenAI Synthesis"]
  OUT["Structured JSON Response"]

  CLIENT --> API
  API --> EMB
  EMB --> DB
  DB --> LLM
  LLM --> OUT
```

## 02 / Service Stack & Component Roles

| Layer | Technology | Responsibility |
| :--- | :--- | :--- |
| API & Schema | `Python · FastAPI · SQLModel` | Typed request validation, endpoint routing, and ORM models |
| Vector Store | `PostgreSQL · PGVector` | Storing document embeddings and executing similarity lookups |
| Inference | `Azure OpenAI` | Generating embeddings and context-grounded problem analysis |

## 03 / Engineering Focus in the Team

- **REST Endpoint & Data Modeling:** Structured FastAPI routes with SQLModel schemas to keep request and response contracts consistent.
- **RAG Retrieval Integration:** Connected PostgreSQL PGVector similarity results into the prompt context before inference to keep responses grounded in stored knowledge.

> Built collaboratively as a team capstone project for Coding Camp powered by Dicoding & DBS Foundation (2025). Source repository is publicly verifiable on GitHub.

<!-- lang:de -->
## 01 / Anfrage- und Retrieval-Ablauf (RAG)

Der Dienst prüft eingehende Anfragen über FastAPI und SQLModel, erzeugt Embeddings über Azure OpenAI, ruft passenden Kontext aus PostgreSQL PGVector ab und liefert eine strukturierte JSON-Antwort zurück.

```mermaid
flowchart LR
  CLIENT["Client-Anfrage"]
  API["FastAPI + SQLModel"]
  EMB["Azure OpenAI Embeddings"]
  DB["PostgreSQL + PGVector"]
  LLM["Azure OpenAI Auswertung"]
  OUT["Strukturierte JSON-Antwort"]

  CLIENT --> API
  API --> EMB
  EMB --> DB
  DB --> LLM
  LLM --> OUT
```

## 02 / Eingesetzte Komponenten

| Schicht | Technologie | Aufgabe |
| :--- | :--- | :--- |
| API & Datenmodell | `Python · FastAPI · SQLModel` | Typisierte Eingabeprüfung, Routing und relationale Modelle |
| Vektorspeicher | `PostgreSQL · PGVector` | Speicherung von Embeddings und Vektor-Ähnlichkeitssuche |
| KI-Anbindung | `Azure OpenAI` | Erzeugung von Embeddings und quellenbasierter Analyse |

## 03 / Umgesetzte Schwerpunkte im Team

- **REST-Schnittstelle & Datenvalidierung:** Sauber definierte FastAPI-Endpunkte mit SQLModel-Schemata für verlässliche Datenstrukturen.
- **RAG-Datenbankanbindung:** Verknüpfung der PGVector-Suchtreffer mit dem Prompt-Kontext für nachvollziehbare Antworten.

> Gemeinsam im Team als Abschlussprojekt beim Coding Camp powered by Dicoding & DBS Foundation (2025) entwickelt. Quellcode öffentlich auf GitHub einsehbar.

<!-- lang:id -->
## 01 / Alur Permintaan & Retrieval (RAG)

Layanan memvalidasi payload masuk menggunakan FastAPI dan SQLModel, mengubah query menjadi vektor embedding lewat Azure OpenAI, mengambil konteks paling relevan dari PostgreSQL PGVector, lalu mengembalikan analisis dalam format JSON terstruktur.

```mermaid
flowchart LR
  CLIENT["Permintaan Klien"]
  API["FastAPI + SQLModel"]
  EMB["Azure OpenAI Embeddings"]
  DB["PostgreSQL + PGVector"]
  LLM["Sintesis Azure OpenAI"]
  OUT["Respons JSON Terstruktur"]

  CLIENT --> API
  API --> EMB
  EMB --> DB
  DB --> LLM
  LLM --> OUT
```

## 02 / Peran Komponen Layanan

| Lapisan | Teknologi | Tanggung Jawab |
| :--- | :--- | :--- |
| API & Skema | `Python · FastAPI · SQLModel` | Validasi input bertipe, routing endpoint, dan model ORM |
| Penyimpanan Vektor | `PostgreSQL · PGVector` | Menyimpan vektor embedding dan menjalankan pencarian kemiripan |
| Inferensi | `Azure OpenAI` | Pembuatan embedding dan analisis berbasis konteks rujukan |

## 03 / Fokus Pengerjaan dalam Tim

- **Perancangan Endpoint REST & Validasi Skema:** Menyusun endpoint FastAPI dengan skema SQLModel agar struktur request dan response konsisten.
- **Integrasi Pencarian Vektor RAG:** Menghubungkan hasil query PostgreSQL PGVector ke konteks prompt Azure OpenAI sebelum inferensi.

> Dibangun secara kolaboratif bersama tim pada Coding Camp powered by Dicoding & DBS Foundation (2025). Repositori kode sumber dapat diverifikasi langsung di GitHub.
