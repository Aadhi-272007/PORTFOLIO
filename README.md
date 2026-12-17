# Tharun Aadhithya — Personal Portfolio

<p align="center">
  <strong>AI & Machine Learning Student | Developer | Technology Enthusiast</strong>
</p>

<p align="center">
  A modern, responsive personal portfolio showcasing my projects, technical skills, experience, and journey in technology.
</p>

<p align="center">
  <a href="https://portfolio-iota-mauve-642ot6d963.vercel.app">🌐 Live Portfolio</a> •
  <a href="https://github.com/Aadhi-272007">GitHub</a> •
  <a href="https://www.linkedin.com/in/tharun-aadhithya-s-a-8037a73a6/">LinkedIn</a>
</p>

---

## ✨ Overview

Welcome to my personal portfolio!

This website is designed to introduce who I am, highlight the work I build, and provide a simple way for recruiters, developers, and collaborators to connect with me.

It features a clean user interface, responsive layouts, project showcases, and a functional contact system with a private administration dashboard.

## 🚀 Features

- **Personal Introduction** — Profile, background, and career interests.
- **Projects Showcase** — Explore my development projects and technical work.
- **Technical Skills** — Overview of technologies and tools I work with.
- **About Me** — Academic background and personal journey.
- **Contact Form** — Visitors can send messages with an optional phone number.
- **Admin Dashboard** — Secure private access to manage contact submissions.
- **Inbox Management** — View and manage messages submitted through the website.
- **Email Notifications** — Backend integration for contact notifications.
- **Responsive Design** — Optimized for desktop, tablet, and mobile devices.
- **Optimized Performance** — Modern frontend build and production deployment.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React |
| Framework | TanStack Start |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Backend | TanStack Server Functions |
| Database | Neon PostgreSQL |
| Validation | Zod |
| Email | Resend |
| File Storage | Vercel Blob |
| Deployment | Vercel |
| Version Control | Git & GitHub |

## 📂 Project Structure

```text
Tharun-Portfolio-Local/
│
├── public/
│   └── images/
│       └── tharun-portrait.png
│
├── src/
│   ├── components/
│   │   ├── admin/
│   │   ├── contact/
│   │   └── home/
│   │
│   ├── lib/
│   │   ├── db.server.js
│   │   ├── contact.server.js
│   │   ├── server-fns.js
│   │   └── site.js
│   │
│   └── routes/
│       └── ...
│
├── .gitignore
├── package.json
└── README.md
```

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Aadhi-272007/PORTFOLIO.git
```

### 2. Navigate to the project

```bash
cd PORTFOLIO
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root and configure the required values.

```env
DATABASE_URL=
ADMIN_EMAIL=
ADMIN_PASSWORD_HASH=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
CONTACT_TO_EMAIL=
BLOB_READ_WRITE_TOKEN=
```

Use valid credentials from your own services. Never commit `.env` or expose private credentials.

### 5. Start the development server

```bash
npm run dev
```

### 6. Create a production build

```bash
NITRO_PRESET=vercel npm run build
```

## 📬 Contact System

The portfolio includes a contact form that allows visitors to submit:

- Name
- Email address
- Phone number (optional)
- Subject
- Message

Messages are validated on the server and stored in the PostgreSQL database.

The private administration dashboard provides access to submitted messages.

## 🔐 Security

- Server-side input validation using Zod.
- Private admin authentication.
- Environment-based configuration.
- Sensitive credentials excluded from version control.
- Database operations handled on the server.

## 🌐 Deployment

The portfolio is deployed using Vercel.

**Live Website:**  
https://portfolio-iota-mauve-642ot6d963.vercel.app

Production builds are generated using Vite and Nitro with the Vercel preset.

## 👨‍💻 About Me

I'm **Tharun Aadhithya S A**, an Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College, Chennai.

I'm interested in building practical software solutions, exploring Artificial Intelligence, Machine Learning, and Generative AI, and continuously improving my development skills.

I enjoy turning ideas into functional applications and learning through hands-on projects.

## 📫 Connect With Me

- **GitHub:** [Aadhi-272007](https://github.com/Aadhi-272007)
- **LinkedIn:** [Tharun Aadhithya S A](https://www.linkedin.com/in/tharun-aadhithya-s-a-8037a73a6/)
- **Portfolio:** [Visit Website](https://portfolio-iota-mauve-642ot6d963.vercel.app)
- **Email:** tharun272007@gmail.com

---

<p align="center">
  Designed and developed with ❤️ by <strong>Tharun Aadhithya S A</strong>
</p>

<p align="center">
  © 2026 Tharun Aadhithya. All rights reserved.
</p>
