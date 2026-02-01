# 🎂 Birthday Countdown Experience

A calm, full-stack application that sends daily birthday countdown emails and opens a gentle, emotionally supportive web experience.  
This project was intentionally designed to feel like a **best friend checking in**, not a notification system.

---

## ✨ Why I Built This

I wanted to build something personal and meaningful — not another productivity or tracking app.

The idea was simple:
- Send one message per day leading up to a birthday
- Each message should feel reassuring, validating, and human
- The web experience should feel calm, warm, and intentional

This project focuses on **emotional UX**, clean architecture, and thoughtful trade-offs rather than feature-heavy complexity.

---

## 🧠 What It Does

- Calculates the number of days remaining until a birthday
- Sends a **daily email reminder** leading up to the birthday
- Each email links to a **daily web page**
- The web page displays:
  - A calm, designed layout
  - A day-specific message (best-friend tone)
  - A personal image with safe fallback handling
- Uses one consistent layout to keep the experience grounded and non-overwhelming

---

## 🏗️ Architecture Overview

### Backend (Node.js + Express)
- Handles birthday date logic
- Calculates days remaining
- Sends daily emails using Nodemailer
- Exposes a small API (`/days-left`) for the frontend
- Uses environment variables for secure configuration
- Enables CORS for frontend communication

### Frontend (React + Vite)
- Fetches the current day from the backend
- Renders a single, stable UI layout
- Displays day-specific messages
- Loads personal images with a fallback strategy
- Focuses on typography, spacing, and subtle motion
- Designed mobile-first and intentionally minimal

---

## 🎨 Design Philosophy

- **Emotion over gamification**
- **One layout, many days** (simplicity > novelty)
- Subtle motion instead of heavy animation
- Vibrant but soft color palette
- Messages written in a best-friend voice
- Familiarity and safety over surprise

---

## ⚖️ Key Technical Decisions & Trade-offs

- Kept daily messages in the **frontend** to reduce backend complexity
- Skipped hosting images inside emails to avoid unnecessary infrastructure
- Used a **single reusable layout** instead of multiple daily layouts
- Added image fallback logic to prevent broken UI while iterating
- Chose not to deploy initially to focus on experience quality over reach

These decisions were made intentionally to keep the system maintainable and calm.

---

## ▶️ Run Locally

### Backend
```bash
cd backend
npm install
node index.js
