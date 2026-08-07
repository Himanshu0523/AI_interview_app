# AI Interviewer Platform 🤖🎙️

An AI-powered mock interview application designed to help job seekers practice technical and behavioral interviews with real-time feedback, speech-to-speech interaction, resume analysis, and detailed performance reports.

---

## 🌐 Live Deployments

* 🌐 **Frontend (Vercel):** [https://ai-interview-mujkcuze1-himanshu-satpute-s-projects.vercel.app/](https://ai-interview-mujkcuze1-himanshu-satpute-s-projects.vercel.app/)
* ⚙️ **Backend (Railway):** [https://aiinterviewapp-production-d325.up.railway.app/docs](https://aiinterviewapp-production-d325.up.railway.app/docs)

---

## ✨ Features

* 📝 **Resume Parser & Skill Analysis:** Upload your resume to extract key skills and automatically tailor interview questions.
* 🎙️ **Voice & Text Interviews:** Real-time AI interview practice with speech-to-text and text-to-speech integration.
* 📊 **Performance Reports & Feedback:** Detailed post-interview scorecards analyzing content accuracy, delivery tone, and pacing.
* 🎯 **Skill-Gap Diagnostic:** Identify weak technical or behavioral areas and track progression over multiple sessions.
* 💻 **Interactive Dashboard:** Complete history of mock sessions, reports, scheduling, and profile settings.

---

## 🛠️ Tech Stack

### **Frontend**
* **Framework:** React + Vite
* **Styling:** CSS / Tailwind CSS
* **Routing:** React Router v6
* **State Management:** Redux Toolkit

### **Backend**
* **Framework:** Python (FastAPI)
* **WebSockets:** Real-time interview streaming
* **API Documentation:** Swagger UI / OpenAPI

---

## 🚀 Quick Start Guide

### **1. Prerequisites**
* [Node.js](https://nodejs.org/) (v18+ recommended)
* [Python](https://www.python.org/) (v3.10+ recommended)

---

### **2. Setup Backend**

```bash
# Navigate to backend folder
cd backend

# Create virtual environment (optional but recommended)
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn app.main:app --reload
```
> Backend running at: **`http://localhost:8000`**  
> API Docs (Swagger): **`http://localhost:8000/docs`**

---

### **3. Setup Frontend**

```bash
# Open a new terminal and navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```
> Frontend running at: **`http://localhost:5173`**

---

## 📁 Project Structure

```text
AI_interview_app/
├── backend/               # FastAPI backend server
│   ├── app/
│   │   ├── api/           # API routes (interview, report, resume, speech)
│   │   ├── core/          # Core configurations & session stores
│   │   └── main.py        # FastAPI entrypoint
│   └── requirements.txt
│
└── frontend/              # React Vite frontend application
    ├── src/
    │   ├── app/           # App routes & main configurations
    │   ├── layouts/       # Main, Auth, Dashboard, and Interview layouts
    │   ├── pages/         # Application pages (Home, Dashboard, Interview, etc.)
    │   └── services/      # API communication modules
    ├── package.json
    └── vite.config.js
```

---

## 📜 License

This project is licensed under the MIT License.
