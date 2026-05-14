# AI Exam Proctoring System

An AI-powered real-time online examination monitoring platform built using React, FastAPI, YOLOv8, OpenCV, and MySQL.

This system monitors students during online exams using computer vision and AI-based suspicious activity detection.

---

# Features

## AI Monitoring
- Mobile phone detection using YOLOv8
- Multiple face detection
- No face detection
- Real-time webcam surveillance
- AI confidence scoring

## Security Features
- Fullscreen monitoring
- Tab switch detection
- Live suspicious activity alerts
- Screenshot evidence capture

## Admin Dashboard
- Real-time monitoring analytics
- Search and filter violations
- Pagination support
- Screenshot evidence viewer
- Risk score tracking
- Violation database management

## Analytics
- Violation charts
- Detection trends
- Activity feed
- Live statistics dashboard

## UI Features
- Enterprise dashboard design
- Responsive React frontend
- Glassmorphism UI
- Sidebar navigation
- Toast notifications
- Real-time activity feed

---

# Tech Stack

## Frontend
- React.js
- Tailwind CSS
- Axios
- Recharts
- React Toastify
- React Webcam

## Backend
- FastAPI
- Python
- YOLOv8
- OpenCV
- NumPy
- PIL

## Database
- MySQL

---

# Project Architecture

Frontend (React)
↓
FastAPI Backend
↓
YOLOv8 + OpenCV Detection Engine
↓
MySQL Database Storage

---

# Detection Capabilities

| Detection Type | Description |
|---|---|
| Mobile Phone Detection | Detects mobile phone usage |
| Multiple Face Detection | Detects more than one person |
| No Face Detection | Detects absence of candidate |
| Tab Switch Monitoring | Detects browser tab switching |
| Fullscreen Monitoring | Detects fullscreen exit |
| Screenshot Capture | Stores suspicious activity evidence |

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Niyathi19/AI-Exam-Proctoring-System.git
```

---

# Backend Setup

## Navigate to project

```bash
cd AI-Exam-Proctoring-System
```

## Create virtual environment

```bash
python3 -m venv venv
```

## Activate virtual environment

### Linux / Mac

```bash
source venv/bin/activate
```

### Windows

```bash
venv\Scripts\activate
```

## Install dependencies

```bash
pip install fastapi uvicorn opencv-python ultralytics pillow numpy mysql-connector-python python-multipart
```

## Run backend

```bash
uvicorn main:app --reload
```

Backend runs at:

```text
http://127.0.0.1:8000
```

---

# Frontend Setup

## Navigate to frontend

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Start frontend

```bash
npm start
```

Frontend runs at:

```text
http://localhost:3000
```

---

# Database Setup

## Create MySQL database

```sql
CREATE DATABASE proctoring_system;
```

## Create violations table

```sql
CREATE TABLE violations (

    id INT AUTO_INCREMENT PRIMARY KEY,

    student_name VARCHAR(255),

    violation_type VARCHAR(255),

    cheating_score INT,

    screenshot TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
```

---

# Screenshots

## Login Page
- Student authentication interface

## AI Monitoring Dashboard
- Live webcam monitoring
- AI detection alerts
- Analytics charts

## Admin Dashboard
- Violation records
- Screenshot evidence
- Monitoring statistics

---

# Future Enhancements

- JWT authentication
- Video recording evidence
- Audio monitoring
- Cloud deployment
- AI behavior analysis
- Multi-student live monitoring
- Session replay system

---

# Resume Description

Built a full-stack AI-powered online examination monitoring platform using React, FastAPI, YOLOv8, OpenCV, and MySQL with real-time webcam surveillance, suspicious activity detection, screenshot evidence capture, analytics dashboard, fullscreen/tab-switch monitoring, and admin reporting features.

---

# Author

Niyathi Devadiga

---

# License

This project is developed for educational and portfolio purposes.
