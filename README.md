<div align="center">

# Manish Kumar | Developer Portfolio

### Software Development Engineer · Backend · Full Stack · Generative AI

A modern, responsive and interactive developer portfolio built using
HTML, CSS and Vanilla JavaScript.

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-166534?style=for-the-badge&logo=vercel&logoColor=white)](https://manish-kumar-one.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github)](https://github.com/manish-git-rgb)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/manish-kumar-b575b3343/)
[![LeetCode](https://img.shields.io/badge/LeetCode-Profile-FFA116?style=for-the-badge&logo=leetcode&logoColor=black)](https://leetcode.com/u/mdvTEKAV4a/)

---

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel)
![Status](https://img.shields.io/badge/Status-Live-success?style=flat-square)

</div>

## Overview

My personal developer portfolio showcases my technical skills,
software engineering projects, academic background, certifications
and professional interests.

The website is designed to provide a clean, interactive and
accessible experience for recruiters, developers and potential
collaborators.

Built entirely with core web technologies, the portfolio avoids
unnecessary frameworks and external package dependencies.

## Live Website

**Visit:** [manish-kumar-one.vercel.app](https://manish-kumar-one.vercel.app/)

The website is hosted on Vercel with automatic deployments
integrated through GitHub.

## Features

- **Responsive Design** — Designed for desktop, tablet and mobile devices.
- **Dark and Light Mode** — Theme switching with locally saved preferences.
- **Interactive Developer Terminal** — Explore portfolio information through terminal-style commands.
- **Quick Navigation** — Search and navigate between portfolio sections.
- **Project Showcase** — Selected engineering projects with technical descriptions.
- **Architecture Diagrams** — Conceptual representations of project architectures.
- **Technical Skills** — Organized presentation of technologies and tools.
- **Resume Access** — View and download my latest resume.
- **Education and Certifications** — Academic qualifications and NPTEL credentials.
- **Contact Form** — Opens a prefilled email draft for direct communication.
- **Zero Package Dependencies** — No framework or build process required.
- **Continuous Deployment** — Automatic production updates through GitHub and Vercel.

## Technology Stack

| Technology        | Purpose                                        |
| :---------------- | :--------------------------------------------- |
| HTML5             | Semantic structure and website content         |
| CSS3              | Styling, layouts, themes and responsive design |
| JavaScript (ES6+) | Interactivity and dynamic content              |
| Local Storage     | Theme preference persistence                   |
| Git               | Version control                                |
| GitHub            | Source code management                         |
| Vercel            | Static hosting and continuous deployment       |

## Featured Projects

### API Guardian

An API contract comparison and breaking-change detection platform
that helps developers identify compatibility issues between
different OpenAPI specification versions.

**Technologies:** FastAPI, React, PostgreSQL, Redis, SQLAlchemy, Docker

[View Repository](https://github.com/manish-git-rgb/api-guardian)

### NeighbourHub

A hyperlocal community platform designed to connect residents
with nearby events, services, recommendations and community
discussions.

[View Repository](https://github.com/manish-git-rgb/NeighbourHub)

### PhishGuard AI

A machine learning-based phishing detection system focused on
identifying potentially malicious URLs and phishing emails.

**Technologies:** Python, Scikit-learn, XGBoost, FastAPI, React

### RAG-based Document Assistant

An AI-powered document question-answering application that uses
retrieval-augmented generation to retrieve relevant information
and generate contextual responses.

**Technologies:** Python, LangChain, ChromaDB, Hugging Face, Groq

## About Me

I am a final-year B.Tech student pursuing Electronics and
Communication Engineering at Bharati Vidyapeeth
(Deemed University), Pune.

My interests include:

- Software Engineering
- Backend Development and REST APIs
- Full-Stack Web Development
- Generative AI and Large Language Models
- Machine Learning
- Database Management Systems
- Data Structures and Algorithms
- System Design

| Academic & Professional Highlights | Details                                          |
| :--------------------------------- | :----------------------------------------------- |
| Degree                             | B.Tech — Electronics & Communication Engineering |
| University                         | Bharati Vidyapeeth (Deemed University), Pune     |
| CGPA                               | 9.12 / 10                                        |
| Graduation                         | 2027                                             |
| LeetCode Problems Solved           | 200+                                             |
| NPTEL Certifications               | 2                                                |
| Location                           | Pune, India                                      |
| Availability                       | Open to January 2027 internships                 |

## Certifications

- **Database Management Systems** — NPTEL
- **Programming, Data Structures and Algorithms Using Python** — NPTEL

## Project Structure

```text
portfolio/
│
├── index.html       # Main website structure
├── style.css        # Styling, themes and responsive layouts
├── app.js           # Dynamic content and interactive functionality
├── portrait.webp    # Profile image
├── resume.pdf       # Downloadable resume
├── .gitignore       # Git exclusion rules
└── README.md        # Project documentation
```

## Getting Started

### Prerequisites

- A modern web browser
- Git (optional, for cloning the repository)
- Python (optional, for running a local HTTP server)

No Node.js, npm installation or external packages are required.

### 1. Clone the repository

```bash
git clone https://github.com/manish-git-rgb/portfolio.git
```

### 2. Navigate to the project directory

```bash
cd portfolio
```

### 3. Run the website

Open `index.html` directly in your browser.

Alternatively, start a local development server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Website Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[index.html]
    B --> C[style.css]
    B --> D[app.js]
    D --> E[Interactive Components]
    D --> F[Project and Skills Content]
    D --> G[Local Storage]
    D --> H[Email Draft]
    B --> I[Static Assets]
    I --> J[Profile Image]
    I --> K[Resume PDF]
```

The portfolio follows a lightweight client-side architecture.
All website functionality runs within the browser without
requiring a dedicated backend server or database.

## Deployment

The portfolio is deployed on Vercel using GitHub integration.

### Deployment Configuration

| Configuration         | Value        |
| :-------------------- | :----------- |
| Hosting Platform      | Vercel       |
| Production Branch     | main         |
| Application Preset    | Other        |
| Root Directory        | ./           |
| Build Command         | Not required |
| Output Directory      | .            |
| Install Command       | Not required |
| Environment Variables | Not required |

### Continuous Deployment Workflow

```mermaid
flowchart LR
    A[Local Development] --> B[Git Commit]
    B --> C[GitHub Push]
    C --> D[Vercel Deployment]
    D --> E[Live Portfolio]
```

Every push to the `main` branch triggers a new deployment,
keeping the production website synchronized with the repository.

## Updating the Portfolio

| Update                        | File          |
| :---------------------------- | :------------ |
| Website structure             | index.html    |
| Design and appearance         | style.css     |
| Projects and technical skills | app.js        |
| Interactive functionality     | app.js        |
| Profile picture               | portrait.webp |
| Resume                        | resume.pdf    |
| Documentation                 | README.md     |

After making changes, commit and push them:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

Vercel automatically deploys the updated version while
maintaining the existing production URL.

## Design Philosophy

The portfolio is built around the following principles:

- Simplicity over unnecessary complexity.
- Clean and maintainable source code.
- Responsive and consistent user experience.
- Minimal external dependencies.
- Clear presentation of engineering skills.
- Professional and recruiter-friendly design.

## Contact

I am open to internship opportunities in Software Engineering,
Backend Development, Full-Stack Development and Generative AI.

| Platform  | Link                                                                |
| :-------- | :------------------------------------------------------------------ |
| Portfolio | [Visit Website](https://manish-kumar-one.vercel.app/)               |
| GitHub    | [manish-git-rgb](https://github.com/manish-git-rgb)                 |
| LinkedIn  | [Manish Kumar](https://www.linkedin.com/in/manish-kumar-b575b3343/) |
| LeetCode  | [View Profile](https://leetcode.com/u/mdvTEKAV4a/)                  |
| Email     | [Get in Touch](mailto:manish9931158475@gmail.com)                   |

---

<div align="center">

### Built with curiosity. Driven by engineering.

**Designed and Developed by Manish Kumar**

If you find this portfolio interesting, consider giving
the repository a star.

© 2026 Manish Kumar

</div>
