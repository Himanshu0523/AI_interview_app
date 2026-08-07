# AI Interviewer Platform

An AI-powered interview platform that conducts technical interviews, evaluates candidate responses, generates reports, analyzes resumes, and supports real-time voice-based interactions.

---

# Features

## Core Features

* AI Technical Interviewer
* Dynamic Question Generation
* Follow-Up Question Generation
* Resume-Based Interviews
* Interview Session Management
* Answer Evaluation & Scoring
* Interview Reports
* Voice-to-Text Interviews
* Text-to-Speech Responses
* WebSocket Real-Time Communication
* JWT Authentication
* PostgreSQL Persistence
* Redis Caching
* PDF Report Generation

---

# Architecture

```text
Frontend (React)

        │

        ▼

API Gateway (FastAPI)

        │

 ┌──────┴────────┐
 │               │

 ▼               ▼

Interview     Resume
 Service      Service

 │               │

 ▼               ▼

Question      Skill
 Engine        Extraction

 │               │

 ▼               ▼

LLM         Resume Parser

 │

 ▼

Evaluation Engine

 │

 ▼

Report Generator

 │

 ▼

PostgreSQL + Redis
```

---

# Tech Stack

## Frontend

* React
* TypeScript
* Vite
* Tailwind CSS

## Backend

* FastAPI
* SQLAlchemy
* PostgreSQL
* Redis

## AI

* Groq
* Llama 3
* Faster Whisper
* Piper TTS

## Infrastructure

* Docker
* Docker Compose
* GitHub Actions

---

# Folder Structure

```text
backend/

├── app/
│   ├── api/
│   ├── services/
│   ├── models/
│   ├── schemas/
│   ├── core/
│   ├── agents/
│   └── main.py
│
├── uploads/
├── tests/
├── requirements.txt
├── Dockerfile
└── docker-compose.yml
```

---

# Environment Variables

Create a .env file.

```env
GROQ_API_KEY=your_api_key

DATABASE_URL=postgresql://postgres:password@localhost/ai_interviewer

SECRET_KEY=your_secret_key

REDIS_HOST=localhost

REDIS_PORT=6379
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/ai-interviewer.git

cd ai-interviewer/backend
```

## Create Virtual Environment

```bash
python -m venv .venv
```

Windows

```bash
.venv\Scripts\activate
```

Linux/Mac

```bash
source .venv/bin/activate
```

## Install Dependencies

```bash
pip install -r requirements.txt
```

## Run Server

```bash
uvicorn app.main:app --reload
```

---

# API Endpoints

Base URL

```text
http://localhost:8000
```

---

## Health Check

### GET /

Response

```json
{
  "message": "AI Interviewer API Running"
}
```

---

# Interview APIs

## Start Interview

### POST /api/interview/start

Request

```json
{
  "role": "Frontend Developer",
  "experience": "Fresher",
  "skills": [
    "React",
    "JavaScript",
    "Redux"
  ]
}
```

Response

```json
{
  "session_id": "uuid",
  "question": "Explain React Virtual DOM."
}
```

---

## Next Question

### POST /api/interview/next

Request

```json
{
  "session_id": "uuid",
  "answer": "Virtual DOM is..."
}
```

Response

```json
{
  "score": 8,
  "question": "Explain React Reconciliation."
}
```

---

## Resume Interview

### POST /api/interview/resume-start

Request

```json
{
  "skills": [
    "React",
    "Docker",
    "AWS"
  ]
}
```

Response

```json
{
  "question": "Explain Docker Networking."
}
```

---

# Resume APIs

## Upload Resume

### POST /api/resume/upload

Content-Type

```text
multipart/form-data
```

Body

```text
resume.pdf
```

Response

```json
{
  "filename": "resume.pdf",
  "skills": [
    "Python",
    "React",
    "Docker",
    "AWS"
  ]
}
```

---

# Speech APIs

## Speech To Text

### POST /api/speech/transcribe

Content-Type

```text
multipart/form-data
```

Request

```text
audio.wav
```

Response

```json
{
  "text": "Tell me about React Hooks"
}
```

---

## Text To Speech

### POST /api/speech/speak

Request

```json
{
  "text": "Explain React Hooks"
}
```

Response

```json
{
  "audio_file": "uploads/audio.wav"
}
```

---

# Report APIs

## Generate Report

### GET /api/report/

Response

```json
{
  "session_id": "uuid",
  "role": "Frontend Developer",
  "questions": 10,
  "answers": 10,
  "average_score": 8.5,
  "strengths": [
    "Good understanding"
  ],
  "weaknesses": [
    "Needs more examples"
  ]
}
```

---

# Authentication APIs

## Login

### POST /api/auth/login

Response

```json
{
  "access_token": "jwt_token"
}
```

---

# WebSocket Endpoint

## Real-Time Voice Interview

```text
ws://localhost:8000/voice
```

Client Flow

```text
Voice Input
      │
      ▼
Speech To Text
      │
      ▼
AI Interviewer
      │
      ▼
Text To Speech
      │
      ▼
Voice Output
```

---

# Database Schema

## interviews

| Field           | Type    |
| --------------- | ------- |
| session_id      | UUID    |
| role            | VARCHAR |
| experience      | VARCHAR |
| total_questions | INTEGER |
| average_score   | FLOAT   |

---

# Future Roadmap

## Phase 1

* Resume Upload
* Question Generation
* Evaluation Engine

## Phase 2

* Voice Interviews
* Follow-Up Agent
* PDF Reports

## Phase 3

* Multi-Agent Architecture
* Interview Analytics
* Company Specific Interviews

## Phase 4

* Kubernetes Deployment
* Horizontal Scaling
* Distributed Agent System

---

# License

MIT License

Copyright (c) 2026 Himanshu Satpute

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files to deal in the Software without restriction.
