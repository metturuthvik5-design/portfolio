# Mettu Ruthvik — Personal Portfolio

A fast, responsive static portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. No build step or framework required.

**Live site:** [https://metturuthvik5-design.github.io/portfolio/](https://metturuthvik5-design.github.io/portfolio/)

## Featured Projects

- **Fin-R1** — Finance-focused local AI assistant built with Python, Flask, Ollama, and SQLite.
- **Student Placement Prediction System** — Full-stack ML web app connecting a React UI, Node.js/Express auth API, Flask Scikit-learn prediction service, and MongoDB.
- **Employee Management System** — RESTful backend API built with Java 17, Spring Boot, Spring Data JPA, MySQL, and Swagger/OpenAPI.

## Structure

```text
├── .nojekyll
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── favicon.svg
    └── Mettu-Ruthvik-Resume.pdf   # add your web-safe PDF copy before publishing
```

## Run locally

Open `index.html` directly in a browser, or serve it locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy on GitHub Pages

1. Push this folder to the `main` branch of `portfolio`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
