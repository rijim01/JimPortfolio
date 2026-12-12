# 👨‍💻 Rafiul Islam Jim — Personal Portfolio

> **Full-Stack Developer · Software Engineer · Community Leader**

Welcome to the source code of my personal portfolio website.

This portfolio showcases my journey as a **Computer Science & Engineering student, Full-Stack Developer, technology enthusiast, and community leader**. It brings together my technical projects, professional experience, education, leadership activities, social initiatives, and achievements in one place.

---

## 🌐 Live Portfolio

🚀 **Visit my portfolio:**
**[https://rijim01.github.io/JimPortfolio/]**

Example:

```text
https://yourusername.github.io/portfolio/
```

---

## ✨ About the Portfolio

This website was designed to represent more than just my technical skills.

As a developer, I enjoy building software and solving technical problems. At the same time, I have been actively involved in **student leadership, community initiatives, fundraising campaigns, volunteer activities, workshops, and professional development programs**.

The portfolio therefore focuses on three major aspects of my journey:

💻 **Technology** — What I build
🤝 **Leadership** — How I work with and lead people
❤️ **Impact** — How I contribute to my community

---

## 🧩 Portfolio Sections

The website currently includes:

* 🏠 **Hero / Introduction**
* 👨‍💻 **About Me**
* 🎓 **Education**
* ⚙️ **Technical Skills**
* 💼 **Professional Experience**
* 🚀 **Selected Projects**
* 👑 **Leadership**
* ❤️ **Fundraising & Social Impact**
* 🏆 **Achievements**
* 📩 **Contact**

---

## 🛠️ Technologies Used

### Frontend

* React
* Vite
* CSS3
* JavaScript
* Responsive Web Design
* CSS Animations
* Intersection Observer API

### UI & Design

* Custom CSS
* Glassmorphism-inspired components
* Responsive layouts
* CSS transitions and animations
* Font Awesome Icons
* Google Fonts

### Development Tools

* Visual Studio Code
* Git
* GitHub
* GitHub Pages

---

## 💻 Technical Skills

### Programming & Backend

* JavaScript
* TypeScript
* Node.js
* Express.js
* NestJS
* REST API Development

### Frontend

* React
* Next.js
* TypeScript
* Tailwind CSS
* Vite

### Databases

* PostgreSQL
* MySQL
* MongoDB
* Redis

### DevOps & Tools

* Docker
* Git
* GitHub
* Linux
* VS Code

### Other Technologies

* Python
* C
* C++
* Arduino
* ESP32

---

## 🎓 Education

### B.Sc. (Eng.) in Computer Science & Engineering

**Sylhet Engineering College, Sylhet**

📅 February 2022 — August 2026
📊 Current CGPA: **2.99 / 4.00**

---

### Higher Secondary Certificate (HSC)

**Lions School & College, Saidpur**

📅 2018 — 2020
📊 GPA: **5.00 / 5.00**

---

## 🚀 Featured Projects

### Eventora

A full-stack event management platform designed to simplify event creation, management, and participation.

**Technologies:**

`Node.js` · `NestJS` · `React` · `MongoDB`

---

### Backend Systems & APIs

A collection of backend applications and RESTful APIs focused on authentication, database design, validation, security, and maintainable software architecture.

**Technologies:**

`Node.js` · `Express.js` · `TypeScript` · `MySQL` · `Docker`

---

## 👑 Leadership

### Founder & President — SEC Career Club

Founded and led a student-focused career community at Sylhet Engineering College.

Activities include:

* Career development programs
* Technical workshops
* Professional webinars
* Student engagement initiatives
* Volunteer coordination
* Industry and community connections

## ❤️ Fundraising & Social Impact

Technology is only one part of my journey.

I have also led and coordinated **multiple fundraising and community-support initiatives**, working with volunteers and community members to turn collective effort into real-world impact.

The portfolio includes photographs and stories from these initiatives to document the people, teamwork, and experiences behind the work.

### Areas of involvement

* 🤝 Fundraising campaigns
* ❤️ Community support
* 🙋 Volunteer coordination
* 📢 Awareness and outreach
* 👥 Team organization
* 🌱 Social initiatives

> **Leadership isn't only about building software. It's also about bringing people together to build something meaningful.**

---

## 🏆 Highlights

* 💻 1+ year of professional Full-Stack Development experience
* 🎓 B.Sc. (Eng.) in Computer Science & Engineering
* 📚 IELTS Score: **7.5**
* 📖 Co-author of a **Q1 research publication**
* 👑 Founder & President of a student career club
* ❤️ Led multiple fundraising and community initiatives
* 🧑‍🏫 Organized workshops, webinars, and professional development programs

---

## 📱 Contact Me

I'm open to:

* 💼 Software engineering opportunities
* 🚀 Interesting projects
* 🤝 Collaboration
* 🔬 Research collaboration
* 🌎 Community initiatives
* 💡 Interesting ideas

### Email

📧 **[jim.sec14@gmail.com](mailto:jim.sec14@gmail.com)**

### WhatsApp

📱 **[Chat with me on WhatsApp](https://wa.me/8801741454076)**

### GitHub

💻 **[GitHub](https://github.com/)**

### LinkedIn

🔗 **[LinkedIn](https://www.linkedin.com/)**

---

## 📂 Project Structure

```text
JimPortfolio/
│
├── index.html                # Vite entry (fonts, Font Awesome, #root)
├── vite.config.js
├── package.json
│
├── .github/workflows/
│   └── deploy.yml            # Builds and deploys to GitHub Pages
│
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Page layout + back-to-top button
    │
    ├── components/           # One component per section
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── About.jsx
    │   ├── Education.jsx
    │   ├── TechStack.jsx
    │   ├── Experience.jsx
    │   ├── Projects.jsx
    │   ├── Leadership.jsx
    │   ├── Impact.jsx
    │   ├── Achievements.jsx
    │   ├── Contact.jsx
    │   ├── Footer.jsx
    │   └── common.jsx        # Shared Logo, SectionHeading, TagList, ExternalLink
    │
    ├── hooks/
    │   ├── useTypingEffect.js
    │   ├── useReveal.js      # Scroll-reveal via IntersectionObserver
    │   └── useScroll.js      # Active nav link + back-to-top visibility
    │
    ├── data/
    │   └── portfolio.jsx     # All section content (edit this to update the site)
    │
    ├── assets/               # Images
    └── styles/
        └── style.css
```

---

## ⚙️ Run Locally

Requires **Node.js 20+**.

```bash
git clone https://github.com/rijim01/JimPortfolio.git
cd JimPortfolio
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

Other scripts:

```bash
npm run build     # Production build into dist/
npm run preview   # Serve the production build locally
```

---

## 🌍 Deploy with GitHub Pages

The site is built with Vite, so GitHub Pages must serve the **build output**, not the repository root.

A workflow at `.github/workflows/deploy.yml` builds and deploys the site on every push to `main`.

One-time setup:

1. Go to **Repository → Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).

`vite.config.js` uses `base: "./"`, so the build works under `https://rijim01.github.io/JimPortfolio/` without extra configuration.

---

## 🎨 Customization

Most content lives in **`src/data/portfolio.jsx`**: navigation, education, experience, projects, leadership, impact, achievements, and contact links.

The About section text is in `src/components/About.jsx`.

To change an image, replace the file in `src/assets/` or import a new one in `src/data/portfolio.jsx`.

---

## 🔐 Privacy Note

This website intentionally avoids publishing sensitive personal information.

Only professional contact information and publicly relevant achievements should be displayed.

---

## 📜 License

This project is primarily a personal portfolio website.

You are welcome to use the structure and ideas for learning and inspiration, but please do not present my personal information, photographs, projects, or content as your own.

---

## 🤝 Let's Connect

If you're interested in technology, software engineering, research, community building, or collaboration, feel free to reach out.

**Build something useful.
Lead with purpose.
Create meaningful impact. 🚀**

---

### ⭐ If you find the project interesting

Consider giving the repository a ⭐ on GitHub.
