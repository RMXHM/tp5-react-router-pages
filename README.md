# React Router DOM — TP5

A practical React project exploring client-side navigation and page routing using **React Router DOM**. This project demonstrates how to build a multi-page user experience in a React application without reloading the entire website when navigating between pages.

## About the Project

This project was developed as part of **TP5 — React Router**.

The main objective is to understand how routing works in React and how to organize an application into multiple pages using React Router DOM.

Instead of building separate HTML pages, React Router allows users to navigate between different views while keeping the application running as a Single Page Application (SPA).

## Learning Objectives

Through this practical work, the project explores:

- Setting up routing in a React application.
- Navigating between pages using React Router DOM.
- Defining routes and associating them with React components.
- Using navigation links to move between pages.
- Accessing dynamic route parameters.
- Creating reusable navigation components.
- Handling unknown routes with a 404 page.
- Organizing a React application into separate page components.

## Pages

The application includes the following pages:

| Page | Description |
|---|---|
| Home | Main landing page |
| About | Information about the application |
| Articles | Displays the articles section |
| Article Details | Displays an individual article |
| Details | Demonstrates a detail page |
| Not Found | Handles routes that do not exist |

## Technologies Used

- **React** — Component-based user interface development.
- **React Router DOM** — Client-side routing and navigation.
- **JavaScript (ES6+)** — Application logic.
- **CSS3** — Styling and layout.
- **Vite** — Development server and build tool.
- **npm** — Package management.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/RMXHM/tp5-react-router-pages.git
```

Navigate into the project directory:

```bash
cd tp5-react-router-pages
```

Install dependencies:

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files are generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
tp5-react-router-pages/
├── public/
│   └── Static assets
├── src/
│   ├── assets/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Articles.jsx
│   │   ├── ArticleDetail.jsx
│   │   ├── Detail.jsx
│   │   ├── NavBar.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## React Router DOM — Key Concepts

**Client-Side Routing**

Navigation between views is handled by React Router without requiring a full browser page reload.

**Routes**

Routes associate URL paths with the React components that should be rendered.

**Navigation**

Navigation links allow users to move between different application pages.

**Dynamic Routing**

Route parameters allow a page to display content based on a value contained in the URL, such as an article identifier.

**Not Found Route**

A fallback route handles URLs that do not match any defined page.

## Deployment

The application can be built and deployed as a static website using Vercel.

**Live Demo:** [Add your Vercel deployment URL here]

**Source Code:** [GitHub Repository](https://github.com/RMXHM/tp5-react-router-pages)

## Academic Context

This repository was created for educational purposes as part of a practical assignment focused on React and React Router DOM.

**Author:** Rami Hicham
**Repository:** `tp5-react-router-pages`

---

*Built with React, React Router DOM and Vite.*
