# Daniel Esteban Cardenas Jerez
Applied AI Engineer — Production Agents, LLM Evaluation & Forward Deployment

Campinas, Brazil · Remote (UTC−3, overlaps US hours) · +55 (19) 99163-7317

\mbox{daniestebanc@hotmail.com} · [linkedin.com/in/dancarjes](https://linkedin.com/in/dancarjes) · [github.com/carjes232](https://github.com/carjes232) · [danielcardenas.dev](https://danielcardenas.dev)

## Profile

Applied AI engineer (professional ML since 2023) working directly with operations teams from discovery to rollout. Sole engineer on a production Microsoft Teams document agent and an inherited voice agent (~37k calls in Q3 2026), owning deployment, evaluation and support in Python and TypeScript. Engineering Physics background with edge ML.

## Experience

**Lean Tech — AI Engineer** · Contract (full-time) · Remote · Feb 2026 – Present

- Sole engineer for Quiver, a Microsoft Teams assistant that drafts editable SOPs and Visio flowcharts for logistics QA. QA leadership estimated **~636 hours saved over four months** across 212 documents (SOP prep down from 7 to 4 hours). Owned architecture, AWS EC2 deployment and production support; ran separate DEV/PROD environments, added Slack delay alerts and request recovery. 32 requesters used it in October 2026.
- Rebuilt flowchart generation as a three-agent loop (orchestrator, Python-script generator, visual judge with automated correction); caught Visio rendering mismatches before release, compared renderers against reference Visio files to adopt Aspose, and fixed editable layouts with an analyst.
- Took over an inherited Vapi voice-agent platform as sole developer (**36,897 recorded calls in Q3 2026**); diagnosed ~10-minute voicemail loops, switched to Vapi voicemail detection, hardened end-call logic, and built single-turn tests and multi-turn adversarial simulations.
- Voice cost audit (retrospective, late Aug vs. early Sep 2026 cohorts): **~70% lower mean recorded cost per call with cost data**; added Google/Microsoft corporate sign-in.

**Solenium — ML Engineer / Firmware Developer** · Full-time · On-site · Medellín · Jan 2025 – Feb 2026

- Led the ML component of a smart-meter energy-disaggregation platform, integrating inference with embedded Linux/Yocto, telemetry, retraining and device recovery, running at **10 Hz with sub-2-second inference**.
- Developed field-attendance computer vision with face matching, liveness, OCR, offline handling and API integration; supported physical-device debugging and operational handover.

**XM S.A. E.S.P. — Market Development Analyst** · Medellín · Jul 2024 – Jan 2025

- At Colombia's electricity market operator, built Python/pandas/SQL reconciliation across databases, files and APIs, producing auditable reports and resolving operational discrepancies with stakeholders.

**Magnus — Machine Learning Engineer** · Full-time · Remote · May 2023 – Jul 2024

- Built Azure OpenAI applications for clinical simulations, medical training and survey-feedback analysis, with prompt testing and evaluation.
- Implemented RAG with FAISS and PostgreSQL vector search behind Flask APIs, and compared OpenAI, SBERT and Cohere embeddings for retrieval quality.

## Selected Projects

- **[Multilingual RAG](https://github.com/carjes232/multilingual-multihop-rag):** FastAPI, BGE-M3, pgvector, local models and source citations; retrieval and latency evaluation.
- **Multi-agent engineering controls:** model routing, isolated Git worktrees, persistent workers, durable callbacks and independent acceptance of agent output.
- **Connected systems:** ESP32/Azure MQTT/TLS telemetry, camera/OCR monitoring and voice-to-inventory flows.

## Technical Skills

**AI & data:** Python, LLM agents, LLM evaluation, RAG, embeddings, LangGraph, Azure OpenAI, Gemini, Vapi, SQL, PostgreSQL/pgvector, FAISS, pandas

**Backend & platform:** FastAPI, Flask, TypeScript, React, REST, MCP, Docker, GitHub Actions, AWS EC2, Azure, Linux

**Embedded:** C, STM32, FreeRTOS, ESP32, Yocto, MQTT, telemetry, OTA/recovery

## Education & Languages

B.Sc. Engineering Physics — Universidad Nacional de Colombia, 2025 · GPA 4.5/5.0

Certificates: IBM AI Engineering · IBM Generative AI Engineering with LLMs · Stanford/DeepLearning.AI Machine Learning

English — C1 (IELTS 7.0) · Spanish — Native · Portuguese — Intermediate
