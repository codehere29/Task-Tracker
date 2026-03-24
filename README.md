# 🚀 Multi-View Project Tracker

A modern frontend project management interface built with **React + TypeScript + Tailwind CSS**, designed to handle complex UI interactions with high performance and zero reliance on external UI or drag-and-drop libraries.

🔗 **Live Demo:** <your-vercel-link>

---

## ✨ Features

* 📌 **Kanban Board View**

  * Drag and drop tasks across columns to update status
  * Custom-built drag-and-drop (no libraries)
  * Visual feedback with placeholders and smooth transitions

* 📋 **List View with Virtual Scrolling**

  * Handles 500+ tasks efficiently
  * Custom virtual scrolling implementation
  * Sorting by title, priority, and due date
  * Inline status updates

* 📊 **Timeline (Gantt) View**

  * Visualize tasks across the current month
  * Dynamic task bars based on start and due dates
  * Today indicator for real-time context

* 👥 **Live Collaboration Simulation**

  * Simulated users interacting with tasks
  * Avatar stacking and animated transitions

* 🔍 **Advanced Filtering**

  * Filter by status, priority, assignee, and date range
  * URL-synced filters for shareable state

---

## 🧠 Key Highlights

* Fully **custom drag-and-drop system** built from scratch
* **Virtual scrolling** implemented without external libraries
* Single shared state across multiple views (no re-fetching)
* Responsive design for desktop and tablet
* Clean, minimal UI with focus on usability and performance

---

## 🧪 Interaction Tip

👉 You can drag any task card between columns in the **Kanban view** to update its status in real time.

---

## 🛠️ Tech Stack

* React (with TypeScript)
* Tailwind CSS
* Zustand / Context API (based on your implementation)

---

## ⚙️ Setup Instructions

```bash
npm install
npm run dev
```

For production build:

```bash
npm run build
npm run preview
```

---

## 📌 Notes

This project focuses on building core frontend functionality from scratch, including drag-and-drop and virtual scrolling, to demonstrate strong fundamentals in UI architecture, performance optimization, and state management.
