# StudyPlan — Interactive To-Do List App

**Author:** Imanishimwe Kersy Merissa  
**Course:** Advanced Frontend Web Development (Week 4 Assignment)  

---

## 📌 Project Overview
StudyPlan is a responsive, accessible single-page To-Do List application built to help students manage academic goals, track weekly tasks, and monitor completion progress efficiently. 

## 🚀 Live Demo & Links
* **Live App Link:** [View Live Application](https://your-deployment-link.netlify.app) *(Replace with your Netlify/Vercel link)*
* **GitHub Repository:** [week4-todo-app](https://github.com/kersy-merissa/week4-todo-app)
* **Demo Video:** [Watch Video Demonstration (YouTube Unlisted)](https://youtube.com/your-video-link)

---

## ✨ Features & Requirements
* **10 Required Features:**
  1. Add new tasks via form input (supporting Enter key and button click with automatic text trimming).
  2. Secure client-side form validation (displays inline error messages without using `alert()`).
  3. Complete/uncomplete toggle checkboxes with strikethrough visual styling.
  4. Delete tasks with user confirmation dialog (`window.confirm()`).
  5. In-place task editing (double-click or edit button, supporting Enter to save and Escape to cancel).
  6. Filters (All, Active, Completed) with the active filter clearly highlighted.
  7. Dynamic active tasks counter with correct singular/plural grammar (*"1 task left"* vs *"3 tasks left"*).
  8. Clear completed tasks button.
  9. Data persistence using `localStorage` (survives page refreshes).
  10. Friendly empty state messages when no tasks match the selected filter.
* **Extra Features Included:**
  1. **Priority Levels & Badges:** Assign Low, Medium, or High priority to tasks with distinct color-coded badges.
  2. **Progress Bar:** Real-time visual progress indicator showing the percentage of completed tasks.

---

## 👤 User Stories & State Shape
* *As a student, I want to add tasks with priority levels so I can focus on what is most urgent.*
* *As a student, I want my tasks to persist when I close the browser so I don't lose track of my studies.*

**State Shape Example (JavaScript Object):**
```javascript
{
  id: 1727600000000,
  text: "Review Tailwind CSS v4 documentation",
  done: false,
  priority: "High"
}