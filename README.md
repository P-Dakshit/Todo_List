# 📇 Todo App

## Project Overview

This is a **React frontend application** for managing todos. The app demonstrates **CRUD (Create, Read, Update, Delete) functionality** entirely on the client-side.

**Key Features:**
- **Add Todos:** Users can create new todos with a title and optional description.  
- **View Todos:** See a list of all todos in a clean, organized layout.  
- **Edit Todos:** Modify existing todo details directly from the list.  
- **Delete Todos:** Remove individual todos from the list.  
- **Single Todo Management:** Each todo is managed as a separate component for easy scalability.  

**Note:** This app is **frontend-only**, meaning there is **no backend or database** connected. All todo data is stored in the browser memory (state/Redux) and will be lost on page refresh.

**Technologies Used:**
- React.js (Functional Components & Hooks)  
- Redux for state management  
- CSS for styling  
- React Router for navigation (if used)  

**Project Structure:**

---

## 🖥️ Project Structure  

Todo_List/  
├── public/   
├── src/   
│ ├── components/   
│ │ ├── Todo.jsx # Single todo component    
│ │ ├── TodoForm.jsx # Form for Create and Update todo component   
│ │ └── TodoList.jsx # Todo list     
│ ├── App.css # Global CSS for the App component   
│ ├── App.js # Main App component, root of React component tree   
│ ├── App.test.js  
│ ├── index.css # Global CSS for the entire application  
│ ├── index.js # Entry point of the React application, renders <App />  
│ ├── reportWebVitals.js 
│ ├── setupTests.js   
│ └── store.js # Redux store configuration  
├── .gitignore   
├── package-lock.json   
├── package.json   
└── README.md 